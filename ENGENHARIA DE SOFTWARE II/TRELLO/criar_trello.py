#!/usr/bin/env python3
"""Cria o board completo no Trello a partir do trello_board.json.

Uso:
  export TRELLO_KEY="sua_api_key"
  export TRELLO_TOKEN="seu_token"
  python criar_trello.py            # cria o board
  python criar_trello.py --dry-run  # só mostra o que seria criado

Chave e token: https://trello.com/power-ups/admin  (crie um Power-Up, gere a API Key e clique em "Token").
Sem dependências externas (só Python 3.8+).
"""
import json, os, sys, time, urllib.parse, urllib.request

DRY = "--dry-run" in sys.argv
KEY, TOKEN = os.environ.get("TRELLO_KEY"), os.environ.get("TRELLO_TOKEN")
if not DRY and not (KEY and TOKEN):
    sys.exit("Defina TRELLO_KEY e TRELLO_TOKEN (veja o topo do arquivo).")

DIR = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(os.path.join(DIR, "trello_board.json"), encoding="utf-8"))
n = 0

def api(path, **params):
    global n
    n += 1
    if DRY:
        return {"id": f"dry{n}", "url": "(dry-run)"}
    params.update(key=KEY, token=TOKEN)
    req = urllib.request.Request(
        f"https://api.trello.com/1{path}", data=urllib.parse.urlencode(params).encode(), method="POST")
    with urllib.request.urlopen(req) as r:
        out = json.load(r)
    time.sleep(0.12)  # limite da API: 100 requisições / 10 s por token
    return out

b = api("/boards/", name=data["board"]["name"], desc=data["board"]["desc"],
        defaultLists="false", defaultLabels="false", prefs_background="blue")
print("Board:", b.get("url"))

labels = {l["name"]: api("/labels", name=l["name"], color=l["color"], idBoard=b["id"])["id"]
          for l in data["labels"]}

for lst in data["lists"]:
    li = api("/lists", name=lst["name"], idBoard=b["id"], pos="bottom")
    print(" Lista:", lst["name"])
    for ref in lst["cards"]:
        c = data["cards"][ref]
        card = api("/cards", idList=li["id"], name=c["title"], desc=c["desc"], pos="bottom",
                   idLabels=",".join(labels[x] for x in c["labels"]))
        if c.get("checklist"):
            ck = api("/checklists", idCard=card["id"], name=c["checklist"]["name"])
            for it in c["checklist"]["items"]:
                api(f"/checklists/{ck['id']}/checkItems", name=it["text"],
                    checked="true" if it["checked"] else "false")
        print("   Card:", c["title"])

print(f"\nPronto! {n} chamadas à API.")
