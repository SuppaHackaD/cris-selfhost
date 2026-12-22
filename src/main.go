//go:build windows

// C.R.I.S. — launcher para Windows.
//
// Modo "server" (C.R.I.S.exe):
//   inicia o servidor local (node server/index.mjs — o mesmo que "npm start"),
//   espera a porta responder e abre o navegador em http://localhost:8080.
//
// Modo "import" (ImportarDados.exe):
//   executa o importador interativo tools/import-from-firebase.mjs.
//
// Compilação (a partir de qualquer PC com Go instalado):
//   GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -ldflags "-s -w -X main.mode=server" -o C.R.I.S.exe .
//   GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -ldflags "-s -w -X main.mode=import" -o ImportarDados.exe .
package main

import (
	"fmt"
	"net"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync/atomic"
	"syscall"
	"time"
	"unsafe"
)

// mode é definido em tempo de compilação via -X main.mode=server|import.
var mode = "server"

// mutexName também é referenciado pelo Inno Setup (AppMutex=C.R.I.S-selfhost).
const mutexName = "C.R.I.S-selfhost"

var (
	kernel32 = syscall.NewLazyDLL("kernel32.dll")
	shell32  = syscall.NewLazyDLL("shell32.dll")
	user32   = syscall.NewLazyDLL("user32.dll")

	procSetConsoleCtrlHandler    = kernel32.NewProc("SetConsoleCtrlHandler")
	procGenerateConsoleCtrlEvent = kernel32.NewProc("GenerateConsoleCtrlEvent")
	procCreateMutexW             = kernel32.NewProc("CreateMutexW")
	procSetConsoleTitleW         = kernel32.NewProc("SetConsoleTitleW")
	procGetStdHandle             = kernel32.NewProc("GetStdHandle")
	procFlushConsoleInputBuffer  = kernel32.NewProc("FlushConsoleInputBuffer")
	procShellExecuteW            = shell32.NewProc("ShellExecuteW")
	procMessageBoxW              = user32.NewProc("MessageBoxW")

	// estado do processo filho (servidor), usado pelo handler de fechar janela
	childDone = make(chan struct{})
	waitErr   error
	childCmd  *exec.Cmd
	closing   atomic.Bool
	singleton uintptr // mantém o mutex aberto pela vida do processo
)

func utf16(s string) *uint16 {
	p, _ := syscall.UTF16PtrFromString(s)
	return p
}

// ctrlHandler é chamado quando o usuário pressiona Ctrl+C/Ctrl+Break ou fecha a
// janela do console. Encerra o servidor filho com elegância (o Node grava os
// dados antes de sair) e então fecha o processo.
var ctrlHandler = syscall.NewCallback(func(ctrlType uintptr) uintptr {
	// ctrlType: 0=CTRL_C 1=CTRL_BREAK 2=CTRL_CLOSE 3=CTRL_LOGOFF 4=CTRL_SHUTDOWN
	if !closing.CompareAndSwap(false, true) {
		return 1 // já estamos encerrando — absorve o evento duplicado
	}
	fmt.Println("\n[*] Encerrando o C.R.I.S. (gravando os dados)...")
	if ctrlType != 0 && childCmd != nil {
		// No fechamento da janela o Node pode não tratar o evento como SIGINT;
		// garante um Ctrl+C explícito para ele. Feito em goroutine para não
		// bloquear dentro do próprio handler.
		go func() {
			time.Sleep(50 * time.Millisecond)
			procGenerateConsoleCtrlEvent.Call(0 /*CTRL_C_EVENT*/, 0 /*todos do console*/)
		}()
	}
	select {
	case <-childDone:
	case <-time.After(4 * time.Second):
		if childCmd != nil && childCmd.Process != nil {
			childCmd.Process.Kill()
		}
	}
	os.Exit(0)
	return 1
})

