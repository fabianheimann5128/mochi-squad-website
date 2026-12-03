#!/usr/bin/env python3
"""Stamps the pages with a version of each stylesheet, script and chrome image, so a browser or CDN never pairs a new page with old files.

Run before every push, last:  python3 build_docs.py && python3 build_blog.py && python3 stamp.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).parent
# Scripts and styles, and the images every page shows in its chrome (logo, lockup, icon), so a phone never keeps an old logo.
ASSETS = ["styles.css", "app.js", "home.css", "home.js", "site.css", "mochi.js", "docs.css", "docs.js", "demo/demo.css", "demo/demo.js", "blog.css", "blog.js", "logo.svg", "logo-lockup.svg", "app-icon.png", "favicon.svg"]


def version(name):
    return hashlib.sha256((ROOT / name).read_bytes()).hexdigest()[:10]


pages = (list(ROOT.glob("*.html")) + list((ROOT / "de").glob("*.html")) + list((ROOT / "docs").rglob("*.html"))
         + list((ROOT / "blog").rglob("*.html")) + list((ROOT / "de" / "blog").rglob("*.html"))
         + list((ROOT / "demo").rglob("*.html")) + list((ROOT / "de" / "demo").rglob("*.html")))
for page in pages:
    text = page.read_text()
    for name in ASSETS:
        # "styles.css", "/styles.css" or "../styles.css" (the German home page in de/), with or without an old stamp
        text = re.sub(r'(["\'])((?:\.\./)*/?)' + re.escape(name) + r'(\?v=[0-9a-f]+)?\1',
                      lambda m: f'{m.group(1)}{m.group(2)}{name}?v={version(name)}{m.group(1)}', text)
    page.write_text(text)
    print("stamped", page.relative_to(ROOT))
