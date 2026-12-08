#!/usr/bin/env python3
"""Local preview server for Axolotl Defense.

Serves this folder statically. The game calls the highscore API through the
RELATIVE path /api/scores (index.html, const HS_API), and the API only exists
on Cloudflare Pages - so requests under /api/ are proxied to the live
deployment (https://axolotl-defense.pages.dev). That matches the handover
note: test the highscore API against the live backend instead of running
wrangler locally. Stdlib only.

Usage:  python serve.py [port]     (default: first free port from 8000)
"""
import http.server
import socket
import socketserver
import sys
import urllib.error
import urllib.request

ROOT = __import__("os").path.dirname(__import__("os").path.abspath(__file__))
LIVE = "https://axolotl-defense.pages.dev"


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _is_api(self):
        return self.path.startswith("/api/")

    def _proxy(self):
        url = LIVE + self.path
        length = self.headers.get("Content-Length")
        data = self.rfile.read(int(length)) if length else None
        req = urllib.request.Request(url, data=data, method=self.command)
        for h in ("Content-Type", "Authorization"):
            if self.headers.get(h):
                req.add_header(h, self.headers[h])
        # Cloudflare answers 403 to the default "Python-urllib" UA (measured
        # 08.12: Python-urllib -> 403, curl/Mozilla UA -> 200). Script clients
        # would pass their bot-like UA through, so the proxy ALWAYS sends its
        # own browser-like UA instead of forwarding the client's one.
        req.add_header("User-Agent", "Mozilla/5.0 (axolotl-defense local proxy)")
        try:
            with urllib.request.urlopen(req, timeout=15) as r:
                body, status, ctype = r.read(), r.status, r.headers.get("Content-Type", "application/json")
        except urllib.error.HTTPError as e:
            body, status, ctype = e.read(), e.code, e.headers.get("Content-Type", "application/json")
        except Exception as e:
            body = ('{"error":"proxy","detail":"%s"}' % e).encode("ascii", "replace")
            status, ctype = 502, "application/json"
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self._is_api():
            self._proxy()
        else:
            super().do_GET()

    def _static_only(self):
        # SimpleHTTPRequestHandler has no POST/DELETE/OPTIONS support;
        # anything non-API gets an honest 501.
        self.send_error(501, "Static server: only GET and /api/* are supported")

    def do_POST(self):
        if self._is_api():
            self._proxy()
        else:
            self._static_only()

    def do_DELETE(self):
        if self._is_api():
            self._proxy()
        else:
            self._static_only()

    def do_OPTIONS(self):
        if self._is_api():
            self._proxy()
        else:
            self._static_only()


def free_port(start=8000):
    for p in range(start, start + 100):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(("127.0.0.1", p)) != 0:
                return p
    return start


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else free_port()
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", port), Handler) as httpd:
        print("Serving %s on http://localhost:%d (API proxied to %s)" % (ROOT, port, LIVE))
        httpd.serve_forever()


if __name__ == "__main__":
    main()
