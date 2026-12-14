# ============================================================================
# SCRIPT DE UPLOAD PARA O GITHUB - JSL Carreiras (PowerShell)
# ============================================================================
# Este script envia todo o projeto para o repositório:
# https://github.com/Lukonwn/jsl.git
#
# COMO USAR:
# 1. Clique com o botão direito no arquivo SUBIR-GITHUB-FINAL.ps1
# 2. Selecione "Executar com o PowerShell"
# ============================================================================

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  JSL Carreiras - Enviando para GitHub" -ForegroundColor Cyan
Write-Host "  Repositório: https://github.com/Lukonwn/jsl.git" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

# Configurar Git
Write-Host "[1/6] Configurando Git..." -ForegroundColor Yellow
git config --global user.email "lukonwn@gmail.com"
git config --global user.name "Lukonwn"
git config --global core.autocrlf false

# Limpar estado conflitante
Write-Host "[2/6] Limpando estado do Git..." -ForegroundColor Yellow
git merge --abort 2>$null
git rebase --abort 2>$null
git reset --hard HEAD 2>$null
if (Test-Path ".git/MERGE_MSG") { Remove-Item .git/MERGE_MSG -Force }
if (Test-Path ".git/rebase-merge") { Remove-Item .git/rebase-merge -Recurse -Force }
if (Test-Path ".git/rebase-apply") { Remove-Item .git/rebase-apply -Recurse -Force }

# Inicializar e conectar
Write-Host "[3/6] Inicializando repositório..." -ForegroundColor Yellow
git init
git remote remove origin 2>$null
git remote add origin https://github.com/Lukonwn/jsl.git
git add .

# Commit
Write-Host "[4/6] Fazendo commit..." -ForegroundColor Yellow
git commit -m "JSL Carreiras - site com painel admin para upload de APK" --no-edit 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "   (Commit ja existe ou nada novo)" -ForegroundColor Gray
}

# Sincronizar com remoto
Write-Host "[5/6] Sincronizando com repositorio remoto..." -ForegroundColor Yellow
git fetch origin 2>$null
git reset --hard origin/master 2>$null || git reset --hard origin/main 2>$null

# Restaurar arquivos locais
git add .
git commit -m "JSL Carreiras - site com painel admin para upload de APK" --no-edit 2>$null

# Push forçado
Write-Host "[6/6] Enviando para o GitHub..." -ForegroundColor Yellow
git push -u origin master --force 2>$null || git push -u origin main --force

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Green
    Write-Host "  SUCESSO! Codigo enviado para o GitHub!" -ForegroundColor Green
    Write-Host "  Acesse: https://github.com/Lukonwn/jsl" -ForegroundColor Green
    Write-Host "========================================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Red
    Write-Host "  ERRO ao enviar para o GitHub" -ForegroundColor Red
    Write-Host "========================================================" -ForegroundColor Red
}

Write-Host ""
Read-Host "Pressione ENTER para sair"
