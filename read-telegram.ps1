# Legge i messaggi nuovi che hai scritto al tuo bot Telegram. Stampa una riga per messaggio: "update_id|testo".
# Accetta solo la chat in CHAT_ID (telegram.env). Ricorda l'ultimo messaggio letto in telegram-offset.txt.
$env_path = Join-Path $PSScriptRoot 'telegram.env'
$off_path = Join-Path $PSScriptRoot 'telegram-offset.txt'
$cfg = @{}
Get-Content $env_path | ForEach-Object { if ($_ -match '^\s*([A-Z_]+)\s*=\s*(.+?)\s*$') { $cfg[$matches[1]] = $matches[2] } }
$offset = 0
if (Test-Path $off_path) { $offset = [int64](Get-Content $off_path -TotalCount 1) }
$r = Invoke-RestMethod -Uri ("https://api.telegram.org/bot" + $cfg['TOKEN'] + "/getUpdates?offset=" + $offset + "&timeout=0")
$max = $offset - 1
foreach ($u in $r.result) {
  if ($u.update_id -gt $max) { $max = $u.update_id }
  if ($u.message -and "$($u.message.chat.id)" -eq $cfg['CHAT_ID'] -and $u.message.text) {
    ("{0}|{1}" -f $u.update_id, ($u.message.text -replace "[\r\n]+", ' '))
  }
}
if ($max -ge $offset) { Set-Content $off_path ($max + 1) -Encoding ASCII }
