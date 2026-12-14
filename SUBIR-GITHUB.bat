@echo off
cd /d "C:\Users\Delll\Desktop\jsl"
echo ========================================
echo  JSL Carreiras - Enviando para GitHub
echo  Repositorio: https://github.com/Lukonwn/jsl.git
echo ========================================
echo.

echo Configurando identidade do Git...
git config --global user.email "lukonwn@gmail.com"
git config --global user.name "Lukonwn"
echo.

echo Inicializando repositorio...
git init
git remote remove origin 2>nul
git remote add origin https://github.com/Lukonwn/jsl.git
git add .
echo.

echo Fazendo commit...
git commit -m "JSL Carreiras - site com painel admin para upload de APK"
echo.

echo Enviando codigo para o GitHub (branch main)...
git push -u origin main 2>nul

if %ERRORLEVEL% neq 0 (
    echo.
    echo Tentando branch master...
    git push -u origin master
)

echo.
echo ========================================
echo  CONCLUIDO!
echo  Acesse: https://github.com/Lukonwn/jsl
echo ========================================
pause
