"""ReconHub V6 loopback-only desktop launcher. Python 3.10+, optional Ollama."""
import json
import mimetypes
import re
import threading
import urllib.request
import webbrowser
from telegram_actor import handle_telegram
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PORT = 8765
HOST = f"127.0.0.1:{PORT}"
STATIC = {"index.html", "style.css", "v6.css", "catalog.js", "v6-data.js", "dork-index.js",
          "app.js", "v6.js", "telegram-search.js", "console.js", "recon-workshop.js", "console.css", "manifest.webmanifest", "icon.svg", "sw.js"}
TASKS = {
    "Explicar CVE": "Explique o registro e as correções sem instruções de exploração.",
    "Relatório": "Estruture observação, evidência, impacto confirmado, limitações e correções.",
    "Planejar auditoria": "Crie um checklist para revisar dependências e evidências autorizadas.",
    "Estudo": "Explique conceitos e indique documentação oficial."
}

class Handler(BaseHTTPRequestHandler):
    def trusted_host(self):
        return self.headers.get("Host") == HOST

    def reply(self, status, body, kind):
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def json_reply(self, status, obj):
        self.reply(status, json.dumps(obj, ensure_ascii=False).encode(), "application/json; charset=utf-8")

    def do_GET(self):
        if not self.trusted_host():
            self.send_error(403)
            return
        path = urlsplit(self.path).path
        name = "index.html" if path == "/" else path.lstrip("/")
        if name not in STATIC:
            self.send_error(404)
            return
        try:
            data = (ROOT / name).read_bytes()
        except OSError:
            self.send_error(404)
            return
        kind = "application/manifest+json" if name.endswith(".webmanifest") else mimetypes.guess_type(name)[0] or "application/octet-stream"
        self.reply(200, data, kind)

    def do_POST(self):
        # Explicit same-origin request only; no CORS or arbitrary proxy destinations.
        if (not self.trusted_host() or self.headers.get("Origin") != "http://" + HOST
                or self.path not in ("/api/assistant", "/api/telegram")):
            self.send_error(403)
            return
        try:
            if self.headers.get_content_type() != "application/json":
                raise ValueError("Formato inválido")
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 64000:
                raise ValueError("Tamanho inválido")
            payload = json.loads(self.rfile.read(size))
            if self.path == "/api/telegram":
                return handle_telegram(self, payload)
            mode, model, question = (payload.get(k, "") for k in ("mode", "model", "question"))
            if mode not in TASKS or not isinstance(model, str) or not re.fullmatch(r"[A-Za-z0-9_.:/-]{1,100}", model):
                raise ValueError("Tarefa ou modelo inválido")
            if not isinstance(question, str) or not 0 < len(question) <= 12000:
                raise ValueError("Pergunta inválida")
        except (TypeError, ValueError, AttributeError, UnicodeError):
            self.json_reply(400, {"error": "Solicitação inválida"})
            return
        data = {"model": model, "stream": False, "options": {"num_predict": 1024},
                "messages": [{"role": "system", "content": "Assistente de auditoria defensiva e pesquisa autorizada. Não invente evidências nem forneça exploração, abuso de credenciais ou intrusão. " + TASKS[mode]},
                             {"role": "user", "content": question}]}
        try:
            req = urllib.request.Request("http://127.0.0.1:11434/api/chat", data=json.dumps(data).encode(),
                                         headers={"Content-Type": "application/json"}, method="POST")
            # Do not follow redirects; never forward request content to a remote endpoint.
            class NoRedirect(urllib.request.HTTPRedirectHandler):
                def redirect_request(self, *args, **kwargs):
                    return None
            opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
            with opener.open(req, timeout=120) as response:
                answer = json.loads(response.read(2_000_000)).get("message", {}).get("content", "")
            self.json_reply(200, {"answer": answer})
        except Exception:
            self.json_reply(502, {"error": "Ollama local indisponível ou modelo não instalado"})

if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        url = "http://" + HOST + "/"
        print("ReconHub V6 local:", url, flush=True)
        print("Para encerrar, pressione Ctrl+C. IA opcional: inicie Ollama separadamente.", flush=True)
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
