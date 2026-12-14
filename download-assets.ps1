$assets = @{
    "public/assets/logo-jsl.png" = "https://jsl-careers-portal.lovable.app/__l5e/assets-v1/c4dc2c57-8b3b-4d8f-95fd-65b0b50b4bb9/logo-jsl.png"
    "public/assets/hero-frota-BBs6Cg43.jpg" = "https://jsl-careers-portal.lovable.app/assets/hero-frota-BBs6Cg43.jpg"
    "public/assets/pessoa-1-C250netW.jpg" = "https://jsl-careers-portal.lovable.app/assets/pessoa-1-C250netW.jpg"
    "public/assets/pessoa-2-ptsfkGo0.jpg" = "https://jsl-careers-portal.lovable.app/assets/pessoa-2-ptsfkGo0.jpg"
    "public/assets/pessoa-3-B2Y2B09B.jpg" = "https://jsl-careers-portal.lovable.app/assets/pessoa-3-B2Y2B09B.jpg"
    "public/assets/instalar-app.mp4" = "https://jsl-careers-portal.lovable.app/__l5e/assets-v1/decce04c-43f8-4f6b-b865-29786d9fe978/instalar-app.mp4"
}

foreach ($dest in $assets.Keys) {
    $url = $assets[$dest]
    Write-Host "Baixando: $url -> $dest"
    try {
        Invoke-WebRequest -Uri $url -OutFile $dest -ErrorAction Stop
        $size = (Get-Item $dest).Length
        Write-Host "  OK ($size bytes)" -ForegroundColor Green
    } catch {
        Write-Host "  ERRO: $($_.Exception.Message)" -ForegroundColor Red
    }
}
Write-Host "`nConcluído!" -ForegroundColor Cyan