func main() {
	exe, err := os.Executable()
	if err != nil {
		fatal("Não consegui determinar a pasta do C.R.I.S.exe: " + err.Error())
	}
	dir := filepath.Dir(exe)

	if mode == "import" {
		runImport(dir)
		return
	}
	if mode == "update" {
		runUpdater(dir)
		return
	}
	runServer(dir)
}

func runServer(dir string) {
	_, _, _ = procSetConsoleTitleW.Call(uintptr(unsafe.Pointer(utf16("C.R.I.S. — servidor local"))))

	fmt.Println("============================================================")
	fmt.Println("  C.R.I.S. — cópia self-hosted (não oficial)")
	fmt.Println("  Fichas digitais de Ordem Paranormal, rodando localmente")
	fmt.Println("============================================================")

	port := readPort(dir)

	// instância única: se já há um C.R.I.S. rodando, só abre o navegador
	if first, handle := acquireSingleton(); !first {
		singleton = handle
		fmt.Println("[*] O C.R.I.S. já está em execução nesta máquina.")
		if waitForPort(port, 6*time.Second) {
			openBrowser(port)
			fmt.Printf("    Abrindo http://localhost:%d ...\n", port)
			time.Sleep(2 * time.Second)
			return
		}
		fmt.Printf("    A porta %d não respondeu. Feche janelas antigas do C.R.I.S. e tente de novo.\n", port)
		fmt.Println("\nPressione ENTER para fechar...")
		pause()
		return
	} else {
		singleton = handle
	}

	// node embutido (pasta portátil) ou node no PATH
	nodePath, warn := findNode(dir)
	if warn != "" {
		fmt.Println("[!] " + warn)
	}
	if nodePath == "" {
		fatal("Não encontrei o Node.js.\n\nEsperava o executável em uma destas pastas, ao lado do C.R.I.S.exe:\n" +
			"  • node-v26.15.1-win-x64\\node.exe\n" +
			"  • node\\node.exe\n" +
			"  • node.exe\n\n" +
			"Copie a pasta node-v26.15.1-win-x64 para dentro do projeto, ou instale o\n" +
			"Node.js 18+ e adicione-o ao PATH do Windows.")
	}
	checkNodeVersion(nodePath)

	if _, err := os.Stat(filepath.Join(dir, "server", "index.mjs")); err != nil {
		fatal("Não encontrei \"server\\index.mjs\" nesta pasta:\n" + dir +
			"\n\nO C.R.I.S.exe precisa estar na mesma pasta que o package.json (a raiz do projeto).")
	}

	// porta já ocupada antes de qualquer coisa: provavelmente já está no ar
	if portOpen(port) {
		fmt.Printf("[!] A porta %d já está ocupada por outro programa.\n", port)
		fmt.Printf("    Se for o C.R.I.S. (ex.: aberto via \"npm start\"), ele já está rodando.\n")
		openBrowser(port)
		fmt.Printf("    Tentando abrir http://localhost:%d ...\n", port)
		fmt.Println("    Se não for o C.R.I.S., feche o programa que usa essa porta")
		fmt.Println("    ou crie um arquivo .env com PORT=8081.")
		fmt.Println("\nPressione ENTER para fechar...")
		pause()
		return
	}

	fmt.Printf("[*] Iniciando o servidor: %s server/index.mjs\n", filepath.Base(nodePath))
	childCmd = exec.Command(nodePath, "server/index.mjs")
	childCmd.Dir = dir
	childCmd.Stdin, childCmd.Stdout, childCmd.Stderr = os.Stdin, os.Stdout, os.Stderr
	if err := childCmd.Start(); err != nil {
		fatal("Não consegui executar o Node.js: " + err.Error())
	}
	go func() {
		waitErr = childCmd.Wait()
		close(childDone)
	}()
	procSetConsoleCtrlHandler.Call(ctrlHandler, 1)

	// espera a porta responder e então abre o navegador
	deadline := time.Now().Add(60 * time.Second)
	started := time.Now()
	hinted := false
	opened := false
	for time.Now().Before(deadline) {
		select {
		case <-childDone:
			reportFailure(port, "o servidor parou antes de ficar pronto")
			pause()
			return
		default:
		}
		if portOpen(port) {
			time.Sleep(300 * time.Millisecond)
			select {
			case <-childDone:
				reportFailure(port, "o servidor parou ao tentar usar a porta")
				pause()
				return
			default:
			}
			opened = true
			break
		}
		if !hinted && time.Since(started) > 8*time.Second {
			hinted = true
			fmt.Println("    Ainda aguardando... (o primeiro start pode demorar se o data/db.json for grande)")
		}
		time.Sleep(300 * time.Millisecond)
	}

	if opened {
		fmt.Printf("\n[OK] C.R.I.S. rodando em http://localhost:%d\n", port)
		fmt.Printf("     Dados: %s\n", filepath.Join(dir, "data"))
		if openBrowser(port) {
			fmt.Println("     Navegador aberto automaticamente.")
		} else {
			fmt.Printf("     Não consegui abrir o navegador — acesse manualmente: http://localhost:%d\n", port)
		}
		fmt.Println("\n     Para encerrar: feche esta janela (ou pressione Ctrl+C).")
	} else {
		fmt.Println("\n[!] O servidor não respondeu em 60 segundos — veja as mensagens acima.")
	}

	<-childDone
	if waitErr != nil {
		reportFailure(port, "o servidor parou de repente")
		pause()
	} else {
		fmt.Println("\n[*] Servidor encerrado. Até logo!")
		time.Sleep(1500 * time.Millisecond)
	}
}

