//go:build windows

package main

import (
	"archive/zip"
	"bufio"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"
)

const releaseAPI = "https://api.github.com/repos/n1ghtk1/cris-selfhost/releases/latest"
const portableAsset = "C.R.I.S-portatil.zip"

type githubRelease struct {
	TagName string "json:\"tag_name\""
	HTMLURL string "json:\"html_url\""
	Assets []struct {
		Name string "json:\"name\""
		BrowserDownloadURL string "json:\"browser_download_url\""
		Digest string "json:\"digest\""
	} "json:\"assets\""
}

func runUpdater(installDir string) {
	fmt.Println("============================================================")
	fmt.Println("  C.R.I.S. — atualizador")
	fmt.Println("============================================================")
	fmt.Println()
	client := &http.Client{Timeout: 3 * time.Minute}
	req, _ := http.NewRequest("GET", releaseAPI, nil)
	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "CRIS-SelfHost-Updater")
	resp, err := client.Do(req)
	if err != nil { fatal("Não consegui consultar as atualizações: " + err.Error()); return }
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		fatal(fmt.Sprintf("O GitHub respondeu com HTTP %d. Talvez ainda não exista uma versão publicada.", resp.StatusCode))
		return
	}
	var release githubRelease
	if err := json.NewDecoder(resp.Body).Decode(&release); err != nil { fatal("Resposta inválida do GitHub: " + err.Error()); return }
	var asset *struct {
		Name string "json:\"name\""
		BrowserDownloadURL string "json:\"browser_download_url\""
		Digest string "json:\"digest\""
	}
	for i := range release.Assets {
		if release.Assets[i].Name == portableAsset { asset = &release.Assets[i]; break }
	}
	if asset == nil { fatal("A versão " + release.TagName + " não possui o pacote " + portableAsset + "."); return }
	fmt.Printf("Versão mais recente: %s\n", release.TagName)
	fmt.Println("Página:", release.HTMLURL)
	fmt.Println()
	fmt.Println("Feche o C.R.I.S. antes de continuar.")
	fmt.Println("A pasta data, o arquivo .env e este atualizador serão preservados.")
	fmt.Println("Pressione ENTER quando o C.R.I.S. estiver fechado...")
	_, _ = bufio.NewReader(os.Stdin).ReadString('\n')
	if !waitForCrisToClose(2 * time.Minute) { fatal("O C.R.I.S.exe ainda está em execução. Feche-o e tente novamente."); return }

	tmp, err := os.MkdirTemp("", "cris-update-*")
	if err != nil { fatal("Não consegui criar a pasta temporária: " + err.Error()); return }
	defer os.RemoveAll(tmp)
	zipPath := filepath.Join(tmp, portableAsset)
	fmt.Println("[1/3] Baixando pacote...")
	dreq, _ := http.NewRequest("GET", asset.BrowserDownloadURL, nil)
	dreq.Header.Set("User-Agent", "CRIS-SelfHost-Updater")
	dresp, err := client.Do(dreq)
	if err != nil { fatal("Falha ao baixar atualização: " + err.Error()); return }
	if dresp.StatusCode != http.StatusOK { dresp.Body.Close(); fatal(fmt.Sprintf("Falha no download: HTTP %d", dresp.StatusCode)); return }
	out, err := os.Create(zipPath)
	if err != nil { dresp.Body.Close(); fatal("Não consegui salvar o pacote: " + err.Error()); return }
	_, copyErr := io.Copy(out, dresp.Body)
	closeErr := out.Close()
	dresp.Body.Close()
	if copyErr != nil || closeErr != nil { fatal("O download ficou incompleto."); return }
	if strings.HasPrefix(asset.Digest, "sha256:") {
		fmt.Println("[2/3] Verificando integridade...")
		sum, err := fileSHA256(zipPath)
		if err != nil || !strings.EqualFold(sum, strings.TrimPrefix(asset.Digest, "sha256:")) {
			fatal("A verificação SHA-256 falhou. Nenhum arquivo foi atualizado."); return
		}
	} else { fmt.Println("[2/3] Download recebido por HTTPS.") }
	stage := filepath.Join(tmp, "stage")
	if err := extractSafe(zipPath, stage); err != nil { fatal("Não consegui extrair a atualização: " + err.Error()); return }
	fmt.Println("[3/3] Instalando arquivos...")
	if err := copyUpdate(stage, installDir); err != nil { fatal("A cópia da atualização falhou: " + err.Error()); return }
	fmt.Println()
	fmt.Println("[OK] C.R.I.S. atualizado para", release.TagName)
	fmt.Println("Seus dados locais foram preservados.")
	fmt.Print("Deseja abrir o C.R.I.S. agora? (S/N): ")
	answer, _ := bufio.NewReader(os.Stdin).ReadString('\n')
	if strings.EqualFold(strings.TrimSpace(answer), "s") || strings.EqualFold(strings.TrimSpace(answer), "sim") {
		cmd := exec.Command(filepath.Join(installDir, "C.R.I.S.exe"))
		cmd.Dir = installDir
		if err := cmd.Start(); err != nil { fmt.Println("Não consegui abrir automaticamente:", err) }
	}
	fmt.Println("\nPressione ENTER para fechar...")
	_, _ = bufio.NewReader(os.Stdin).ReadString('\n')
}

