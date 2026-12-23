import http.server, os
B = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        p = p.split("?")[0]
        return B + "/" + p[3:] if p.startswith("/b/") else B + "/../site" + p
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(("127.0.0.1", 8123), H).serve_forever()
