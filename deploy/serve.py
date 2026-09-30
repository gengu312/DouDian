from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


DIST = Path(__file__).resolve().parent.parent / "dist"


class AppHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        self.serve_app()

    def do_HEAD(self):
        self.serve_app(head_only=True)

    def serve_app(self, head_only=False):
        path = Path(unquote(urlsplit(self.path).path))
        if not path.suffix and not Path(self.translate_path(self.path)).exists():
            self.path = "/index.html"
        if head_only:
            super().do_HEAD()
        else:
            super().do_GET()


if __name__ == "__main__":
    if not DIST.is_dir():
        raise SystemExit(f"Missing static files: {DIST}")
    handler = partial(AppHandler, directory=str(DIST))
    ThreadingHTTPServer(("0.0.0.0", 18080), handler).serve_forever()
