#!/usr/bin/env python3
"""Bundle CB.Word source files into one standalone HTML file."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'cb-word'
OUT = ROOT / 'dist' / 'cb-word.html'
html = (SRC / 'index.html').read_text(encoding='utf-8')
css = (SRC / 'styles.css').read_text(encoding='utf-8')
js = (SRC / 'app.js').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '')
js = js.replace("navigator.serviceWorker.register('sw.js')", "Promise.reject(new Error('single-file export'))")
html = html.replace('<script src="app.js"></script>', '<script>\n' + js + '\n</script>')
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html, encoding='utf-8')
print(f'Wrote {OUT} ({OUT.stat().st_size} bytes)')
