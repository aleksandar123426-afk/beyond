"""Serve only the compiled static export, on the loopback interface."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys
import webbrowser

class LocalServer(ThreadingHTTPServer):
    request_queue_size = 128

class Assets(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      '.webp': 'image/webp', '.glb': 'model/gltf-binary',
                      '.m4a': 'audio/mp4', '.woff2': 'font/woff2'}

if __name__ == '__main__':
    root = Path(__file__).resolve().parent / 'out'
    if not (root / 'index.html').is_file():
        raise SystemExit("Missing out/index.html. Run npm run build first.")
    handler = partial(Assets, directory=str(root))
    try:
        server = LocalServer(("127.0.0.1", 3187), handler)
    except OSError:
        server = LocalServer(("127.0.0.1", 0), handler)
    url = f"http://localhost:{server.server_port}/"
    print(f"BEYOND   {url}\nPress Control+C to stop the server.", flush=True)
    if '--no-open' not in sys.argv:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
