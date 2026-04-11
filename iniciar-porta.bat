@echo off
title BioLink Pro - Porta Customizada
color 0C

echo.
echo  ================================================
echo   CROMOS IT - BioLink Pro
echo   Iniciar em porta customizada
echo  ================================================
echo.

set /p PORTA="  Digite a porta desejada (ex: 8080, 4000): "

if "%PORTA%"=="" (
    echo  [AVISO] Porta invalida. Usando porta 3000.
    set PORTA=3000
)

echo.
echo  Iniciando na porta %PORTA%...
echo  Acesse: http://localhost:%PORTA%
echo.

start "" cmd /c "timeout /t 2 >nul && start http://localhost:%PORTA%"

set PORT=%PORTA%
node server.js

pause
