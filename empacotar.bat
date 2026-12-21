@echo off
setlocal
chcp 65001 >nul 2>&1
cd /d "%~dp0"
title Empacotar C.R.I.S.

echo ============================================================
echo   C.R.I.S. — montagem do pacote (ZIP portátil + instalador)
echo ============================================================
echo.

if not exist "C.R.I.S.exe" goto :semexe
if not exist "ImportarDados.exe" goto :semexe
if not exist "AtualizarCRIS.exe" goto :semexe
if not exist "package.json" goto :semrepo
if not exist "node-v26.15.1-win-x64\node.exe" goto :semnode

echo [1/4] Copiando arquivos para a pasta "pacote" ...
if exist "pacote" rmdir /s /q "pacote"
robocopy "%~dp0." "pacote" /E /XD .git dist inno Output pacote src cris-exe-kit data /XF empacotar.bat .env /NFL /NDL /NJH /NJS /NP /R:1 /W:1
if errorlevel 8 (
  echo   ERRO: falha ao copiar os arquivos.
  pause
  exit /b 1
)
if exist "inno\cris.ico" copy /y "inno\cris.ico" "pacote\cris.ico" >nul

echo [2/4] Criando o ZIP portátil "dist\C.R.I.S-portatil.zip" ...
if not exist "dist" mkdir "dist"
del /q "dist\C.R.I.S-portatil.zip" >nul 2>&1
where tar >nul 2>&1
if errorlevel 1 (
  echo   ERRO: o comando "tar" do Windows nao foi encontrado ^(Windows 10 ou mais recente^).
  pause
  exit /b 1
)
tar -a -c -f "dist\C.R.I.S-portatil.zip" -C "pacote" .
if not exist "dist\C.R.I.S-portatil.zip" (
  echo   ERRO: nao foi possivel criar o ZIP.
  pause
  exit /b 1
)

echo [3/4] Procurando o Inno Setup ^(6 ou 7^) ...
set "ISCC="
set "PF86=%ProgramFiles(x86)%"
rem Procura em: Inno local do usuario, Program Files, Program Files (x86) e PATH.
for /d %%D in ("%LocalAppData%\Programs\Inno Setup*") do if exist "%%~fD\ISCC.exe" if not defined ISCC set "ISCC=%%~fD\ISCC.exe"
for /d %%D in ("%ProgramFiles%\Inno Setup*") do if exist "%%~fD\ISCC.exe" if not defined ISCC set "ISCC=%%~fD\ISCC.exe"
for /d %%D in ("%PF86%\Inno Setup*") do if exist "%%~fD\ISCC.exe" if not defined ISCC set "ISCC=%%~fD\ISCC.exe"
if not defined ISCC for /f "delims=" %%I in ('where ISCC.exe 2^>nul') do if not defined ISCC set "ISCC=%%I"

if not defined ISCC (
  echo.
  echo   Inno Setup NAO encontrado ^(procuramos Inno Setup 6 e 7^).
  echo   Instale em: https://jrsoftware.org/isdl.php6
  echo   Depois execute este .bat de novo para gerar o Setup.exe.
  echo.
  echo   Alternativa: se o ISCC.exe existir, compile manualmente com o
  echo   caminho completo, por exemplo:
  echo     "C:\Program Files\Inno Setup 7\ISCC.exe" "inno\CRISSetup.iss"
  echo.
  echo   Enquanto isso, o ZIP portatil ja foi gerado com sucesso em "dist\".
  goto :fim
)

echo [4/4] Compilando o instalador...
echo        %ISCC%
"%ISCC%" "inno\CRISSetup.iss"
if errorlevel 1 (
  echo.
  echo   ERRO na compilacao do Inno Setup (veja as mensagens acima).
  pause
  exit /b 1
)

echo.
echo ============================================================
echo   PRONTO!
echo   ZIP portatil : dist\C.R.I.S-portatil.zip
echo   Instalador   : dist\C.R.I.S-Setup.exe
echo ============================================================
goto :fim

:semexe
echo ERRO: C.R.I.S.exe, ImportarDados.exe e/ou AtualizarCRIS.exe nao encontrados nesta pasta.
echo.
echo Extraia o CONTEUDO do cris-exe-kit.zip para dentro da pasta do projeto
echo (a mesma onde fica o package.json) e execute o empacotar.bat de novo.
pause
exit /b 1

:semrepo
echo ERRO: package.json nao encontrado.
echo Execute este .bat de dentro da pasta do projeto cris-selfhost
echo (ao lado do package.json), nao de dentro do kit.
pause
exit /b 1

:semnode
echo ERRO: pasta node-v26.15.1-win-x64 nao encontrada.
echo Sem ela o pacote nao tera o Node embutido e nao rodara em PCs
echo que nao tenham o Node instalado.
echo Copie a pasta node-v26.15.1-win-x64 para aqui e refaca o pacote.
pause
exit /b 1

:fim
echo.
pause
