# Atualizador do C.R.I.S. para Windows

O projeto inclui um atualizador independente, AtualizarCRIS.exe. Ele consulta a última versão publicada na seção Releases deste repositório, baixa o pacote portátil e atualiza os arquivos do programa.

## O que é preservado

O atualizador não substitui:
- a pasta data/ (banco local, fichas, campanhas, contas e uploads);
- o arquivo .env (configurações locais);
- o próprio AtualizarCRIS.exe que está em execução. Se uma versão futura modificar o atualizador, baixe o asset AtualizarCRIS.exe da Release e substitua-o manualmente com o programa fechado.

Antes de copiar os arquivos, ele pede para fechar o C.R.I.S. e aguarda o processo C.R.I.S.exe terminar. Quando o GitHub fornece o digest SHA-256 do pacote, ele valida o download antes da instalação.

## Como publicar uma versão

1. Crie e envie uma tag no formato v1.1.0 (ou superior).
2. A GitHub Action Build Windows packages compila os executáveis, baixa o Node.js portátil, monta o ZIP e o instalador.
3. A Action publica C.R.I.S-portatil.zip e C.R.I.S-Setup.exe na Release da tag.
4. O AtualizarCRIS.exe consulta essa Release e usa o ZIP para atualizar a instalação existente.

Também é possível executar a Action manualmente pela aba Actions. Para apenas testar, deixe 'Publicar uma Release' desmarcado; para ativar o atualizador automático, selecione a branch feature/homebrew-rework, marque 'Publicar uma Release' e informe uma tag como v1.1.0. A Action publicará os arquivos na Release e o AtualizarCRIS.exe passará a encontrá-la.

## Limites importantes

- O atualizador precisa de conexão com a internet para consultar e baixar uma Release do GitHub.
- A versão precisa estar publicada como Release com o asset C.R.I.S-portatil.zip.
- O atualizador é destinado à instalação Windows x64 empacotada. Instalações executadas manualmente por Node.js podem continuar sendo atualizadas pelo Git/pelo ZIP.
- Faça backup periódico da pasta data/. O atualizador protege essa pasta, mas não substitui uma rotina de backup.
