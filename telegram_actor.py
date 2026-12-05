"""Optional paid Apify integration for public Telegram community search."""
import json
import math
import os
import urllib.error
import urllib.request
from urllib.parse import urlencode

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def handle_telegram(handler, payload):
    token = os.environ.get("APIFY_TOKEN", "").strip()
    if not token:
        return handler.json_reply(400, {"error": "Configure APIFY_TOKEN no ambiente e reinicie o ReconHub local."})
    try:
        p = payload["input"]
        cap = payload["budget"]
        if type(cap) not in (int, float) or not math.isfinite(cap) or not .05 <= cap <= 5:
            raise ValueError()
        q = p["queries"]
        if not isinstance(q, list) or not 1 <= len(q) <= 10 or not all(isinstance(x,str) and 0 < len(x.strip()) <= 200 for x in q):
            raise ValueError()
        def integer(k, lo, hi):
            n = p[k]
            if type(n) is not int or not lo <= n <= hi:
                raise ValueError()
            return n
        actor_input = {"queries": q, "resultsPerQuery": integer("resultsPerQuery",1,200),
                       "maxItems": integer("maxItems",1,500), "mode":"scrape"}
        for k in ("minSubscribers","maxSubscribers"):
            if k in p:
                actor_input[k] = integer(k,0,1000000000)
        if actor_input.get("minSubscribers",0) > actor_input.get("maxSubscribers",1000000000):
            raise ValueError()
    except (TypeError, KeyError, ValueError, AttributeError):
        return handler.json_reply(400, {"error":"Configuração inválida."})
    params = urlencode({"maxTotalChargeUsd":f"{cap:.2f}", "timeout":240, "restartOnError":"false",
                        "limit":actor_input["maxItems"], "format":"json"})
    url = "https://api.apify.com/v2/actors/datahamster~telegram-channels-search/run-sync-get-dataset-items?" + params
    req = urllib.request.Request(url, data=json.dumps(actor_input).encode("utf-8"),
        headers={"Authorization":"Bearer "+token,"Content-Type":"application/json"},method="POST")
    try:
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}),NoRedirect())
        with opener.open(req,timeout=305) as response:
            raw = response.read(10_000_001)
        if len(raw)>10_000_000:
            raise ValueError()
        items = json.loads(raw)
        if not isinstance(items,list):
            raise ValueError()
        return handler.json_reply(200,{"items":items})
    except urllib.error.HTTPError as exc:
        return handler.json_reply(502,{"error":f"Apify retornou HTTP {exc.code}. Confira o histórico, saldo e permissões na Apify."})
    except Exception:
        return handler.json_reply(502,{"error":"Falha de comunicação ou resposta inválida. Confira o histórico na Apify."})
