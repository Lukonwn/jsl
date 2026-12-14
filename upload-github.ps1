# ============================================================================
# UPLOAD PARA O GITHUB - JSL Carreiras
# ============================================================================
# Execute este arquivo com o PowerShell (botão direito -> "Executar com PowerShell")
# ============================================================================

Write-Host "==============================================" -ForegroundColor Cyan
Write-Host "  Enviando JSL Carreiras para o GitHub" -ForegroundColor Cyan
Write-Host "  Repo: https://github.com/Lukonwn/jsl.git" -ForegroundColor Cyan
Write-Host "==============================================" -ForegroundColor Cyan
Write-Host ""

# Configurar Git para não abrir editor
$env:GIT_EDITOR = "true"
$env:GIT_MERGE_AUTOEDIT = "no"

# Configurar identidade
Write-Host "[1] Configurando Git..." -ForegroundColor Yellow
git config --global user.email "lukonwn@gmail.com"
git config --global user.name "Lukonwn"

# Apagar o .git completamente e recomeçar do zero
Write-Host "[2] Removendo repositorio antigo..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .git -ErrorAction SilentlyContinue

# Iniciar novo repositorio
Write-Host "[3] Iniciando novo repositorio..." -ForegroundColor Yellow
git init
git remote add origin https://github.com/Lukonwn/jsl.git
git add .

# Commit
Write-Host "[4] Fazendo commit..." -ForegroundColor Yellow
git commit -m "JSL Carreiras - site com painel admin para upload de APK" --no-edit 2>$null

# Baixar e sobrescrever remoto
Write-Host "[5] Baixando versoes remotas..." -ForegroundColor Yellow
git fetch origin 2>$null

# Tentar reset para master ou main
try {
    git reset --hard origin/master 2>$null
} catch {
    git reset --hard origin/main 2>$null
}

# Restaurar arquivos locais
git add .
git commit -m "JSL Carreiras - site com painel admin para upload de APK" --no-edit 2>$null

# Push forçado
Write-Host "[6] Enviando para o GitHub..." -ForegroundColor Yellow
git push -u origin master --force 2>$null || git push -u origin main --force

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "==============================================" -ForegroundColor Green
    Write-Host "  SUCESSO! Codigo enviado para o GitHub!" -ForegroundColor Green
    Write-Host "  Acesse: https://github.com/Lukonwn/jsl" -ForegroundColor Green
    Write-Host "==============================================" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "==============================================" -ForegroundColor Red
    Write-Host "  ERRO ao enviar" -ForegroundColor Red
    Write-Host "  Talvez precise fazer login no GitHub primeiro" -ForegroundColor Red
    Write-Host "==============================================" -ForegroundColor Red
}

Write-Host ""
Read-Host "Pressione ENTER para sair"
