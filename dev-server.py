"""Local preview server with lightweight browser auto-refresh for this static site."""

from __future__ import annotations

import hashlib
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("SBP_PREVIEW_PORT", "8000"))
WATCHED = ("index.html", "style.css", "script.js", "products.js", "Assets")


def signature() -> str:
    digest = hashlib.sha256()
    for relative in WATCHED:
        target = ROOT / relative
        paths = target.rglob("*") if target.is_dir() else (target,)
        for path in sorted(paths):
            if path.is_file():
                stat = path.stat()
                digest.update(f"{path.relative_to(ROOT)}:{stat.st_mtime_ns}:{stat.st_size}\n".encode())
    return digest.hexdigest()


RELOAD_SCRIPT = b"""<script>
(() => {
  let current = null;
  const check = async () => {
    try {
      const response = await fetch('/__preview_status', { cache: 'no-store' });
      const next = await response.text();
      if (current !== null && current !== next) location.reload();
      current = next;
    } catch (_) {}
  };
  check();
  setInterval(check, 1000);
})();
</script>"""


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if urlsplit(self.path).path == "/__preview_status":
            data = signature().encode()
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        return super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_head(self):
        path = self.translate_path(self.path)
        if Path(path).resolve() == ROOT / "index.html":
            try:
                content = (ROOT / "index.html").read_bytes()
                content = content.replace(b"</body>", RELOAD_SCRIPT + b"\n</body>")
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Cache-Control", "no-cache")
                self.send_header("Content-Length", str(len(content)))
                self.end_headers()
                from io import BytesIO

                return BytesIO(content)
            except OSError:
                self.send_error(404, "File not found")
                return None
        return super().send_head()


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), PreviewHandler)
    print(f"SBP local preview: http://127.0.0.1:{PORT}", flush=True)
    print("Watching site source files and Assets for changes; Ctrl+C stops the server.", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