func runImport(dir string) {
	_, _, _ = procSetConsoleTitleW.Call(uintptr(unsafe.Pointer(utf16("C.R.I.S. — importador de dados"))))

	fmt.Println("============================================================")
	fmt.Println("  C.R.I.S. — importador do C.R.I.S. original")
	fmt.Println("  (busca fichas/campanhas no Firestore público original)")
	fmt.Println("============================================================")
	fmt.Println()

	nodePath, warn := findNode(dir)
	if warn != "" {
		fmt.Println("[!] " + warn)
	}
	if nodePath == "" {
		fatal("Não encontrei o Node.js (pasta node-v26.15.1-win-x64 nem node no PATH).")
	}
	if _, err := os.Stat(filepath.Join(dir, "tools", "import-from-firebase.mjs")); err != nil {
		fatal("Não encontrei \"tools\\import-from-firebase.mjs\" nesta pasta:\n" + dir +
			"\n\nO ImportarDados.exe precisa estar na mesma pasta que o package.json.")
	}

	cmd := exec.Command(nodePath, "tools/import-from-firebase.mjs")
	cmd.Dir = dir
	cmd.Stdin, cmd.Stdout, cmd.Stderr = os.Stdin, os.Stdout, os.Stderr
	err := cmd.Run()

	fmt.Println()
	if err != nil {
		fmt.Println("[!] O importador terminou com erro:", err)
	} else {
		fmt.Println("[OK] Importação concluída.")
		fmt.Println("    Reinicie o servidor (feche e abra o C.R.I.S.exe) para recarregar os dados.")
	}
	fmt.Println("\nPressione ENTER para fechar...")
	flushStdin()
	pause()
}

/* ------------------------------- utilidades ------------------------------ */

func findNode(dir string) (string, string) {
	candidates := []string{
		filepath.Join(dir, "node-v26.15.1-win-x64", "node.exe"),
		filepath.Join(dir, "node", "node.exe"),
		filepath.Join(dir, "node.exe"),
	}
	for _, c := range candidates {
		if st, err := os.Stat(c); err == nil && !st.IsDir() {
			return c, ""
		}
	}
	if p, err := exec.LookPath("node.exe"); err == nil {
		return p, "Usando o Node encontrado no PATH (a pasta node-v26.15.1-win-x64 não está aqui)."
	}
	return "", "Node.js não encontrado."
}

