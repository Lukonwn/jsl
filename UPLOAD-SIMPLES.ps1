# ============================================================================
# UPLOAD SIMPLES PARA O GITHUB - JSL Carreiras
# ============================================================================
# Execute: botão direito -> "Executar com PowerShell"
# ============================================================================

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  UPLOAD PARA O GITHUB" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host ""

# Configurar Git para não abrir editor
$env:GIT_EDITOR = "true"

# 1. Configurar identidade
Write-Host "[1] Configurando Git..." -ForegroundColor Yellow
git config --global user.email "lukonwn@gmail.com"
git config --global user.name "Lukonwn"

# 2. Remover .git antigo completamente
Write-Host "[2] Removendo repositorio antigo..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Remove-Item -Recurse -Force .git -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
}

# 3. Iniciar novo repositorio
Write-Host "[3] Iniciando novo repositorio..." -ForegroundColor Yellow
git init
git remote add origin https://github.com/Lukonwn/jsl.git
git add .

# 4. Commit
Write-Host "[4] Fazendo commit..." -ForegroundColor Yellow
git commit -m "JSL Carreiras - site com painel admin para upload de APK" --no-edit 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "   Commit realizado com sucesso!" -ForegroundColor Green
} else {
    Write-Host "   Commit falhou (pode ser que nao haja mudancas)" -ForegroundColor Yellow
}

# 5. Push forçado
Write-Host "[5] Enviando para o GitHub..." -ForegroundColor Yellow
git push -u origin master --force 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "   Tentando branch main..." -ForegroundColor Yellow
    git push -u origin main --force 2>$null
}

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "==============================================" -ForegroundColor Green
    Write-Host "  SUCESSO! Codigo enviado para o GitHub!" -ForegroundColor Green
    Write-Host "  Acesse: https://github.com/Lukonwn/jsl" -ForegroundColor Green
    Write-Host "==============================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "==============================================" -ForegroundColor Red
    Write-Host "  ERRO ao enviar para o GitHub" -ForegroundColor Red
    Write-Host "==============================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possíveis soluções:" -ForegroundColor Yellow
    Write-Host "1. Faça login no GitHub: git config --global credential.helper store" -ForegroundColor Gray
    Write-Host "2. Crie um Personal Access Token em: github.com/settings/tokens" -ForegroundColor Gray
    Write-Host "3. Use o token como senha quando pedir" -ForegroundColor Gray
}

Write-Host ""
Read-Host "Pressione ENTER para sair"
