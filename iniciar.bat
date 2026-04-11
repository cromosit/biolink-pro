@echo off
title BioLink Pro - Servidor
color 0C

echo.
echo  ================================================
echo   CROMOS IT - BioLink Pro
echo   Iniciando servidor...
echo  ================================================
echo.

:: Verificar se node_modules existe
if not exist "node_modules\" (
    echo  [AVISO] Dependencias nao instaladas.
    echo  Executando instalacao automatica...
    echo.
    call instalar.bat
)

:: Verificar se Node.js esta instalado
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERRO] Node.js nao encontrado!
    echo  Execute instalar.bat primeiro.
    pause
    exit /b 1
)

echo  Servidor iniciando...
echo  Acesse: http://localhost:3000
echo.
echo  Pressione CTRL+C para parar o servidor.
echo.

:: Abrir navegador automaticamente apos 2 segundos
start "" cmd /c "timeout /t 2 >nul && start http://localhost:3000"

:: Iniciar servidor
node server.js

pause
