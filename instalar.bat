@echo off
title BioLink Pro - Instalacao
color 0C

echo.
echo  ================================================
echo   CROMOS IT - BioLink Pro
echo   Instalando dependencias...
echo  ================================================
echo.

:: Verificar se Node.js esta instalado
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERRO] Node.js nao encontrado!
    echo.
    echo  Por favor instale o Node.js em:
    echo  https://nodejs.org  (versao LTS recomendada)
    echo.
    pause
    exit /b 1
)

echo  [OK] Node.js encontrado: 
node -v

:: Verificar se npm esta disponivel
npm -v >nul 2>&1
if %errorlevel% neq 0 (
    echo  [ERRO] npm nao encontrado!
    pause
    exit /b 1
)

echo  [OK] npm encontrado:
npm -v
echo.

:: Instalar dependencias
echo  Instalando pacotes npm...
echo.
npm install

if %errorlevel% neq 0 (
    echo.
    echo  [ERRO] Falha ao instalar dependencias.
    pause
    exit /b 1
)

echo.
echo  ================================================
echo   Instalacao concluida com sucesso!
echo   Agora execute:  iniciar.bat
echo  ================================================
echo.
pause
