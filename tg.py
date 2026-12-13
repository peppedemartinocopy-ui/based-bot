#!/usr/bin/env python3
"""Telegram per il Based Bot (versione cloud/Linux).
Uso:  python3 tg.py send FILE     -> manda il testo del file alla tua chat
      python3 tg.py read          -> stampa i tuoi messaggi nuovi come "update_id|testo"
Legge TELEGRAM_TOKEN e TELEGRAM_CHAT_ID dalle variabili d'ambiente. Non stampa mai il token.
L'ultimo messaggio letto sta in cloud-offset.txt (nel repo)."""
import json, os, sys, urllib.request, urllib.parse

TOKEN = os.environ.get("TELEGRAM_TOKEN", "")
CHAT = os.environ.get("TELEGRAM_CHAT_ID", "")
HERE = os.path.dirname(os.path.abspath(__file__))
OFFSET = os.path.join(HERE, "cloud-offset.txt")

def api(method, data=None):
    url = f"https://api.telegram.org/bot{TOKEN}/{method}"
    body = urllib.parse.urlencode(data).encode() if data else None
    with urllib.request.urlopen(urllib.request.Request(url, data=body), timeout=30) as r:
        return json.load(r)

def main():
    if not TOKEN or not CHAT:
        print("manca TELEGRAM_TOKEN o TELEGRAM_CHAT_ID"); sys.exit(2)
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "send":
        text = open(sys.argv[2], encoding="utf-8").read()[:4000]
        print("sent" if api("sendMessage", {"chat_id": CHAT, "text": text}).get("ok") else "failed")
    elif cmd == "read":
        off = int(open(OFFSET).read().strip()) if os.path.exists(OFFSET) else 0
        res = api("getUpdates", {"offset": off, "timeout": 0}).get("result", [])
        top = off - 1
        for u in res:
            top = max(top, u["update_id"])
            m = u.get("message") or {}
            if str(m.get("chat", {}).get("id")) == CHAT and m.get("text"):
                print(f'{u["update_id"]}|{" ".join(m["text"].split())}')
        if top >= off:
            open(OFFSET, "w").write(str(top + 1))
    else:
        print(__doc__); sys.exit(1)

main()
