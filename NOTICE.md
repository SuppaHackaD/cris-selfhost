# NOTICE — propriedade intelectual e remoção

Este repositório é um **espelho de preservação** do C.R.I.S. — Ordem Paranormal, feito de fã para fã,
sem fins comerciais.

## O que é de quem

| Conteúdo | Titular |
| --- | --- |
| Bundle JS, CSS, layout, textos e imagens do C.R.I.S. (`public/assets`, `public/img`, `public/index.html`) | © Bruno "Soul" Sargi / C.R.I.S. |
| *Ordem Paranormal* (regras, textos, imagens, nomes) | © Jambô Editora Ltda. e seus criadores |
| Fontes em `public/fonts/` | Google (SIL OFL / Apache 2.0) e Adobe Typekit (EULAs listados no CSS) |
| Servidor local, shims, scripts e documentação (`server/`, `tools/`, `public/__cris/`, README) | licença MIT (`LICENSE`) |

A licença MIT cobre **apenas** o código novo (servidor, scripts, shims e documentação). Ela **não**
relicencia o frontend original nem o conteúdo de *Ordem Paranormal*: o bundle em `public/` é
servido como estava no site, e continua sendo propriedade dos seus autores.

## Compromissos

- Uso **não comercial**: sem anúncios, sem venda de acesso, sem monetização.
- Créditos ao autor original, com link para o site e para as redes dele, visíveis no README e nos
  créditos dentro do próprio app.
- Nenhuma alteração de conteúdo (textos, imagens, dados de regras) foi feita; só a camada de
  conexão com o Firebase foi trocada por um servidor local.
- Remoção ou ajuste imediato, a pedido do autor, da Jambô Editora ou de qualquer detentor de
  direitos.

## Contato

- Responsável por esta cópia: <!-- preencha: seu nome / e-mail ou usuário do GitHub -->
- Contato do autor original: crisordemparanormal@gmail.com · [@CrisOrdemPrnml](https://x.com/CrisOrdemPrnml)

## Observação sobre dados de usuários

Os dados que existiam no Firebase do C.R.I.S. (contas, fichas, campanhas, homebrew) não fazem parte
deste repositório. Comece com o banco vazio (`data/db.json` é criado ao rodar o servidor).
Se você exportou seus próprios dados, eles podem ser importados editando `data/db.json` (veja o
formato em `server/store.mjs`).
