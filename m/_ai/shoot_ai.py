"""Make the AI-offer email picture: python3 m/_ai/shoot_ai.py <out.jpg> '<json>'  (run from repo root).
json keys: biz, color (their brand colour), time, label, msgs [[miss|us|them|tag, text]...], footer, sub."""
import http.server, socketserver, sys, threading, functools, urllib.parse, json
from playwright.sync_api import sync_playwright
out, data = sys.argv[1], json.loads(sys.argv[2])
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory="."))
threading.Thread(target=srv.serve_forever, daemon=True).start(); port = srv.server_address[1]
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 440, "height": 900}, device_scale_factor=2)
    pg.goto(f"http://127.0.0.1:{port}/m/_ai/#" + urllib.parse.quote(json.dumps(data)), wait_until="networkidle"); pg.wait_for_timeout(500)
    pg.locator("#ph").screenshot(path=out, type="jpeg", quality=82); b.close()
srv.shutdown(); print("saved", out)
