@echo off
title BioLink Pro - Verificacao do Ambiente
color 0C

echo.
echo  ================================================
echo   CROMOS IT - BioLink Pro
echo   Verificando ambiente...
echo  ================================================
echo.

set ERROS=0

:: 1. Node.js
echo  [1/5] Verificando Node.js...
node -v >nul 2>&1
if %errorlevel% equ 0 (
    echo       OK - Node.js instalado:
    node -v
) else (
    echo       ERRO - Node.js NAO encontrado!
    echo       Instale em: https://nodejs.org
    set /a ERROS+=1
)
echo.

:: 2. npm
echo  [2/5] Verificando npm...
npm -v >nul 2>&1
if %errorlevel% equ 0 (
    echo       OK - npm instalado:
    npm -v
) else (
    echo       ERRO - npm NAO encontrado!
    set /a ERROS+=1
)
echo.

:: 3. node_modules
echo  [3/5] Verificando dependencias (node_modules)...
if exist "node_modules\" (
    echo       OK - Dependencias instaladas.
) else (
    echo       AVISO - node_modules nao encontrado.
    echo       Execute instalar.bat para instalar.
    set /a ERROS+=1
)
echo.

:: 4. public/index.html
echo  [4/5] Verificando arquivos do projeto...
if exist "public\index.html" (
    echo       OK - public\index.html encontrado.
) else (
    echo       ERRO - public\index.html NAO encontrado!
    set /a ERROS+=1
)
echo.

:: 5. server.js
echo  [5/5] Verificando server.js...
if exist "server.js" (
    echo       OK - server.js encontrado.
) else (
    echo       ERRO - server.js NAO encontrado!
    set /a ERROS+=1
)
echo.

echo  ================================================
if %ERROS% equ 0 (
    echo   Tudo OK! Execute iniciar.bat para comecar.
) else (
    echo   %ERROS% problema(s) encontrado(s).
    echo   Corrija os erros acima e tente novamente.
)
echo  ================================================
echo.
pause
