param([Parameter(Mandatory=$true)][string]$File)
# Invia il testo di un file al tuo bot Telegram. Legge telegram.env (TOKEN=... e CHAT_ID=...) nella stessa cartella.
$env_path = Join-Path $PSScriptRoot 'telegram.env'
$cfg = @{}
Get-Content $env_path | ForEach-Object { if ($_ -match '^\s*([A-Z_]+)\s*=\s*(.+?)\s*$') { $cfg[$matches[1]] = $matches[2] } }
$text = [System.IO.File]::ReadAllText($File, [System.Text.Encoding]::UTF8)
if ($text.Length -gt 4000) { $text = $text.Substring(0, 4000) }
$body = @{ chat_id = $cfg['CHAT_ID']; text = $text } | ConvertTo-Json
$r = Invoke-RestMethod -Uri ("https://api.telegram.org/bot" + $cfg['TOKEN'] + "/sendMessage") -Method Post -ContentType 'application/json; charset=utf-8' -Body ([System.Text.Encoding]::UTF8.GetBytes($body))
if ($r.ok) { 'sent' } else { 'failed' }