func waitForCrisToClose(timeout time.Duration) bool {
	deadline := time.Now().Add(timeout)
	for time.Now().Before(deadline) {
		out, err := exec.Command("tasklist", "/FI", "IMAGENAME eq C.R.I.S.exe", "/FO", "CSV", "/NH").Output()
		if err == nil && !strings.Contains(strings.ToLower(string(out)), "c.r.i.s.exe") { return true }
		time.Sleep(time.Second)
	}
	return false
}

func fileSHA256(path string) (string, error) {
	f, err := os.Open(path)
	if err != nil { return "", err }
	defer f.Close()
	h := sha256.New()
	if _, err := io.Copy(h, f); err != nil { return "", err }
	return hex.EncodeToString(h.Sum(nil)), nil
}

func extractSafe(zipPath, destination string) error {
	zr, err := zip.OpenReader(zipPath)
	if err != nil { return err }
	defer zr.Close()
	root, err := filepath.Abs(destination)
	if err != nil { return err }
	for _, file := range zr.File {
		name := filepath.Clean(filepath.FromSlash(file.Name))
		if name == "." || filepath.IsAbs(name) || name == ".." || strings.HasPrefix(name, ".."+string(os.PathSeparator)) {
			return fmt.Errorf("caminho inválido no pacote: %s", file.Name)
		}
		target := filepath.Join(root, name)
		rel, err := filepath.Rel(root, target)
		if err != nil || rel == ".." || strings.HasPrefix(rel, ".."+string(os.PathSeparator)) {
			return fmt.Errorf("arquivo fora da pasta de destino: %s", file.Name)
		}
		if file.FileInfo().IsDir() { if err := os.MkdirAll(target, 0755); err != nil { return err }; continue }
		if !file.Mode().IsRegular() { continue }
		if err := os.MkdirAll(filepath.Dir(target), 0755); err != nil { return err }
		rc, err := file.Open()
		if err != nil { return err }
		dst, err := os.OpenFile(target, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0644)
		if err != nil { rc.Close(); return err }
		_, cpErr := io.Copy(dst, rc)
		rc.Close()
		dst.Close()
		if cpErr != nil { return cpErr }
	}
	return nil
}

func copyUpdate(stage, installDir string) error {
	return filepath.Walk(stage, func(path string, info os.FileInfo, walkErr error) error {
		if walkErr != nil { return walkErr }
		rel, err := filepath.Rel(stage, path)
		if err != nil { return err }
		if rel == "." { return nil }
		parts := strings.Split(filepath.ToSlash(rel), "/")
		if parts[0] == "data" || parts[0] == ".env" || strings.EqualFold(parts[0], "AtualizarCRIS.exe") {
			if info.IsDir() { return filepath.SkipDir }
			return nil
		}
		target := filepath.Join(installDir, rel)
		if info.IsDir() { return os.MkdirAll(target, info.Mode()) }
		if err := os.MkdirAll(filepath.Dir(target), 0755); err != nil { return err }
		src, err := os.Open(path)
		if err != nil { return err }
		dst, err := os.OpenFile(target, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, info.Mode())
		if err != nil { src.Close(); return err }
		_, cpErr := io.Copy(dst, src)
		src.Close()
		closeErr := dst.Close()
		if cpErr != nil { return cpErr }
		return closeErr
	})
}
