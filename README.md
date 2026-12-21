# C.R.I.S. — Cópia Self-Hosted (preservação)

Cópia do site **[crisordemparanormal.com](https://crisordemparanormal.com)** — C.R.I.S., a
plataforma de fichas digitais do RPG *Ordem Paranormal*, criada por **Bruno "Soul" Sargi** em
setembro de 2022 — adaptada para rodar **100% offline, sem Firebase** e sem nenhum serviço externo.

> **O C.R.I.S. original tem encerramento anunciado para 23 de dezembro de 2026.** (anúncio do autor em
> 15/12/2026). Este repositório é uma cópia de preservação: o frontend original (bundle, CSS,
> imagens, fontes) foi espelhado como estava no ar e a sua camada de dados (Firebase Auth,
> Firestore e Storage) foi substituída por um servidor Node.js local.

- O que é: espelho do site + servidor local + importador de dados do Firestore original.
- O que **não** é: não é oficial, não é endossado pelo autor nem pela Jambô Editora, não tem fins
  comerciais e não é uma reescrita — o app é o original, apenas "desligado" do Firebase.
- Créditos e direitos: [`CREDITS.md`](CREDITS.md) · [`NOTICE.md`](NOTICE.md) · [`LICENSE`](LICENSE)

![Página inicial do C.R.I.S. self-hosted](docs/screenshot-home.jpg)

---

## Sumário

- [Por que este projeto existe](#por-que-este-projeto-existe)
- [O que tem aqui](#o-que-tem-aqui)
- [Como usar (rápido)](#como-usar-rápido)
- [Login](#login)
- [Importar os dados do C.R.I.S. original](#importar-os-dados-do-cris-original)
- [O que funciona](#o-que-funciona)
- [Diferenças em relação ao site original](#diferenças-em-relação-ao-site-original)
- [Como funciona (arquitetura)](#como-funciona-arquitetura)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Publicar / hospedar](#publicar--hospedar)
- [Créditos, direitos e isenção](#créditos-direitos-e-isenção)

---

## Por que este projeto existe

O C.R.I.S. foi a principal plataforma gratuita de fichas digitais de *Ordem Paranormal* no Brasil:
fichas completas, rolagens automáticas, campanhas, escudo do mestre, combates, mesa virtual e
homebrew. Em **15/12/2026** o autor anunciou o encerramento do site para **23/12/2026**, por
motivos pessoais e custos de manutenção — e a migração de fichas para a RPGpédia, antes prevista,
foi cancelada.

Com o site fora do ar, quem dependia dele perderia a ferramenta. Esta cópia existe para que o
C.R.I.S. continue **funcionando**: o mesmo app, as mesmas fichas, as mesmas regras — rodando em
qualquer computador, VPS ou container, sem depender de Firebase nem de conexão com a internet.

O Firestore original era legível publicamente com a API key que vinha no próprio site. Antes do
desligamento, o script [`tools/import-from-firebase.mjs`](tools/import-from-firebase.mjs) ainda
permite trazer fichas/campanhas/homebrew de lá para o banco local (veja
[Importar dados](#importar-os-dados-do-cris-original)).

## O que tem aqui

| Pasta / arquivo | O que é |
| --- | --- |
| `public/` | Frontend original espelhado (bundle JS, CSS, imagens, fontes self-hosted) + shims locais |
| `public/__cris/` | Camada nova: shim de rede, cliente Firestore local e cliente de login |
| `server/` | Servidor Node.js sem dependências: estáticos, API de dados (Firestore em JSON), Auth, Storage, login |
| `tools/` | Scripts de build (`patch-bundle`, `selfhost-fonts`) e o importador do Firestore |
| `data/` | Banco local (`db.json`), uploads e segredo JWT — criado na primeira execução |
| `CREDITS.md` | Atribuição ao autor original e aos criadores de Ordem Paranormal |
| `NOTICE.md` | Propriedade intelectual, compromissos (não comercial, remoção) e contato |
| `LICENSE` | MIT — **apenas** para o código novo (servidor, shims, scripts); não cobre o bundle/imagens |
| `Dockerfile` / `docker-compose.yml` | Execução em container com um comando |
| `.env.example` | Configuração opcional (porta, URL pública, admins, Google OAuth) |

## Como usar (rápido)

Requisitos: **Node.js 18+** (testado no 22). Não existe `npm install` — o servidor usa só módulos
nativos do Node. O app roda em qualquer navegador moderno (Chrome, Firefox, Edge).

```bash
git clone <url-do-repo> cris-selfhost
cd cris-selfhost
cp .env.example .env      # opcional
npm start                 # ou: node server/index.mjs
```

Abra **http://localhost:8080**. O servidor cria `data/db.json` na primeira execução.

### Com Docker

```bash
docker compose up -d --build     # sobe em http://localhost:8080, dados no volume cris-data
```

### Variáveis de ambiente (opcionais)

| Variável | Padrão | Descrição |
| --- | --- | --- |
| `PORT` / `HOST` | `8080` / `0.0.0.0` | porta e interface |
| `PUBLIC_URL` | (deduzido do request) | URL pública, ex.: `https://cris.exemplo.com` |
| `DATA_DIR` | `./data` | onde ficam `db.json`, uploads e o segredo JWT |
| `ADMIN_EMAILS` | — | e-mails (vírgula) que ganham tier 7 (Equipe) ao entrar |
| `ALLOW_OPEN_REGISTRATION` | `true` | `false` = só contas já existentes entram |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | — | ativam "Entrar com Google" (opcional) |
| `ACCESS_LOG` | `0` | `1` = loga cada requisição no console |

## Login

O botão **LOGIN** abre uma página local (`/__cris/login`) em vez do popup do Firebase:

- **Por e-mail** — informe e-mail (e nome); a conta é criada na hora e um blob de sessão
  compatível com o SDK do Firebase é gravado no IndexedDB (`firebaseLocalStorageDb`). O frontend
  original reconhece o usuário sem nenhuma alteração.
- **Contas existentes** — lista as contas do servidor com busca por nome, e-mail ou uid (clique
  para entrar).
- **Google (opcional)** — com `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` definidos, aparece
  "Entrar com Google" (OAuth 2.0 local; callback `<PUBLIC_URL>/api/auth/google/callback`).

Contas com e-mail em `ADMIN_EMAILS` recebem tier 7 (Equipe).

> **Atenção (sem senha):** o login local identifica quem você é, mas não pede senha — a página de
> login lista as contas e basta um clique para entrar em qualquer uma delas. É proposital (assim
> dá para entrar em contas importadas do C.R.I.S., que não tinham e-mail/senha) e funciona bem em
> servidor privado ou entre amigos; num servidor público de verdade, qualquer visitante pode entrar
> em qualquer conta. Se quiser login com Google, basta configurar `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`.

> Contas vindas do C.R.I.S. original (importadas) **não têm e-mail** — o C.R.I.S. nunca guardou
> e-mail em `users/<uid>`. Elas aparecem na lista da página de login (busque pelo nome) e entram
> com um clique. Internamente o servidor usa `<uid>@cris.local` como e-mail "efetivo", porque o
> frontend original exige um e-mail no usuário autenticado.

## Importar os dados do C.R.I.S. original

O site tem encerramento anunciado para 23 de dezembro, mas o Firestore ainda está acessível publicamente com a API key que vinha no
bundle do site (enquanto o projeto Firebase não for desligado). O script
`tools/import-from-firebase.mjs` traz esses documentos para `data/db.json`, **do jeito que o app
espera** (mesmas coleções, ids e formatos):

| Grupo (`--only`) | Coleções | O que é |
| --- | --- | --- |
| `agents` | `characters` | fichas de agente |
| `campaigns` | `campaigns`, `campaignLogs` | campanhas e logs de campanha |
| `homebrew` | `homebrewCreatures`, `homebrewItems`, `homebrewPowers`, `homebrewRituals` | homebrew |
| `users` | `users` | usuários (viram contas locais para login) |
| `all` | tudo acima | todas as coleções |

### Modo interativo (mais fácil)

```bash
npm run import          # ou: node tools/import-from-firebase.mjs
```

Abre um menu para escolher o que importar (tudo, só fichas, campanhas, homebrew, usuários,
coleções individuais, ou só o conteúdo de um usuário/uma ficha), com limite opcional e opção de
ignorar fichas privadas.

### Por linha de comando

```bash
# tudo (respeitando o teto de tamanho — veja "Tamanho" abaixo)
node tools/import-from-firebase.mjs --all

# só fichas de agente, no máximo 200
node tools/import-from-firebase.mjs --only agents --limit 200

# campanhas + homebrew, só as públicas, até 500 de cada
node tools/import-from-firebase.mjs --only campaigns,homebrew --public-only --limit 500

# tudo de um usuário, a partir do link da ficha dele
node tools/import-from-firebase.mjs --user https://crisordemparanormal.com/agente/AbC123xyz

# só o conteúdo de um uid
node tools/import-from-firebase.mjs --user Ej7kQm2Xv9Lp3Rt5Yb8N

# simular (mostra contagem e tamanho estimados, sem gravar)
node tools/import-from-firebase.mjs --only characters --public-only --dry-run

# salvar um snapshot bruto e importar depois, offline
node tools/import-from-firebase.mjs --snapshot backup.json --all --limit 1000
node tools/import-from-firebase.mjs --from backup.json --only agents
node tools/import-from-firebase.mjs --from backup.json --out outro-db.json --replace
```

Opções principais (veja `--help` para a lista completa):

| Opção | Efeito |
| --- | --- |
| `--only <lista>` | grupos (`agents`, `campaigns`, `homebrew`, `users`, `all`) e/ou coleções individuais, separados por vírgula |
| `--all` | todas as coleções |
| `--user <uid \| link>` | só o conteúdo de um usuário (uid ou link `/agente/<id>`) |
| `--public-only` | pula fichas com `private: true` |
| `--limit <n>` | máximo de documentos por coleção |
| `--dry-run` | mostra contagem/tamanho estimados e não grava |
| `--snapshot <arquivo>` | exporta os documentos crus para um JSON (não mexe no banco) |
| `--from <arquivo>` | usa um snapshot como fonte, sem acessar o Firestore |
| `--out <arquivo>` | banco de destino (padrão `data/db.json`) |
| `--replace` | substitui o `db.json` em vez de mesclar |
| `--max-mb <n>` / `--force` | teto de tamanho estimado (padrão 250 MB) / ignora o teto |
| `--no-accounts` | não cria contas locais a partir de `users` |
| `--no-images` | não baixa as fotos/imagens do Firebase Storage referenciadas nos documentos |

### Tamanho (por que "tudo" é relativo)

O banco original é **enorme** (números de dezembro/2026): ~2,2 milhões de fichas (≈42 KB cada, por
causa das descrições de perícias), ~215 mil campanhas, ~1,3 milhão de itens de homebrew e ~810 mil
usuários. "Tudo" são dezenas de GB — não cabe no `data/db.json` local (um único JSON carregado na
memória). Por isso:

- prefira `--user <seu uid/link>`, `--only <grupo>` e/ou `--limit <n>`;
- o script mostra a contagem e o tamanho estimados antes de baixar e respeita `--max-mb`;
- cada documento importado funciona normalmente no app — dá para importar aos poucos.

As fotos (perfil, campanha, ameaça, ficha) ficam no Firebase Storage e os documentos só guardam a
URL. O importador baixa essas imagens para `data/uploads/` e anota em `db.json` → `files`; na hora
de ler, o `fs-client.js` troca `https://firebasestorage.googleapis.com/...` pelo host local, então
elas continuam aparecendo offline. Use `--no-images` se quiser só os documentos.

Depois de importar:

1. **pare e reinicie o servidor** (`Ctrl+C` e `npm start`) para ele recarregar o `db.json`;
2. abra a página de login local — a conta do usuário importado aparece na lista (busque pelo nome);
3. entre: as fichas, campanhas e homebrew dele estarão lá, no mesmo lugar.

### Importar os seus próprios dados

- Se você tem o link de uma ficha sua (`.../agente/<id>`) ou do seu perfil (`.../perfil/<uid>`), use
  `--user <link>` — o script descobre o dono (uid) e traz tudo dele.
- Fichas em campanhas de outras pessoas (você é jogador, o dono da campanha é o mestre) também são
  cobertas: o importador busca essas campanhas e os logs delas pelo id, porque a tela da ficha só
  termina de carregar se o documento da campanha existir.
- `--snapshot backup.json` gera um arquivo único com os documentos crus; guarde-o como backup
  (dá para reimportar com `--from` mais tarde, mesmo sem internet).

## Atualização no Windows

A versão Windows inclui um atualizador independente. Consulte [docs/ATUALIZADOR.md](docs/ATUALIZADOR.md) para saber como o AtualizarCRIS.exe consulta Releases, instala uma versão nova e preserva a pasta data/ e o arquivo .env.

O pacote Windows é compilado pela GitHub Action Build Windows packages. Uma Release publicada com o arquivo C.R.I.S-portatil.zip é necessária para que o atualizador automático encontre uma versão.

## O que funciona

- Todas as páginas públicas: home, blog (≈60 posts), ameaças, sobre, política de privacidade etc.
- Conta: login/logout, perfil (`/perfil/:id`), patente, foto de perfil (upload local em
  `data/uploads/`).
- Agentes: criação passo a passo (`/novo-agente`), lista (`/agentes`), ficha completa
  (`/agente/:id`) com perícias, ataques, poderes, rituais, inventário e rolagens.
- Campanhas: criar/editar, convidar jogadores, adicionar agentes, combates, escudo do mestre
  (`/escudo-do-mestre/:id`), logs (`campaignLogs`).
- Homebrew: ameaças, habilidades, rituais e itens (limite de 50 por usuário no original; aqui é
  ilimitado, como todos os benefícios de patente).
- Mesa virtual (`/mesa-virtual/:id`): cenas com mapa, biblioteca de tokens (inclusive os do
  sistema), camadas/escudo do mestre, rolagens e histórico — **liberada para todo mundo** (veja
  abaixo). Modo Brutal, Oblívio, Invazores, Despertados e telas de stream (`/agente/stream/:id`
  etc.) também estão no pacote.

Os dados de jogo (usuários, agentes, campanhas, homebrew) começam vazios — são criados pelos
usuários ou importados do Firestore original.

## Diferenças em relação ao site original

São poucas e todas para conseguir rodar offline:

- **Login local** em `/__cris/login` (lista de contas + criar conta) em vez do popup do Google.
  Quem importa usuários pelo `npm run import` ganha uma conta local para cada um
  (e-mail sintético `<uid>@cris.local`, já que o original não guardava e-mail).
- **Mesa Virtual liberada para todos.** No C.R.I.S. oficial o botão "Mesa Virtual" só abria se
  algum jogador da campanha tivesse a patente *Agente Especial* ou superior (`tier >= 4`), comprada
  por assinatura. Como as assinaturas acabaram junto com o site, o `patch-bundle.mjs` removeu essa
  checagem (`tier>=4` → sempre verdadeiro) — a patente continua aparecendo no perfil, só não
  bloqueia mais nada.
- **Link direto para a mesa virtual funciona.** No original, abrir `/mesa-virtual/:id` direto
  (link novo, bookmark, F5 vindo da home) redirecionava para `/campanhas` por causa de um guard do
  router; o patch desliga esse redirecionamento.
- **Patente: todo mundo é nível máximo (Equipe, 7) e todos os benefícios estão liberados.** No
  C.R.I.S. oficial a patente era comprada por assinatura no Catarse e liberava: 15 fichas / 6
  campanhas / 50 homebrews no nível 0; fichas ilimitadas + “ocultar anúncios” a partir de Operador
  (3); campanhas/homebrews ilimitados e **Mesa Virtual** a partir de Agente Especial (4). Agora não
  há mais como assinar, então o `patch-bundle.mjs` sobe o `tier` para 7 no primeiro login (contas
  novas já nascem com 7) e remove a checagem `tier >= 4` da Mesa Virtual. A página local
  `/__cris/patente` explica isso e lista os níveis originais.
- **Nenhum link manda para fora sem ser crédito.** Os botões “Patente”/“Adicionar Patente” e o
  carrossel “Quero Apoiar o C.R.I.S.” apontavam para o Catarse e agora abrem `/__cris/patente`;
  os links de compartilhar ficha, portrait do OBS (`/agente/stream/:id`) e campanha apontavam para
  `crisordemparanormal.com` e agora usam o host local (`window.location.origin`). As imagens que
  vinham do Firebase Storage (`firebasestorage.googleapis.com`) são reescritas para o servidor
  local pelo `fs-client.js` e baixadas pelo importador para `data/uploads/`. Continuam externos
  só os créditos: Jambô Editora, “Powered by Soul” (Twitch), Discord, X/@CrisOrdemPrnml e as
  campanhas dos criadores de conteúdo citadas nas fontes do homebrew.
- **Sem anúncios, sem GTM/Analytics, sem Google Fonts/Typekit** — anúncios e rastreadores são
  neutralizados pelo `shim.js`, e as fontes são servidas de `public/fonts/`.
- **Escrita exige login.** Leitura de dados é pública (como no Firestore original), mas
  `POST /api/fs/set|update|add|delete` e upload/remoção no Storage sem sessão respondem `401` —
  assim ninguém com a URL consegue vandalizar o banco.
- **`/assets/*` não fica mais “immutable” no navegador**: os bundles são patchados no lugar (sem
  mudar o hash do Vite), então o servidor manda `Cache-Control: no-cache` (revalida por ETag) e o
  `patch-bundle.mjs` acrescenta `?v=<hash do conteúdo>` nas referências de `.js`, assim um simples
  reload (F5) já baixa o JS novo mesmo em navegador que tinha a versão antiga em cache.
- Tudo o mais (rotas, telas, textos, conteúdo oficial embutido nos chunks) é o bundle original,
  sem alterações.

## Como funciona (arquitetura)

O frontend original é um SPA Vue 3 + Vite que fala diretamente com o Firebase. Em vez de reescrever
a aplicação, o espelho mantém os bundles originais e intercepta apenas a camada de dados:

1. **`public/__cris/shim.js`** (carregado antes do bundle) redireciona as URLs do Firebase
   (`identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `firestore.googleapis.com`,
   `www.googleapis.com`) para `/__fb/...` no servidor local, e neutraliza scripts de terceiros
   (GTM, Analytics, Typekit, AdSense, `apis.google.com`).
2. **`public/__cris/fs-client.js`** reimplementa a API do Firestore usada pelo app
   (`getFirestore, collection, doc, query, where, getDoc, getDocs, setDoc, updateDoc, addDoc,
   deleteDoc, onSnapshot`, `serverTimestamp`, `increment`, `arrayUnion`, `arrayRemove`) chamando
   `/api/fs/*` — com polling de 1 s para `onSnapshot`.
3. **`tools/patch-bundle.mjs`** injeta no bundle um bloco que troca as funções importadas do SDK do
   Firebase pelas versões locais (`window.CRIS.fs.*`) e as de login (`signInWithPopup` →
   `/__cris/login`), aponta o Storage para o servidor local, libera a Mesa Virtual (remove a
   exigência de patente `tier >= 4` e o guard que jogava links diretos de `/mesa-virtual/:id` em
   `/campanhas`) e ajusta a patente (todos no nível 7, links locais em vez do Catarse, links de
   compartilhar/stream no host local).
4. **Servidor** (`server/`):
   - `store.mjs` — banco JSON (`data/db.json`) com semântica de coleções/documentos do Firestore
     (tipos, `mapValue`, `arrayValue`, `timestamp`, `increment`, `arrayUnion`, filtros etc.);
   - `api.mjs` — API local de dados (`/api/fs/get|query|set|update|add|delete`) e de sessão
     (`/api/auth/*`);
   - `firebase-rest.mjs` — emula os endpoints REST do Firebase Auth (`accounts:lookup`,
     `accounts:signInWithIdp`, `securetoken/v1/token`) que o SDK original ainda chama;
   - `storage.mjs` — emula o Firebase Storage (`/v0/b/<bucket>/o`, multipart, `?alt=media`);
   - `login.mjs` — página de login local e fluxo OAuth do Google;
   - `static.mjs` — arquivos estáticos com fallback de SPA (`index.html`), páginas locais sem
     extensão (`/__cris/patente` → `.html`) e `no-cache` para `/assets/` e `/__cris/`.
5. **Fontes** — `tools/selfhost-fonts.mjs` baixou Google Fonts e Adobe Typekit para
   `public/fonts/`; o CSS principal importa `google.css` / `typekit.css` locais.

Nenhuma requisição sai para a internet com o app rodando (verificado: zero requests externos).

### Regerar/atualizar

```bash
node tools/patch-bundle.mjs      # reaplica o patch no bundle (idempotente)
node tools/selfhost-fonts.mjs    # rebaixa fontes e reescreve o CSS principal
```

## Estrutura do repositório

```
cris-selfhost/
├── server/                    servidor local (Node puro, sem dependências)
│   ├── index.mjs              HTTP + rotas
│   ├── store.mjs              banco JSON com semântica Firestore
│   ├── api.mjs                /api/fs/* e /api/auth/*
│   ├── firebase-rest.mjs      emulação REST do Firebase Auth
│   ├── storage.mjs            emulação do Firebase Storage
│   ├── login.mjs              página de login local + OAuth
│   ├── static.mjs             estáticos + fallback de SPA
│   ├── tokens.mjs             JWT/refresh tokens no formato Firebase
│   ├── http-util.mjs          helpers HTTP
│   └── config.mjs             .env e padrões
├── public/                    frontend original espelhado (~77 MB, 868 arquivos)
│   ├── index.html
│   ├── assets/  img/          bundle, CSS, imagens originais
│   ├── fonts/                 Google Fonts + Typekit self-hosted
│   └── __cris/                shim.js · fs-client.js · login-client.js · patente.html
├── tools/
│   ├── patch-bundle.mjs       injeção do bridge no bundle
│   ├── selfhost-fonts.mjs     download/reescrita das fontes
│   └── import-from-firebase.mjs   importador do Firestore original
├── data/                      banco/uploads (criado ao rodar; fora do git)
├── CREDITS.md  NOTICE.md  LICENSE  README.md
├── docs/                      captura de tela usada no README
├── Dockerfile  docker-compose.yml  render.yaml  .env.example  .gitignore  .gitattributes  .dockerignore
└── package.json               scripts: start, dev, import, patch, fonts
```

## Publicar / hospedar

O repositório é autossuficiente: envie a pasta inteira (~80 MB). `data/db.json`,
`data/jwt-secret.txt` e `data/uploads/` ficam fora do git (veja `.gitignore`).

> **GitHub Pages não serve para hospedar o app inteiro**: Pages só entrega arquivos estáticos e
> aqui existe um servidor Node (login, dados, uploads). Use Pages no máximo para uma página de
> apresentação.

Opções para hospedar de verdade:

- **Docker** em qualquer VPS/PC: `docker compose up -d --build` (porta 8080, volume `cris-data`).
- **Render / Railway / Fly.io**: build pelo `Dockerfile`, porta 8080, volume para
  `/app/data`. Há um [`render.yaml`](render.yaml) pronto (Blueprint → New Blueprint Instance). No
  Render, disco persistente só existe em plano pago (o blueprint já usa `starter`); no free tier
  dá para usar sem disco, mas os dados somem a cada deploy/restart, e o serviço hiberna sem tráfego.
- **Máquina local + túnel** (Cloudflare Tunnel / ngrok) apontando para `localhost:8080`.

Em qualquer caso, defina `PUBLIC_URL` (ex.: `https://cris.exemplo.com`) e, se quiser login com
Google, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` com o callback
`<PUBLIC_URL>/api/auth/google/callback`.

> Pessoalmente só recomendo usar em redes privadas (VPNs) por segurança

## Créditos, direitos e isenção

- **C.R.I.S. original**: criado por **Bruno "Soul" Sargi** — <https://crisordemparanormal.com> ·
  [@CrisOrdemPrnml](https://x.com/CrisOrdemPrnml). O bundle, o CSS, os textos e as imagens do site
  são dele (e de seus respectivos autores) e **não** foram relicenciados por esta cópia.
- ***Ordem Paranormal***: © Jambô Editora Ltda. e seus criadores (Rafael Lange / Cellbit e equipe).
  Todos os direitos reservados.
- **Fontes**: Google Fonts (SIL OFL / Apache 2.0) e Adobe Typekit (EULAs em
  `public/fonts/typekit.css`).
- **Código novo deste repositório** (servidor, shims, scripts, docs): MIT — veja `LICENSE`.
- **Isenção**: este projeto **não é oficial**, não tem vínculo com o C.R.I.S., com o autor, com a
  Jambô Editora ou com os criadores de *Ordem Paranormal*, e não é endossado por eles. É feito de
  fã para fã, **sem fins comerciais** (sem anúncios, sem venda de acesso).
- **Remoção**: se algum detentor de direitos quiser ajuste ou remoção, abra uma issue ou use o
  contato em [`NOTICE.md`](NOTICE.md) — atendemos prontamente.

O rodapé original do site (aviso da Fan Content Policy) é mantido dentro do próprio app.

Detalhes completos em [`CREDITS.md`](CREDITS.md) e [`NOTICE.md`](NOTICE.md).
