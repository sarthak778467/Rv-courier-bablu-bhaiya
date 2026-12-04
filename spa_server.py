#!/usr/bin/env python3
"""SPA static file server with index.html fallback + /rv-stats live stats JSON
PLUS /api/* reverse proxy to the backend on :4220 (same-origin API access,
kills CORS and makes a later HTTPS cutover painless)."""
import os
import sys
import json
import subprocess
import urllib.request
import urllib.error
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = sys.argv[1] if len(sys.argv) > 1 else "/root/svm-courier/svm-courier--main/angular/dist/angular"
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 4202
BACKEND = "http://127.0.0.1:4220/"


def _q(sql):
    """Run a read-only mysql query, return list of rows (lists of strings)."""
    try:
        out = subprocess.run(
            ["mysql", "-N", "-B", "rvtracks", "-e", sql],
            capture_output=True, text=True, timeout=8,
        ).stdout.strip()
        if not out:
            return []
        return [line.split("\t") for line in out.split("\n")]
    except Exception:
        return []


class SPAHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript",
        ".mjs": "text/javascript",
        ".json": "application/json",
        ".webmanifest": "application/manifest+json",
        ".ttf": "font/ttf",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
    }

    # ---------- reverse proxy: /api/<path> -> BACKEND/<path> ----------
    def _proxy(self):
        backend_path = self.path[len("/api"):] or "/"
        body = None
        length = int(self.headers.get("Content-Length") or 0)
        if length:
            body = self.rfile.read(length)
        req = urllib.request.Request(BACKEND + backend_path.lstrip("/"), data=body, method=self.command)
        for h in ("Content-Type", "Authorization", "Accept", "Cookie"):
            if self.headers.get(h):
                req.add_header(h, self.headers[h])
        try:
            with urllib.request.urlopen(req, timeout=120) as resp:
                data = resp.read()
                self._relay(resp.status, dict(resp.headers), data)
        except urllib.error.HTTPError as e:
            data = e.read()
            self._relay(e.code, dict(e.headers or {}), data)
        except Exception as e:
            msg = json.dumps({"status": 0, "message": "API proxy error: %s" % e}).encode()
            self._relay(502, {"Content-Type": "application/json"}, msg)

    def _relay(self, status, headers, data):
        self.send_response(status)
        ctypes = {"Content-Type", "Content-Length", "Cache-Control", "Pragma"}
        for k, v in headers.items():
            if k in ctypes and v:
                self.send_header(k, v)
        if not any(k.lower() == "content-type" for k in headers or []):
            self.send_header("Content-Type", "application/json")
        if "Content-Length" not in headers:
            self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def _serve_stats(self):
        # rv-stats patch: live dashboard data, same-origin so the SPA can fetch it without CORS
        bookings = _q("SELECT COUNT(*) FROM shipment2")
        deliveries = _q("SELECT COUNT(*) FROM delivery")
        vendors = _q("SELECT COUNT(*) FROM vander")
        manifests = _q("SELECT COUNT(*) FROM manifest_to_forward")
        mbranch = _q("SELECT COUNT(*) FROM manifest_to_branch")
        status = _q("SELECT IFNULL(NULLIF(status,''),'Unknown') s, COUNT(*) FROM delivery GROUP BY s")
        trend = _q(
            "SELECT DATE(booking_date), COUNT(*) FROM shipment2 "
            "WHERE booking_date >= (CURDATE() - INTERVAL 6 DAY) GROUP BY DATE(booking_date)"
        )
        trend_map = {r[0]: int(r[1] or 0) for r in trend if len(r) == 2}
        days = []
        out2 = _q("SELECT DATE_SUB(CURDATE(), INTERVAL n DAY), DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL n DAY), '%a') "
                  "FROM (SELECT 0 n UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6) t")
        for r in out2:
            if len(r) == 2:
                days.append({"date": r[0], "label": r[1], "count": trend_map.get(r[0], 0)})
        days.sort(key=lambda d: d["date"])
        payload = {
            "bookings": int(bookings[0][0]) if bookings else 0,
            "deliveries": int(deliveries[0][0]) if deliveries else 0,
            "vendors": int(vendors[0][0]) if vendors else 0,
            "manifests": (int(manifests[0][0]) if manifests else 0) + (int(mbranch[0][0]) if mbranch else 0),
            "statusCounts": {r[0]: int(r[1] or 0) for r in status if len(r) == 2},
            "trend": days,
        }
        body = json.dumps(payload).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _is_api(self):
        return self.path.split("?")[0].startswith("/api/") or self.path == "/api"

    def do_GET(self):
        if self.path.split("?")[0] == "/rv-stats":
            return self._serve_stats()
        if self._is_api():
            return self._proxy()
        return super().do_GET()

    def do_POST(self):
        if self._is_api():
            return self._proxy()
        self.send_error(405, "POST not allowed on static files")

    def do_PUT(self):
        if self._is_api():
            return self._proxy()
        self.send_error(405, "PUT not allowed on static files")

    def do_DELETE(self):
        if self._is_api():
            return self._proxy()
        self.send_error(405, "DELETE not allowed on static files")

    def send_head(self):
        path = self.translate_path(self.path)
        # any URL that is not a real file falls back to index.html (Angular router)
        if not os.path.exists(path):
            self.path = "/index.html"
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass  # keep logs quiet


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", PORT), SPAHandler).serve_forever()
