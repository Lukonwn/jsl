# ============================================================================
# SCRIPT DE UPLOAD PARA O GITHUB - JSL Carreiras
# ============================================================================
# Este script envia todo o projeto para o repositório:
# https://github.com/Lukonwn/jsl.git
#
# COMO USAR:
# 1. Abra o PowerShell na pasta C:\Users\Delll\Desktop\jsl
# 2. Execute: .\upload-github.ps1
# ============================================================================

$ErrorActionPreference = "Stop"
$repoUrl = "https://github.com/Lukonwn/jsl.git"
$projectDir = "C:\Users\Delll\Desktop\jsl"

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  JSL Carreiras - Upload para GitHub" -ForegroundColor Cyan
Write-Host "  Repositório: $repoUrl" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

# Verificar se está na pasta correta
if ((Get-Location).Path -ne $projectDir) {
    Write-Host "Mudando para a pasta do projeto..." -ForegroundColor Yellow
    Set-Location $projectDir
}

# 1. Inicializar git se não existir
if (-not (Test-Path ".git")) {
    Write-Host "[1/6] Inicializando repositório git..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "[1/6] Repositório git já existe." -ForegroundColor Green
}

# 2. Adicionar remote origin
Write-Host "[2/6] Configurando remote origin..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin $repoUrl

# 3. Adicionar todos os arquivos
Write-Host "[3/6] Adicionando arquivos..." -ForegroundColor Yellow
git add .

# 4. Fazer commit
Write-Host "[4/6] Fazendo commit..." -ForegroundColor Yellow
git commit -m "JSL Carreiras - site com painel admin para upload de APK" 2>$null

if ($LASTEXITCODE -ne 0) {
    Write-Host "   (Nada novo para commitar ou commit já existente)" -ForegroundColor Gray
}

# 5. Tentar fazer pull primeiro (caso o repositório já tenha arquivos)
Write-Host "[5/6] Sincronizando com o repositório remoto..." -ForegroundColor Yellow
$pullResult = git pull origin main --allow-unrelated-histories 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "   Aviso: não foi fazer pull automático. Tentando branch master..." -ForegroundColor Yellow
    $pullResult = git pull origin master --allow-unrelated-histories 2>&1
}

# 6. Fazer push
Write-Host "[6/6] Enviando código para o GitHub..." -ForegroundColor Yellow
$pushResult = git push -u origin main 2>&1

if ($LASTEXITCODE -ne 0) {
    # Se main falhar, tentar master
    Write-Host "   Tentando branch master..." -ForegroundColor Yellow
    $pushResult = git push -u origin master 2>&1
}

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Green
    Write-Host "  SUCESSO! Código enviado para o GitHub!" -ForegroundColor Green
    Write-Host "  Repositório: $repoUrl" -ForegroundColor Green
    Write-Host "========================================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "PRÓXIMO PASSO:" -ForegroundColor Yellow
    Write-Host "  1. Acesse https://railway.app" -ForegroundColor Gray
    Write-Host "  2. Crie um projeto conectando este repositório GitHub" -ForegroundColor Gray
    Write-Host "  3. Adicione uma Persistent Volume chamada 'jsl-uploads'" -ForegroundColor Gray
    Write-Host "     montada em /app/uploads" -ForegroundColor Gray
    Write-Host "  4. Configure as variáveis de ambiente (SESSION_SECRET, ADMIN_USER, ADMIN_PASS)" -ForegroundColor Gray
    Write-Host "  5. Faça o deploy!" -ForegroundColor Gray
} else {
    Write-Host ""
    Write-Host "========================================================" -ForegroundColor Red
    Write-Host "  ERRO AO ENVIAR PARA O GITHUB" -ForegroundColor Red
    Write-Host "========================================================" -ForegroundColor Red
    Write-Host $pushResult -ForegroundColor Red
    Write-Host ""
    Write-Host "Tente resolver o erro acima e execute o script novamente." -ForegroundColor Yellow
}

Write-Host ""
Read-Host "Pressione ENTER para sair"
