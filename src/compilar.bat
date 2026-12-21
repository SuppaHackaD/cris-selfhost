@echo Off

set GOOS=windows
set GOARCH=amd64
set CGO_ENABLED=0

echo compilando "C.R.I.S.exe"...
go build -ldflags "-s -w -X main.mode=server"  -o ..\C.R.I.S.exe       .

echo compilando "ImportarDados.exe"...
go build -ldflags "-s -w -X main.mode=import" -o ..\ImportarDados.exe .

echo compilando "AtualizarCRIS.exe"...
go build -ldflags "-s -w -X main.mode=update" -o ..\AtualizarCRIS.exe .