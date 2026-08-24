#!/usr/bin/env python3
"""Anteprima locale senza cache.

`python3 -m http.server` non manda nessuna intestazione di cache, e Chrome allora
decide da solo: tiene site.css e site.js per un pezzo e continua a servire la
copia vecchia. Si salva, si ricarica, e non cambia niente — con la sicurezza di
aver sbagliato il codice invece che la cache.

Qui ogni risposta dice no-store, quindi si salva e si ricarica e basta.
In rete non c'entra nulla: Netlify serve il sito con le sue intestazioni.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORTA = 4173


class SenzaCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    print(f'Anteprima su http://localhost:{PORTA}/  (ctrl-c per fermare)')
    ThreadingHTTPServer(('127.0.0.1', PORTA), SenzaCache).serve_forever()
