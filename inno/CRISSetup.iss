; ============================================================================
; C.R.I.S. Self-Host — script do instalador (Inno Setup 6.3+ ou 7)
; ----------------------------------------------------------------------------
; Compile com:  ISCC.exe inno\CRISSetup.iss
;   (ou dê duplo clique em empacotar.bat, que faz tudo)
;
; Instala em {localappdata}\Programs\C.R.I.S — sem pedir administrador e com
; permissão de escrita para o servidor gravar data\db.json.
; ============================================================================
#define MyAppName "C.R.I.S. Self-Host"
#define MyAppNameShort "C.R.I.S."
#define MyAppVersion "1.1.0"
#define MyAppExeName "C.R.I.S.exe"
#define MyImportExeName "ImportarDados.exe"

[Setup]
AppId={{866AE7F0-27D1-473F-A5CD-8636D7A27835}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher=Cópia de preservação self-hosted (não oficial)
DefaultDirName={localappdata}\Programs\C.R.I.S
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
; Sempre mostra a página "Selecionar Local de Instalação" (o padrão "auto"
; pula a página quando encontra uma instalação anterior — em atualizações).
DisableDirPage=no
; Mostra a pasta escolhida na tela "Pronto" antes de instalar.
AlwaysShowDirOnReadyPage=yes
; Atualizações já vêm com a pasta anterior preenchida (preserva data\).
UsePreviousAppDir=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
MinVersion=10.0
OutputDir=..\dist
OutputBaseFilename=C.R.I.S-Setup
SetupIconFile=cris.ico
UninstallDisplayIcon={app}\C.R.I.S.exe
UninstallDisplayName={#MyAppName}
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
AppMutex=C.R.I.S-selfhost
ChangesAssociations=no

[Languages]
Name: "brazilianportuguese"; MessagesFile: "compiler:Languages\BrazilianPortuguese.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "..\pacote\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion

[Icons]
Name: "{autoprograms}\{#MyAppNameShort}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\cris.ico"
Name: "{autoprograms}\Importar dados ({#MyAppNameShort})"; Filename: "{app}\{#MyImportExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\cris.ico"
Name: "{autoprograms}\Atualizar {#MyAppNameShort}"; Filename: "{app}\AtualizarCRIS.exe"; WorkingDir: "{app}"; IconFilename: "{app}\cris.ico"
Name: "{autodesktop}\{#MyAppNameShort}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; IconFilename: "{app}\cris.ico"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Executar o {#MyAppNameShort} agora"; WorkingDir: "{app}"; Flags: postinstall nowait skipifsilent

[Code]
{ Verifica se o C.R.I.S. está rodando antes de instalar/atualizar/desinstalar. }
function IsAppRunning(): Boolean;
var
  ResultCode: Integer;
begin
  Result := Exec(ExpandConstant('{cmd}'),
    '/C tasklist /FI "IMAGENAME eq C.R.I.S.exe" | findstr /I /C:"C.R.I.S.exe" >nul',
    '', SW_HIDE, ewWaitUntilTerminated, ResultCode) and (ResultCode = 0);
end;

{ Pasta da instalação anterior (registrada pelo próprio Inno em HKCU). }
function GetPreviousInstallDir(): String;
var
  S: String;
begin
  Result := '';
  if RegQueryStringValue(HKCU,
    'Software\Microsoft\Windows\CurrentVersion\Uninstall\{866AE7F0-27D1-473F-A5CD-8636D7A27835}_is1',
    'Inno Setup: App Path', S) then
    Result := S;
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  PrevDir: String;
begin
  if IsAppRunning() then
  begin
    Result := 'O C.R.I.S. está em execução. Feche a janela dele (botão X ou Ctrl+C) e clique em Instalar novamente.';
    exit;
  end;

  { Troca de pasta numa atualização: avisa que os dados ficam para trás
    (data\db.json mora dentro da pasta de instalação). Em modo silencioso
    SuppressibleMsgBox devolve o padrão (IDYES) e mantém a pasta anterior. }
  PrevDir := GetPreviousInstallDir();
  if (PrevDir <> '') and
     (CompareText(AddBackslash(PrevDir), AddBackslash(ExpandConstant('{app}'))) <> 0) and
     FileExists(AddBackslash(PrevDir) + 'data\db.json') then
  begin
    if SuppressibleMsgBox(
         'Foi encontrada uma instalação anterior em:'#13#10 + PrevDir + #13#10#13#10 +
         'Os dados (fichas, contas e uploads) ficam na pasta "data" dentro da instalação. '#13#10 +
         'Instalando em outra pasta, o C.R.I.S. começará do zero — os dados antigos '#13#10 +
         'continuarão guardados apenas na pasta antiga.'#13#10#13#10 +
         'Manter a pasta anterior? (recomendado ao atualizar)',
         mbConfirmation, MB_YESNO, IDYES) = IDYES then
      WizardForm.DirEdit.Text := PrevDir;
  end;
end;

function InitializeUninstall(): Boolean;
begin
  if IsAppRunning() then
  begin
    MsgBox('Feche o C.R.I.S. antes de desinstalar.', mbError, MB_OK);
    Result := False;
  end
    else
      Result := True;
end;