func checkNodeVersion(nodePath string) {
	out, err := exec.Command(nodePath, "--version").Output()
	if err != nil {
		return
	}
	s := strings.TrimPrefix(strings.TrimSpace(string(out)), "v")
	parts := strings.Split(s, ".")
	if len(parts) == 0 {
		return
	}
	major, err := strconv.Atoi(parts[0])
	if err != nil {
		return
	}
	if major < 18 {
		fmt.Printf("[!] Node %s encontrado — o C.R.I.S. precisa do Node 18 ou mais novo.\n", s)
	}
}

func readPort(dir string) int {
	if s := os.Getenv("PORT"); s != "" {
		if n, err := strconv.Atoi(s); err == nil && n > 0 && n < 65536 {
			return n
		}
	}
	if b, err := os.ReadFile(filepath.Join(dir, ".env")); err == nil {
		re := regexp.MustCompile(`(?m)^\s*PORT\s*=\s*"?(\d+)"?\s*$`)
		if m := re.FindSubmatch(b); m != nil {
			if n, err := strconv.Atoi(string(m[1])); err == nil && n > 0 && n < 65536 {
				return n
			}
		}
	}
	return 8080
}

func portOpen(port int) bool {
	c, err := net.DialTimeout("tcp", fmt.Sprintf("127.0.0.1:%d", port), 400*time.Millisecond)
	if err == nil {
		_ = c.Close()
		return true
	}
	return false
}

func waitForPort(port int, d time.Duration) bool {
	deadline := time.Now().Add(d)
	for time.Now().Before(deadline) {
		if portOpen(port) {
			return true
		}
		time.Sleep(300 * time.Millisecond)
	}
	return portOpen(port)
}

func openBrowser(port int) bool {
	url := fmt.Sprintf("http://localhost:%d", port)
	r, _, _ := procShellExecuteW.Call(
		0,
		uintptr(unsafe.Pointer(utf16("open"))),
		uintptr(unsafe.Pointer(utf16(url))),
		0, 0, 5, // SW_SHOWNORMAL
	)
	return r > 32
}

// acquireSingleton cria um mutex nomeado para impedir duas instâncias.
// Retorna (true, handle) se esta é a primeira instância.
func acquireSingleton() (bool, uintptr) {
	h, _, err := procCreateMutexW.Call(0, 0, uintptr(unsafe.Pointer(utf16(mutexName))))
	if h == 0 {
		return true, 0 // sem mutex: segue mesmo assim
	}
	if err == syscall.ERROR_ALREADY_EXISTS {
		return false, h
	}
	return true, h
}

func reportFailure(port int, why string) {
	fmt.Println()
	fmt.Println("[!] Falha:", why)
	if waitErr != nil {
		fmt.Println("   ", strings.TrimSpace(waitErr.Error()))
	}
	fmt.Println("    Causas comuns:")
	fmt.Printf("      • a porta %d já está ocupada — feche o outro programa ou crie um .env com PORT=8081\n", port)
	fmt.Printf("      • outra janela do C.R.I.S. já está rodando (tente http://localhost:%d)\n", port)
	fmt.Println("      • faltam arquivos do projeto (server/, public/)")
}

func fatal(msg string) {
	fmt.Println()
	fmt.Println("[!] " + msg)
	// aviso visível mesmo se o usuário ignorar o console
	procMessageBoxW.Call(
		0,
		uintptr(unsafe.Pointer(utf16(msg))),
		uintptr(unsafe.Pointer(utf16("C.R.I.S."))),
		0x10, // MB_OK | MB_ICONERROR
	)
	fmt.Println("\nPressione ENTER para fechar...")
	pause()
	os.Exit(1)
}

func pause() {
	var b [1]byte
	_, _ = os.Stdin.Read(b[:])
}

func flushStdin() {
	const stdInputHandle = 0xFFFFFFF6 // (DWORD)-10
	h, _, _ := procGetStdHandle.Call(stdInputHandle)
	if h != 0 && h != ^uintptr(0) {
		procFlushConsoleInputBuffer.Call(h)
	}
}
