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

- Responsável por esta cópia: quem publica este repositório — fale por **issue** aqui no GitHub
  (ou troque esta linha pelo seu nome/e-mail).
- Contato do autor original: crisordemparanormal@gmail.com · [@CrisOrdemPrnml](https://x.com/CrisOrdemPrnml)

## Observação sobre dados de usuários

Os dados que existiam no Firebase do C.R.I.S. (contas, fichas, campanhas, homebrew) não fazem parte
deste repositório: o banco começa vazio (`data/db.json` é criado ao rodar o servidor).
Para trazer fichas/campanhas/homebrew do Firestore original (ou de um snapshot), use o importador
`npm run import` — veja o [README](README.md#importar-os-dados-do-cris-original).
