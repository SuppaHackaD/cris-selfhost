# Tutorial de Uso — C.R.I.S. Self-Hosted

> Guia completo para rodar o C.R.I.S. em um computador (host) e acessá-lo a partir de outros
> dispositivos, em rede local (LAN), por VPN overlay com **ZeroTier** (Windows e Android) ou com
> **Tailscale** (alternativa). Cobre o cenário de **1 host + vários clients** (mestre + jogadores).

Complementa o [`README.md`](README.md). Se você ainda não clonou/baixou o projeto, comece pelo
README (seção "Como usar (rápido)") e volte aqui para a parte de rede.

---

## Sumário

1. [Conceitos básicos](#1-conceitos-básicos)
2. [Preparando o host (Windows)](#2-preparando-o-host-windows)
3. [Uso em LAN (mesma rede)](#3-uso-em-lan-mesma-rede)
4. [ZeroTier — passo a passo (Windows + Android)](#4-zerotier--passo-a-passo-windows--android)
5. [Tailscale — alternativa](#5-tailscale--alternativa)
6. [Cenário completo: 1 host + vários jogadores](#6-cenário-completo-1-host--vários-jogadores)
7. [Importar dados do C.R.I.S. original](#7-importar-dados-do-cris-original-opcional)
8. [Backup e manutenção](#8-backup-e-manutenção)
9. [Solução de problemas](#9-solução-de-problemas)
10. [Segurança e avisos importantes](#10-segurança-e-avisos-importantes)
11. [Referência rápida de comandos](#11-referência-rápida-de-comandos)

---

## 1. Conceitos básicos

- **Host**: o computador que roda o servidor Node.js (`npm start`). É onde ficam os dados
  (`data/db.json`, uploads). Precisa ficar ligado enquanto alguém for jogar.
- **Client**: qualquer dispositivo (PC, notebook, celular, tablet) que abre o navegador e acessa a
  URL do host. **Não** precisa instalar nada além do navegador.
- **Porta padrão**: `8080` (configurável via `PORT` no `.env`).
- **Interface de escuta**: `0.0.0.0` (todas as interfaces) — por isso aceita conexões de outros
  dispositivos na rede/VPN. Se mudar para `127.0.0.1`, ninguém externo acessa.
- **Dados compartilhados**: todos os clients enxergam o **mesmo** banco do host. Uma ficha criada
  por um jogador aparece para o mestre e para os outros jogadores (com polling de ~1 s).
- **Login sem senha**: o login local identifica quem você é, mas não pede senha (veja
  [segurança](#10-segurança-e-avisos-importantes)). Em grupo de amigos isso é ok; em servidor
  público, não.

> **Regra de ouro**: quem hospeda precisa manter o PC ligado e o servidor rodando. Se o host
> dormir/desligar, o jogo para para todos.

---

## 2. Preparando o host (Windows)

### 2.0 Escolha a forma de instalação (leia antes)

O projeto oferece **duas formas** de rodar no Windows. Escolha uma:

| Forma | Para quem | O que precisa | Como obter |
| --- | --- | --- | --- |
| **A. Instalador / Portátil (recomendado)** | Usuário final, sem conhecimento técnico | Só Windows 10/11 64-bit | Release no GitHub: `C.R.I.S-Setup.exe` (instalador) ou `C.R.I.S-portatil.zip` (portátil) |
| **B. Fonte (Node.js)** | Quem quer desenvolver/importar dados em massa ou rodar em Linux/macOS | Node.js 18+ (e Git) | Clonar/baixar o repositório |

> **Release oficial (v1.0.0)** — "C.R.I.S. — Portátil e Instalador Windows":
> <https://github.com/SuppaHackaD/cris-selfhost/releases/tag/1.0.0>
>
> Assets:
> - `C.R.I.S-portatil.zip` (≈114 MB) — versão portátil, sem instalação.
> - `C.R.I.S-Setup.exe` (≈99,4 MB) — instalador Inno Setup (em português).
> - `Source code (zip)` / `(tar.gz)` — código-fonte.
>
> Checksums (SHA-256) publicados na página da release:
> - portátil: `fb66fa52aada3c6ab4b6d2be498301f3d59c5f372826e0c62d48e8de940b89b2`
> - setup: `6ba650aab7df966f91fac4d19cb5bfe885b452f5d026efa4f8e16486c3ffbd24`

#### 2.0.1 Opção A — Instalador (C.R.I.S-Setup.exe)

1. Baixe `C.R.I.S-Setup.exe` na página da release (link acima).
2. (Opcional) Verifique o SHA-256 no PowerShell:
   ```powershell
   Get-FileHash .\C.R.I.S-Setup.exe -Algorithm SHA256
   ```
3. Execute o instalador (duplo clique). É em **português do Brasil**.
4. A instalação é **por usuário** (`%LOCALAPPDATA%\Programs\C.R.I.S`) — **não** pede
   administrador e a pasta tem permissão de escrita (o servidor grava `data\db.json` ali).
5. A tela "Selecionar Local de Instalação" aparece sempre (você pode escolher a pasta).
   Em atualizações, a pasta anterior é preenchida automaticamente para **preservar os dados**.
6. Ao final, marque "Executar o C.R.I.S. agora" (ou use o atalho do Menu Iniciar / área de
   trabalho).
7. O `C.R.I.S.exe` (launcher em Go) inicia o servidor Node embutido e abre o navegador em
   `http://localhost:8080`.

> **Atualização**: o instalador avisa se o C.R.I.S. estiver rodando (feche a janela antes).
> Se mudar de pasta numa atualização, os dados antigos (`data\db.json`) ficam na pasta antiga —
> o instalador pergunta se quer manter a pasta anterior (recomendado).

#### 2.0.2 Opção A — Portátil (C.R.I.S-portatil.zip)

1. Baixe `C.R.I.S-portatil.zip` e extraia em uma pasta de sua escolha
   (ex.: `C:\CRIS` ou `C:\Users\<você>\Documents\CRIS`).
2. Verifique o SHA-256 se quiser.
3. Entre na pasta extraída e execute `C.R.I.S.exe`.
4. O servidor inicia e o navegador abre em `http://localhost:8080`.
5. **Não mova apenas o .exe** — ele precisa da pasta `node-v26.15.1-win-x64\`, `server\`,
   `public\` e `data\` ao lado.

> A versão portátil é ideal para pendrive ou para levar a mesa para outro PC sem instalar.

#### 2.0.3 Importar dados na versão Windows (instalador/portátil)

O pacote inclui `ImportarDados.exe`, que roda o importador interativo (`tools/import-from-firebase.mjs`)
usando o Node embutido:

1. Feche o C.R.I.S. (se estiver rodando).
2. Execute `ImportarDados.exe` (Menu Iniciar → "Importar dados (C.R.I.S.)" ou a pasta de instalação).
3. Siga o menu interativo (escolha o que importar, limites etc.).
4. Ao terminar, inicie o `C.R.I.S.exe` novamente — o servidor recarrega `data\db.json`.

> O importador baixa imagens para `data\uploads\`. Mantenha a pasta `data\` no backup.

#### 2.0.4 Onde ficam os dados (Windows instalador/portátil)

- Instalador: `%LOCALAPPDATA%\Programs\C.R.I.S\data\` (ou a pasta que você escolheu).
- Portátil: `<pasta-extraída>\data\`.
- Arquivos: `db.json` (banco), `uploads\` (imagens), `jwt-secret.txt` (segredo de sessão).
- Para backup, copie a pasta `data\` inteira (com o servidor fechado).

### 2.1 Requisitos (apenas para a Opção B — fonte/Node.js)

- Windows 10/11.
- **Node.js 18+** (testado no 22). Baixe em <https://nodejs.org> (instalador LTS).
- Git (opcional, para clonar) — <https://git-scm.com>.
- ~100 MB livres (projeto ~80 MB + dados).

Verifique no PowerShell/CMD:

```powershell
node --version
npm --version
```

### 2.2 Obter o projeto

**Opção A — clonar (recomendado, para atualizar depois):**

```powershell
cd C:\Users\User\Documents
git clone https://github.com/SuppaHackaD/cris-selfhost cris-selfhost
cd cris-selfhost
```

**Opção B — baixar ZIP:** baixe o repositório no GitHub → "Code → Download ZIP" → extraia em
`C:\Users\User\Documents\cris-selfhost`.

### 2.3 Configurar (opcional, mas recomendado)

```powershell
copy .env.example .env
notepad .env
```

Edite conforme o cenário. Para um grupo de amigos, o mínimo útil:

```env
PORT=8080
HOST=0.0.0.0
ALLOW_OPEN_REGISTRATION=true
ADMIN_EMAILS=seuemail@exemplo.com
```

- `ADMIN_EMAILS`: e-mails que entram como tier 7 (Equipe) e podem criar conta mesmo com registro
  fechado.
- `ALLOW_OPEN_REGISTRATION=true`: qualquer um pode criar conta (bom para onboarding de jogadores).
  Mude para `false` depois que todo mundo tiver conta.

### 2.4 Iniciar o servidor

```powershell
npm start
```

Saída esperada:

```
  C.R.I.S. self-host rodando em http://localhost:8080
  Dados: C:\...\cris-selfhost\data
  Google OAuth: desativado (login local)
```

Abra <http://localhost:8080> no navegador do host para confirmar. O servidor cria `data/db.json`
na primeira execução.

> **Manter rodando**: deixe a janela do PowerShell aberta. Para parar: `Ctrl+C` (salva o banco).
> Para rodar em segundo plano no Windows, use `start /b npm start` ou crie um atalho. Em produção
> (VPS), use Docker (`docker compose up -d --build`).

### 2.5 Liberar no Firewall do Windows

Para que outros dispositivos acessem, libere a porta 8080:

**PowerShell (como Administrador):**

```powershell
New-NetFirewallRule -DisplayName "CRIS SelfHost 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow
```

Ou via GUI: Painel de Controle → Firewall do Windows Defender → Configurações avançadas →
Regras de Entrada → Nova Regra → Porta → TCP → 8080 → Permitir.

> Sem isso, a LAN funciona mas a VPN também depende da porta estar aberta para a interface da VPN.

### 2.6 Descobrir o IP do host

**LAN (IP local):**

```powershell
ipconfig
```

Procure "Endereço IPv4" da sua placa de rede (ex.: `192.168.1.50` ou `192.168.0.10`).

**VPN (ZeroTier/Tailscale):** os IPs são atribuídos pela VPN (ver seções 4 e 5).

---

## 3. Uso em LAN (mesma rede)

Cenário mais simples: host e clients no mesmo Wi-Fi/roteador.

### 3.1 No host

1. Servidor rodando (`npm start`).
2. Firewall liberado (2.5).
3. Anote o IP local (ex.: `192.168.1.50`).

### 3.2 No client (qualquer dispositivo na mesma rede)

1. Abra o navegador.
2. Acesse `http://192.168.1.50:8080` (troque pelo IP real do host).
3. A página inicial do C.R.I.S. deve carregar.

### 3.3 Criar contas

- Clique em **LOGIN** (abre `/__cris/login`).
- **Por e-mail**: informe e-mail e nome → conta criada na hora. (Sem senha!)
- **Contas existentes**: lista as contas do servidor; clique para entrar.
- Cada pessoa cria a sua conta (ou o host cria para todos).

### 3.4 Jogar em grupo

- Mestre cria campanha → convida jogadores (por link local, que agora usa o host local).
- Jogadores criam fichas (agentes) e entram na campanha.
- Mesa virtual, combates, escudo do mestre: todos acessíveis a todos.

### 3.5 Limitações da LAN

- Só funciona enquanto todos estiverem no mesmo roteador/Wi-Fi.
- Se alguém estiver fora de casa (celular em 4G, amigo remoto), use ZeroTier ou Tailscale.
- Roteadores com "AP isolation"/"client isolation" bloqueiam comunicação entre dispositivos —
  desative se necessário.

---

## 4. ZeroTier — passo a passo (Windows + Android)

ZeroTier cria uma **rede virtual (overlay)** entre seus dispositivos, como se estivessem no mesmo
LAN, mesmo estando em redes diferentes ou cidades diferentes. Gratuito para uso pessoal (até 25
dispositivos na rede free).

### 4.1 Conceitos

- **Network ID**: identificador de 16 caracteres hex (ex.: `a1b2c3d4e5f6g7h8`) da sua rede.
- **Membro**: cada dispositivo que entra na rede.
- **Autorização**: por padrão, novos membros entram "não autorizados" e o admin (você) precisa
  autorizar no painel web.
- **IP virtual (Managed IP)**: IP atribuído ao dispositivo dentro da rede ZeroTier
  (faixa `10.x.x.x` ou `172.x.x.x` ou `192.168.x.x` conforme configuração).

### 4.2 Criar a conta e a rede (no navegador, uma vez)

1. Acesse <https://my.zerotier.com> e crie uma conta (e-mail + senha, ou Google/GitHub).
2. Confirme o e-mail.
3. No painel, clique em **"Create A Network"** (ou "Networks → Create").
4. Uma rede é criada com um **Network ID** (16 hex). Anote-o.
5. Clique na rede para abrir as configurações:
   - **Name**: dê um nome (ex.: `cris-rpg`).
   - **Access Control**: deixe "Private" (recomendado) — exige autorização de cada membro.
   - **IPv4 Auto-Assign**: deixe marcado (atribui IPs automaticamente). Anote a faixa
     (ex.: `10.147.17.0/24`).
6. Em **Members**, por enquanto vazio. Você autorizará os dispositivos depois.

### 4.3 Instalar o ZeroTier no host (Windows)

1. Baixe o instalador em <https://www.zerotier.com/download/> → "Windows".
2. Execute o instalador (aceite UAC). O ZeroTier roda como serviço (ícone na bandeja).
3. Clique no ícone da bandeja → **"Join Network"**.
4. Cole o **Network ID** e clique em Join.
5. O dispositivo aparece no painel web em **Members** como "Not Authorized".

### 4.4 Autorizar o host no painel

1. Volte em <https://my.zerotier.com> → sua rede → **Members**.
2. Encontre o host (pelo nome do computador ou pelo endereço ZeroTier).
3. Marque a caixa **"Auth?"** (autorizar).
4. (Opcional) Dê um nome amigável em "Name" (ex.: `host-pc`).
5. Aguarde alguns segundos — o host recebe um IP virtual (coluna "Managed IPs", ex.:
   `10.147.17.5`).

### 4.5 Verificar conectividade no host

No PowerShell:

```powershell
zerotier-cli listnetworks
```

Deve mostrar a rede com status `OK` e um IP em "Managed IPs". Ou simplesmente abra o navegador e
accesse `http://<IP-ZeroTier-do-host>:8080` — deve abrir o C.R.I.S.

> Se não abrir, verifique o firewall do Windows para a interface do ZeroTier (algumas vezes o
> Windows classifica a rede ZeroTier como "Pública" e bloqueia). Veja [9. Solução de problemas](#9-solução-de-problemas).

### 4.6 Instalar o ZeroTier no client (Windows)

Repita no PC do jogador:

1. Baixe/instale o ZeroTier (<https://www.zerotier.com/download/>).
2. Ícone da bandeja → "Join Network" → cole o **Network ID**.
3. No painel web (<https://my.zerotier.com>), em **Members**, autorize o novo dispositivo
   (marque "Auth?").
4. Anote o IP virtual atribuído a esse client (não é necessário para acessar, mas útil para
   debug).

### 4.7 Instalar o ZeroTier no client (Android)

1. Abra a **Google Play Store** e instale **"ZeroTier One"** (app oficial).
2. Abra o app → toque em **"+"** (adicionar rede).
3. Cole o **Network ID** (16 hex) e toque em "Add Network".
4. O app pede permissão de VPN → aceite ("OK"/"Permitir").
5. Um interruptor aparece para a rede → ligue-o.
6. O dispositivo aparece no painel web em **Members** como "Not Authorized".
7. No painel web (no navegador do host ou de qualquer lugar), autorize o dispositivo (marque
   "Auth?").
8. Aguarde: o app mostra "OK" e um IP virtual na rede.

> **Dica Android**: mantenha o app aberto em segundo plano. Se a VPN desconectar, o acesso ao
> C.R.I.S. cai. Ative "Always-on VPN" nas configurações do Android se quiser persistência:
> Configurações → Rede e Internet → VPN → ZeroTier → engrenagem → "Sempre ativa".

### 4.8 Acessar o C.R.I.S. via ZeroTier

Em qualquer client (Windows ou Android), com a VPN conectada:

1. Abra o navegador.
2. Acesse `http://<IP-ZeroTier-do-host>:8080`
   (ex.: `http://10.147.17.5:8080`).
3. Faça login/crie conta.

> **Use o IP do host na rede ZeroTier**, não o IP local da LAN. O IP ZeroTier do host é o que
> aparece em "Managed IPs" no painel.

### 4.9 Cenário: 1 host + N clients via ZeroTier

1. Host: instala ZeroTier, entra na rede, é autorizado → recebe IP virtual (ex. `10.147.17.5`).
2. Host inicia o servidor (`npm start`) normalmente — ele já escuta em `0.0.0.0:8080`, então
   aceita conexões vindas do túnel ZeroTier.
3. Cada jogador:
   - Instala ZeroTier (Windows ou Android).
   - Entra na mesma rede (mesmo Network ID).
   - É autorizado pelo admin no painel.
   - Acessa `http://10.147.17.5:8080`.
4. Admin pode renomear cada membro no painel para identificar (ex.: `jogador-ana`, `jogador-bruno`).

**Boas práticas ZeroTier:**
- Mantenha **Access Control = Private** para que estranhos não entrem sem autorização.
- Não compartilhe o Network ID publicamente (quem tem o ID pode pedir entrada, mas você autoriza).
- Se um dispositivo for perdido/roubado, remova-o do painel (clique no "X" ao lado do membro).
- O host precisa do ZeroTier rodando **e** do servidor rodando.

### 4.10 Dicas e troubleshooting ZeroTier

- **"Network not found" / não conecta**: verifique o Network ID (16 hex, sem espaços).
- **Dispositivo não aparece no painel**: aguarde ~30 s; confirme que a VPN está ativa (ícone).
- **Autorizado mas sem IP**: clique em "Revoke" e autorize de novo; ou reinicie o serviço
  ZeroTier.
- **Host acessível pelo IP ZeroTier mas C.R.I.S. não abre**: firewall do Windows bloqueando a
  interface ZeroTier. Veja [9](#9-solução-de-problemas).
- **Android: VPN cai ao bloquear tela**: ative "Always-on VPN" (4.7).
- **ZeroTier no Android não funciona em algumas operadoras**: algumas bloqueiam UDP; o ZeroTier
  faz fallback para TCP/HTTPS (mais lento mas funciona). Paciência.
- **Limite free**: 25 membros por rede — mais que suficiente para um grupo de RPG.

---

## 5. Tailscale — alternativa

Tailscale é outra VPN overlay (baseada em WireGuard), com onboarding mais simples (login com
conta Google/Microsoft/GitHub, MagicDNS, compartilhamento fácil). Gratuito para uso pessoal
(plano "Personal", até 100 dispositivos e 3 usuários em redes compartilhadas — para um grupo de
amigos, ok).

### 5.1 Conceitos

- **Tailnet**: sua rede privada Tailscale (uma por conta).
- **MagicDNS**: nomes amigáveis (ex.: `host-pc.tailnet-name.ts.net`) em vez de IPs.
- **IPs Tailscale**: faixa `100.x.x.x` (CGNAT).
- **Compartilhamento**: você pode compartilhar um dispositivo com outro usuário Tailscale
  (útil quando o mestre e os jogadores têm contas diferentes).

### 5.2 Host (Windows)

1. Baixe em <https://tailscale.com/download/windows> e instale.
2. Faça login com sua conta (Google/Microsoft/GitHub/Microsoft SSO).
3. O app conecta automaticamente. Ícone na bandeja mostra "Connected".
4. Descubra o IP/nome do host:
   - Abra o app → "This device" → copie o IP `100.x.x.x`.
   - Ou use MagicDNS: `http://<nome-da-maquina>.<tailnet>.ts.net:8080`.
   - No PowerShell: `tailscale ip -4`.

### 5.3 Client (Windows)

1. Instale o Tailscale no PC do jogador, faça login.
   - **Mesma conta do host**: o dispositivo aparece automaticamente na tailnet do host.
   - **Conta diferente**: o host precisa compartilhar o dispositivo (5.5).
2. Acesse `http://<IP-ou-MagicDNS-do-host>:8080`.

### 5.4 Client (Android)

1. Instale **"Tailscale"** na Play Store.
2. Abra → faça login com a mesma conta (ou aceite convite de compartilhamento).
3. Ative o interruptor (VPN).
4. Aceite a permissão de VPN.
5. Acesse `http://<IP-ou-MagicDNS-do-host>:8080` no navegador.

> **Always-on**: Configurações do Android → Rede → VPN → Tailscale → "Sempre ativa", para não
> cair ao bloquear a tela.

### 5.5 Compartilhar o host com outros usuários (contas diferentes)

Se o mestre e os jogadores usam contas Tailscale diferentes:

1. No host, abra o app Tailscale → clique no dispositivo → **"Share"** (ou no admin console
   <https://login.tailscale.com/admin/machines>).
2. Gere um link de convite e envie aos jogadores.
3. O jogador abre o link, aceita → o host aparece na tailnet dele como dispositivo compartilhado.
4. Jogador acessa `http://<IP-do-host>:8080`.

### 5.6 MagicDNS e HTTPS (opcional)

- Com MagicDNS ativo (padrão), use `http://host-pc:8080` em vez do IP.
- Tailscale oferece certificados HTTPS para domínios `*.ts.net` (útil se quiser `https://`).
  Para o C.R.I.S. não é necessário (HTTP local basta), mas pode ser configurado via
  `tailscale cert` + proxy reverso se desejar.

### 5.7 Comparação ZeroTier vs Tailscale

| Aspecto | ZeroTier | Tailscale |
| --- | --- | --- |
| Onboarding | Network ID + autorização manual no painel | Login com conta (Google/Microsoft/GitHub) |
| Contas para grupo | Uma conta admin basta | Cada pessoa pode ter conta própria + compartilhamento |
| Limite free | 25 membros/rede | 100 dispositivos, 3 usuários (personal) |
| Nomes amigáveis | Não (só IPs) | MagicDNS (nomes) |
| Android | App "ZeroTier One" | App "Tailscale" |
| Firewall/UDP | Pode ter problemas em redes restritivas | WireGuard, mais robusto |
| Complexidade | Média (autorizar cada membro) | Baixa |
| Recomendado para | Grupo pequeno, controle total | Grupo com contas separadas, onboarding rápido |

**Recomendação**: se todos são amigos e você quer controle simples, **ZeroTier**. Se cada jogador
tem (ou quer ter) sua própria conta e você quer onboarding por link, **Tailscale**. Ambos
funcionam; escolha um e não misture (ou misture se quiser redundância, mas não é necessário).

---

## 6. Cenário completo: 1 host + vários jogadores

### 6.1 Arquitetura

```
[Host PC]  -- servidor Node (porta 8080) + ZeroTier/Tailscale
   │
   ├── data/db.json   (banco compartilhado)
   ├── data/uploads/  (imagens)
   └── data/jwt-secret.txt
        │
        ├── Client 1 (Windows) ── navegador → http://<IP-VPN-host>:8080
        ├── Client 2 (Android) ── navegador → http://<IP-VPN-host>:8080
        └── Client N ...
```

### 6.2 Checklist do host

- [ ] Node.js instalado.
- [ ] Projeto clonado/baixado.
- [ ] `.env` configurado (PORT, HOST=0.0.0.0, ADMIN_EMAILS).
- [ ] Firewall liberado (porta 8080).
- [ ] VPN instalada e conectada (ZeroTier ou Tailscale).
- [ ] Host autorizado/membro da VPN.
- [ ] IP virtual do host anotado.
- [ ] Servidor rodando (`npm start`).
- [ ] Teste local: `http://localhost:8080` abre.
- [ ] Teste via VPN: `http://<IP-VPN-host>:8080` abre no próprio host.

### 6.3 Checklist de cada client

- [ ] VPN instalada e conectada (mesma rede/convite).
- [ ] Membro autorizado (ZeroTier) ou compartilhamento aceito (Tailscale).
- [ ] Navegador abre `http://<IP-VPN-host>:8080`.
- [ ] Conta criada (login por e-mail ou conta existente).

### 6.4 Fluxo de jogo típico

1. **Host** inicia o servidor e a VPN antes da sessão.
2. **Jogadores** conectam na VPN e abrem a URL.
3. **Mestre** cria a campanha, copia o link de convite (agora local) e envia no grupo (WhatsApp/Discord).
4. **Jogadores** abrem o link, criam fichas, entram na campanha.
5. **Mesa virtual**: mestre abre `/mesa-virtual/:id`; jogadores acessam a mesma URL.
6. Ao final, host faz backup (seção 8) e pode parar o servidor (`Ctrl+C`).

### 6.5 Contas e permissões

- Contas criadas por e-mail recebem tier 7 se o e-mail estiver em `ADMIN_EMAILS`; caso contrário
  tier 0 → mas o app sobe para tier 7 no primeiro login (patente liberada para todos). Na prática,
  todos têm acesso total (Mesa Virtual, homebrew ilimitado etc.).
- Para restringir criação de contas depois que todo mundo entrou: `ALLOW_OPEN_REGISTRATION=false`
  no `.env` e reinicie o servidor. Só contas existentes (e admins) entram.
- Contas importadas do C.R.I.S. original não têm e-mail; aparecem na lista de "Contas existentes"
  na página de login (busque pelo nome) e entram com um clique.

### 6.6 Vários mestres?

O modelo é "1 servidor = 1 banco compartilhado". Vários mestres podem usar o mesmo servidor
(campanhas separadas por usuário). Se quiser servidores separados (ex.: um por mesa), rode em
portas diferentes (`PORT=8081`) ou em máquinas diferentes.

---

## 7. Importar dados do C.R.I.S. original (opcional)

Se você ou seus jogadores tinham fichas/campanhas no C.R.I.S. original, importe antes de jogar:

```powershell
npm run import
```

Menu interativo. Ou por linha de comando:

```powershell
# tudo de um usuário (pelo link da ficha)
node tools/import-from-firebase.mjs --user https://crisordemparanormal.com/agente/AbC123xyz

# só fichas, máx 200
node tools/import-from-firebase.mjs --only agents --limit 200
```

Depois: **pare e reinicie o servidor** (`Ctrl+C` → `npm start`) para recarregar o `db.json`.
As contas importadas aparecem na página de login (busque pelo nome).

> O Firestore original pode sair do ar; importe enquanto ainda estiver acessível. Guarde um
> snapshot: `--snapshot backup.json`.

---

## 8. Backup e manutenção

### 8.1 O que fazer backup

- `data/db.json` (banco inteiro).
- `data/uploads/` (imagens).
- `data/jwt-secret.txt` (segredo de sessão — se perder, todos deslogam, mas não perde dados).
- `.env` (configuração) — só na Opção B (fonte).

**Onde fica `data/` por forma de instalação:**
- Instalador: `%LOCALAPPDATA%\Programs\C.R.I.S\data\` (ou a pasta escolhida).
- Portátil: `<pasta-extraída>\data\`.
- Fonte: `<pasta-do-projeto>\data\`.

### 8.2 Backup manual (Windows)

```powershell
# pare o servidor (Ctrl+C) para garantir consistência, ou copie com o servidor rodando (risco de
# cópia parcial, mas o store salva periodicamente)
xcopy data C:\backup\cris-data\ /E /I /Y
```

### 8.3 Backup automático (script simples)

Crie `backup.ps1`:

```powershell
$src = "C:\Users\User\Documents\cris-selfhost\data"
$dst = "C:\backup\cris-" + (Get-Date -Format "yyyyMMdd-HHmm")
Copy-Item $src $dst -Recurse
```

Agende no "Agendador de Tarefas" do Windows (diário).

### 8.4 Atualizar o projeto

```powershell
git pull
npm start
```

O `patch-bundle.mjs` já está aplicado no repositório; se precisar reaplicar:

```powershell
node tools/patch-bundle.mjs
```

### 8.5 Migrar para outro PC

1. Copie a pasta inteira (incluindo `data/`).
2. No novo PC, instale Node.js.
3. Rode `npm start`.
4. (Opcional) Reconfigure a VPN no novo host e avise os jogadores do novo IP.

---

## 9. Solução de problemas

### "Não consigo acessar do outro dispositivo"

1. Servidor rodando? (`npm start` na janela).
2. IP correto? Use o IP da VPN (ZeroTier/Tailscale) ou o IP local da LAN — não `localhost`.
3. Porta incluída? `:8080`.
4. Firewall do Windows liberado? (2.5). Teste desativando temporariamente o firewall.
5. VPN conectada nos dois lados? (ícone na bandeja).
6. Membro autorizado (ZeroTier)? Verifique no painel.
7. Rede ZeroTier/Tailscale ativa no client? (interruptor ligado).

### "Windows classificou a rede VPN como Pública e bloqueou"

- Painel de Controle → Rede e Internet → Central de Rede e Compartilhamento → clique na rede
  → "Rede pública" → mude para "Rede privada" (ou "Rede doméstica"). Isso relaxa o firewall.
- Ou crie regra de firewall específica para a porta 8080 (2.5).

### "Android não conecta / VPN cai"

- Ative "Always-on VPN" (4.7 / 5.4).
- Desative economia de bateria para o app da VPN.
- Algumas operadoras bloqueiam UDP; ZeroTier faz fallback (mais lento). Tailscale (WireGuard)
  costuma ser mais robusto.

### "Página abre mas fica branca / erro no console"

- Limpe o cache do navegador (Ctrl+F5) — os bundles usam `no-cache` mas caches antigos podem
  atrapalhar.
- Verifique a versão do Node (>=18).
- Veja o console do servidor (janela do PowerShell) por erros.

### "Erro 401 ao salvar ficha/campanha"

- Você não está logado. Faça login (`LOGIN`).
- Se a conta foi importada, entre por "Contas existentes" (sem senha).

### "Dados não aparecem para os outros jogadores"

- O store salva em disco; leitura é pública. Verifique se todos estão no **mesmo** servidor
  (mesmo IP:porta).
- Atualize a página (F5) — o polling é de ~1 s, mas o estado local pode estar stale.

### "Porta 8080 em uso"

- Mude `PORT=8090` no `.env` e reinicie. Lembre de atualizar a URL e o firewall.

### "C.R.I.S.exe diz que não encontrou o Node.js"

- Na versão portátil, a pasta `node-v26.15.1-win-x64\` precisa estar **ao lado** do
  `C.R.I.S.exe`. Se você moveu só o .exe, volte a extrair o ZIP completo.
- No instalador, isso não deve ocorrer (Node vem embutido). Reinstale se necessário.
- Alternativa: instale o Node.js 18+ e adicione-o ao PATH do Windows.

### "O instalador não abre / SmartScreen bloqueou"

- O .exe não é assinado digitalmente (projeto não comercial). No SmartScreen, clique em
  "Mais informações" → "Executar assim mesmo".
- Verifique o SHA-256 antes de executar (seção 2.0).

### "Host dormiu/desligou no meio da sessão"

- Servidor parou. Reabra o PowerShell e `npm start`. Os dados já estão salvos em `data/db.json`.
- Avise os jogadores para recarregar a página.

### "Quero rodar como serviço (sem janela aberta)"

- Windows: use **NSSM** (Non-Sucking Service Manager) ou crie uma Tarefa Agendada que roda
  `node server/index.mjs` no logon com "Executar oculto".
- Ou use Docker Desktop + `docker compose up -d --build` (recomendado para deixar rodando).

---

## 10. Segurança e avisos importantes

- **Login sem senha**: qualquer pessoa com acesso à URL pode entrar em qualquer conta listada.
  Por isso, **não exponha o servidor na internet aberta** (Cloudflare Tunnel sem autenticação,
  port-forward no roteador, etc.) sem antes fechar o registro e/ou configurar Google OAuth.
- **VPN = rede privada**: ZeroTier/Tailscale mantêm o servidor acessível apenas aos membros
  autorizados. É a forma recomendada de jogar com amigos remotos.
- **LAN**: ok se a rede for sua (casa). Cuidado em redes públicas (café, hotel) — use VPN.
- **Dados**: o banco é um JSON local. Faça backup (seção 8).
- **Direitos**: este projeto não é oficial nem endossado pelo autor do C.R.I.S. nem pela Jambô
  Editora. Uso não comercial, de fã para fã. Veja `CREDITS.md` e `NOTICE.md`.
- **Remoção de membros**: se alguém sair do grupo, remova-o da VPN (ZeroTier/Tailscale) e, se
  quiser, feche o registro (`ALLOW_OPEN_REGISTRATION=false`).

---

## 11. Referência rápida de comandos

**Host (Windows — instalador/portátil):**

```powershell
# Iniciar (duplo clique ou atalho)
C.R.I.S.exe
# ou, no portátil, a partir da pasta extraída:
.\C.R.I.S.exe

# Importar dados (menu interativo)
ImportarDados.exe

# Verificar checksum (PowerShell)
Get-FileHash .\C.R.I.S-Setup.exe -Algorithm SHA256
```

**Host (Windows — fonte/Node.js):**

```powershell
cd C:\Users\User\Documents\cris-selfhost
npm start                                    # iniciar
# Ctrl+C                                      # parar (salva)
ipconfig                                     # IP local
zerotier-cli listnetworks                    # status ZeroTier
tailscale ip -4                              # IP Tailscale
node tools/import-from-firebase.mjs          # importar dados
git pull                                     # atualizar
```

**Firewall (PowerShell admin):**

```powershell
New-NetFirewallRule -DisplayName "CRIS 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow
```

**URLs úteis:**

- App: `http://localhost:8080` (host) / `http://<IP>:8080` (clients)
- Login: `http://<IP>:8080/__cris/login`
- Patente: `http://<IP>:8080/__cris/patente`
- Health: `http://<IP>:8080/api/health`
- ZeroTier painel: <https://my.zerotier.com>
- Tailscale admin: <https://login.tailscale.com/admin>

---

## Apêndice A — Rodar com Docker (host)

Se preferir container (recomendado para deixar rodando 24/7):

```powershell
docker compose up -d --build
```

Dados persistem no volume `cris-data`. Para parar: `docker compose down`. Para ver logs:
`docker compose logs -f`.

## Apêndice B — Variáveis de ambiente relevantes para rede

| Variável | Padrão | Efeito na rede |
| --- | --- | --- |
| `PORT` | `8080` | porta do servidor |
| `HOST` | `0.0.0.0` | interface de escuta (não mude para 127.0.0.1 se quiser acesso externo) |
| `PUBLIC_URL` | (deduzido) | URL usada em links absolutos/OAuth; defina se usar túnel/domínio |
| `ALLOW_OPEN_REGISTRATION` | `true` | permite criação de contas por qualquer um |
| `ADMIN_EMAILS` | — | e-mails com tier 7 (Equipe) |

---

*Documento criado para o repositório cris-selfhost. Dúvidas/bugs: abra uma issue no GitHub.*
