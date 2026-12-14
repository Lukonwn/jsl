$html = Get-Content ref_page_clean.html -Raw
$bs = $html.IndexOf('<body')
$be = $html.LastIndexOf('</body>')
if ($bs -ge 0 -and $be -gt $bs) {
    $body = $html.Substring($bs, $be - $bs + 7)
    $body | Out-File -Encoding utf8 body_content.txt
    Write-Host "Body extraído com sucesso. Tamanho: " $body.Length
} else {
    Write-Host "Body não encontrado"
}
