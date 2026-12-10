#!/usr/bin/env python3
"""Builds the blog at /blog/ (English) and /de/blog/ (German) from the Markdown sources in blog-src/,
and the site-wide files that list every page: sitemap.xml, robots.txt and llms.txt.

    python3 build_docs.py && python3 build_blog.py && python3 stamp.py

Needs Python 3.9 or newer (the python3 that comes with macOS is enough), standard library only.
It renders Markdown with the renderer of build_docs.py, so the same subset applies (plus #### headings,
and bare https:// links, which become links).

Sources: blog-src/en/<slug>.md and blog-src/de/<slug>.md, one file per article and language. Each starts with
front matter (title, description, slug, lang, translation, date, updated, keywords), then "# H1", then the
answer-first lead ("**In short:** …" / "**Kurzantwort:** …"), then the article. blog-src/posts.json pairs the
two languages of an article and names the docs pages it belongs to (they show it under "From the blog",
the article links to the first three). The first article in posts.json is listed first among equal dates.

Each article gets a share image, blog/og/<slug>.png (1200×630). blog-src/og/<slug>.svg is its source; the
PNG is rendered again only when that SVG changes, with tools/render_svg.swift (needs the Xcode command line tools).
"""
import datetime
import hashlib
import html
import json
import math
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import build_docs as D

ROOT = D.ROOT
SRC = ROOT / "blog-src"
SITE, DMG, REPO = D.SITE, D.DMG, D.REPO
APP_VERSION = "0.7.0"  # the signed download behind DMG
AUTHOR = {"name": "Fabian Heimann", "github": "https://github.com/fabianheimann5128", "slug": "fabian-heimann"}
PERSON_ID = f"{SITE}/blog/authors/{AUTHOR['slug']}/#person"

T = {
    "en": {
        "home": "/", "blog": "/blog/", "docs": "/docs/", "author": f"/blog/authors/{AUTHOR['slug']}/", "feed": "/blog/feed.xml",
        "locale": "en_US", "words_per_min": 230, "home_name": "Home", "docs_name": "Docs",
        "months": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        "date": "{d} {m} {y}", "by": "By", "published": "Published", "checked": "Last checked", "minutes": "{n} min read",
        "lead_label": r"\*\*In short:\*\*", "sources": ("sources",),
        "toc": "In this article", "crumbs": "Breadcrumb",
        "cta_inline": "Mochi Squad is free and open source.", "cta_inline_link": "Download for Mac",
        "cta_title": "Try Mochi Squad",
        "cta_text": "Free and open source under Apache-2.0, for macOS 14 or later. Mochi works on your own Claude or ChatGPT plan.",
        "cta_dmg": "Download DMG", "cta_first": "Your first task",
        "about": "About the author", "role": "builds Mochi Squad",
        "bio": "Fabian Heimann builds Mochi Squad, a free, open-source Mac app whose assistant, Mochi, gets work done with Claude Code and Codex. The code is public on GitHub.",
        "author_page": "Author page", "related": "More articles", "in_docs": "In the docs",
        "index_title": "Blog", "blog_name": "Mochi Squad Blog",
        "index_desc": "Articles on working with AI agents on the Mac: comparisons, jobs for a small business and data protection, from the maker of Mochi Squad.",
        "articles": "Articles", "repo": "Mochi Squad on GitHub",
        "read": "Read", "hero_h1": ("Working with AI agents,", "explained."),
        "author_desc": "Fabian Heimann builds Mochi Squad, a free, open-source Mac app for AI agents with Claude Code and Codex.",
        "author_text": "Fabian Heimann builds Mochi Squad, a free, open-source Mac app whose assistant, Mochi, gets work done with the official Claude Code and Codex on your own plan. The source code is public under the Apache-2.0 licence.",
        "foot": "Blog", "switch": ("DE", "Deutsch"), "legal": "Legal notice", "privacy": "Privacy",
        "legal_url": "/impressum.html", "privacy_url": "/datenschutz.html",
        "og_alt": "The title of the article on black, with the Mochi symbol and mochi-squad.com",
        "site_og_alt": D.LANGS["en"]["og_alt"],
    },
    "de": {
        "home": "/de/", "blog": "/de/blog/", "docs": "/docs/de/", "author": f"/de/blog/autoren/{AUTHOR['slug']}/", "feed": "/de/blog/feed.xml",
        "locale": "de_DE", "words_per_min": 200, "home_name": "Start", "docs_name": "Doku",
        "months": ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
        "date": "{d}. {m} {y}", "by": "Von", "published": "Veröffentlicht", "checked": "Zuletzt geprüft", "minutes": "{n} Min. Lesezeit",
        "lead_label": r"\*\*Kurzantwort:\*\*", "sources": ("quellen",),
        "toc": "In diesem Artikel", "crumbs": "Navigationspfad",
        "cta_inline": "Mochi Squad ist kostenlos und Open Source.", "cta_inline_link": "Für Mac herunterladen",
        "cta_title": "Mochi Squad ausprobieren",
        "cta_text": "Kostenlos und Open Source unter Apache-2.0, für macOS 14 oder neuer. Mochi arbeitet mit deinem eigenen Claude- oder ChatGPT-Abo.",
        "cta_dmg": "DMG herunterladen", "cta_first": "Deine erste Aufgabe",
        "about": "Über den Autor", "role": "entwickelt Mochi Squad",
        "bio": "Fabian Heimann entwickelt Mochi Squad, eine kostenlose Open-Source-App für den Mac, deren Assistent Mochi die Arbeit mit Claude Code und Codex erledigt. Der Code ist öffentlich auf GitHub.",
        "author_page": "Autorenseite", "related": "Weitere Artikel", "in_docs": "In der Doku",
        "index_title": "Blog", "blog_name": "Mochi Squad Blog",
        "index_desc": "Artikel über die Arbeit mit KI-Agenten auf dem Mac: Vergleiche, Aufgaben im kleinen Unternehmen und Datenschutz, vom Entwickler von Mochi Squad.",
        "articles": "Artikel", "repo": "Mochi Squad auf GitHub",
        "read": "Weiterlesen", "hero_h1": ("Arbeiten mit KI-Agenten,", "erklärt."),
        "author_desc": "Fabian Heimann entwickelt Mochi Squad, eine kostenlose Open-Source-App für KI-Agenten mit Claude Code und Codex auf dem Mac.",
        "author_text": "Fabian Heimann entwickelt Mochi Squad, eine kostenlose Open-Source-App für den Mac, deren Assistent Mochi die Arbeit mit dem offiziellen Claude Code und Codex über dein eigenes Abo erledigt. Der Quellcode ist öffentlich, unter der Lizenz Apache-2.0.",
        "foot": "Blog", "switch": ("EN", "English"), "legal": "Impressum", "privacy": "Datenschutz",
        "legal_url": "/de/impressum.html", "privacy_url": "/de/datenschutz.html",
        "og_alt": "Der Titel des Artikels auf Schwarz, mit dem Mochi-Symbol und mochi-squad.com",
        "site_og_alt": D.LANGS["de"]["og_alt"],
    },
}
OTHER = {"en": "de", "de": "en"}

# Each article has its own Mochi (front matter "mascot: hex,top,eyes,extra", the looks of /mochi.js); blog.js draws them.
DEFAULT_MASCOT = ["FFFFFF", "none", "oval", "none"]
AUTHOR_MASCOT = "FFFFFF,none,shiny,glasses"


def mascot_look(value):
    parts = [v.strip() for v in value.split(",")] if value.strip() else []
    parts = (parts + DEFAULT_MASCOT[len(parts):])[:4]
    assert re.fullmatch(r"[0-9A-Fa-f]{6}", parts[0]), f"mascot: {value} needs a hex colour first"
    parts[0] = parts[0].upper()
    return {"hex": parts[0], "data": ",".join(parts)}


def mochi_slot(cls, data, fallback=""):
    """A placeholder that blog.js fills with a Mochi (decorative)."""
    return f'<i class="{cls}" data-mochi="{data}" aria-hidden="true">{fallback}</i>'


def fmt_date(iso, lang):
    y, m, d = (int(x) for x in iso.split("-"))
    return T[lang]["date"].format(d=d, m=T[lang]["months"][m - 1], y=y)


def esc(s):
    return html.escape(s, quote=True)


def ld(data):
    """A JSON-LD script block. "</" never appears inside it."""
    return '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>"


# ---------- sources ----------

def autolink(text):
    """Bare https:// addresses (as in the source lists) become Markdown links; code blocks stay as they are."""
    out, code = [], False
    for line in text.split("\n"):
        if line.startswith("```"):
            code = not code
        elif not code:
            line = re.sub(r"(?<![(\[<])\bhttps?://[^\s<>()\[\]]*[^\s<>()\[\].,;:]", lambda m: f"[{m.group(0)}]({m.group(0)})", line)
        out.append(line)
    return "\n".join(out)


def word_count(text):
    text = re.sub(r"https?://\S+", "", text)
    text = re.sub(r"\]\([^)]*\)", "]", text)
    return len([w for w in re.split(r"\s+", text) if re.search(r"\w", w)])


def read_post(lang, slug):
    meta, text = D.front_matter((SRC / lang / f"{slug}.md").read_text())
    for key in ("title", "description", "slug", "lang", "translation", "date", "updated"):
        assert meta.get(key), f"blog-src/{lang}/{slug}.md: front matter needs {key}"
    assert meta["slug"] == slug and meta["lang"] == lang, f"blog-src/{lang}/{slug}.md: slug or lang does not match the file"
    words = word_count(text)
    lines = text.strip("\n").split("\n")
    h1 = lines[0]
    assert h1.startswith("# "), f"{lang}/{slug}.md: the body starts with the # H1"
    body = "\n".join(lines[1:]).strip("\n")
    m = re.match(r"^(" + T[lang]["lead_label"] + r".*?)(?:\n\s*\n|$)", body, re.S)
    assert m, f"{lang}/{slug}.md: the H1 is followed by the answer-first lead ({T[lang]['lead_label']})"
    lead_md = " ".join(m.group(1).split("\n"))
    body = body[m.end():]
    D.LANG = lang
    body_html, heads = D.render(autolink(body))
    teaser = re.sub(r"^" + T[lang]["lead_label"] + r"\s*", "", lead_md)
    minutes = max(1, math.ceil(words / T[lang]["words_per_min"]))
    return {"meta": meta, "lang": lang, "slug": slug, "h1": h1[2:].strip(), "lead": D.inline(lead_md), "teaser": teaser,
            "mascot": mascot_look(meta.get("mascot", "")),
            "html": body_html, "heads": heads, "words": words, "minutes": minutes,
            "url": f"{T[lang]['blog']}{slug}/", "og": f"/blog/og/{slug}.png"}


def load_posts():
    pairs = json.loads((SRC / "posts.json").read_text())
    posts = {"en": [], "de": []}
    for pair in pairs:
        for lang in ("en", "de"):
            post = read_post(lang, pair[lang])
            post["id"], post["docs"] = pair["id"], pair.get("docs", [])
            assert post["meta"]["translation"] == pair[OTHER[lang]], f"{lang}/{pair[lang]}.md: translation should be {pair[OTHER[lang]]}"
            for doc in post["docs"]:
                assert (D.SRC / f"{doc}.md").exists(), f"posts.json: no docs page {doc}"
            posts[lang].append(post)
    for lang in ("en", "de"):
        listed = {p["slug"] for p in posts[lang]}
        for src in (SRC / lang).glob("*.md"):
            assert src.stem in listed, f"blog-src/{lang}/{src.name} is not listed in posts.json"
        # newest first; among equal dates the order of posts.json
        posts[lang].sort(key=lambda p: p["meta"]["date"], reverse=True)
    return posts


def check_links(posts):
    """Every internal link in an article must reach a page this site builds."""
    known = {p["url"] for lang in posts for p in posts[lang]}
    for lang in ("en", "de"):
        for p in posts[lang]:
            for href in re.findall(r'href="(/[^"#]*)', p["html"] + p["lead"]):
                if href.startswith(("/blog/", "/de/blog/")):
                    assert href in known, f"{lang}/{p['slug']}.md: no blog article at {href}"
                elif href.startswith("/docs/"):
                    assert (ROOT / href.lstrip("/") / "index.html").exists(), f"{lang}/{p['slug']}.md: no docs page at {href} (run build_docs.py first)"


# ---------- page parts ----------

def doc_title(slug, lang):
    src = (D.LANGS[lang]["src"] / f"{slug}.md")
    return D.front_matter(src.read_text())[0]["title"]


def head(lang, title, desc, path, alt_path, og_image, og_alt, og_type="website", extra="", schema=None):
    t = T[lang]
    canonical = SITE + path
    alternates = ""
    if alt_path:
        en, de = (path, alt_path) if lang == "en" else (alt_path, path)
        alternates = (f'\n<link rel="alternate" hreflang="en" href="{SITE}{en}">'
                      f'\n<link rel="alternate" hreflang="de" href="{SITE}{de}">'
                      f'\n<link rel="alternate" hreflang="x-default" href="{SITE}{en}">')
    locale_alt = f'\n<meta property="og:locale:alternate" content="{T[OTHER[lang]]["locale"]}">' if alt_path else ""
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#f3efe7">
<link rel="canonical" href="{canonical}">{alternates}
<link rel="alternate" type="application/atom+xml" title="{t['blog_name']}" href="{t['feed']}">
<meta property="og:type" content="{og_type}">
<meta property="og:site_name" content="Mochi Squad">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE}{og_image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc(og_alt)}">
<meta property="og:locale" content="{t['locale']}">{locale_alt}{extra}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{SITE}{og_image}">
<meta name="twitter:image:alt" content="{esc(og_alt)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/docs.css">
<script src="/docs.js" defer></script>
<link rel="stylesheet" href="/blog.css">
<script src="/mochi.js" defer></script>
<script src="/blog.js" defer></script>
{ld(schema) if schema else ""}
</head>"""


def chrome_top(lang, alt_path):
    """The docs top bar, with Blog marked as the current section, and the docs search."""
    t, d = T[lang], D.LANGS[lang]
    switch = ""
    if alt_path:
        other = OTHER[lang]
        code, name = t["switch"]
        switch = f'\n  <a class="dnav-lang" href="{alt_path}" hreflang="{other}" lang="{other}" title="{name}" aria-label="{name}">{code}</a>'
    return f"""
<body class="docs-page blog-page">
<a class="skip" href="#content">{d["skip"]}</a>
<header class="dnav">
  <a class="brand" href="{t['home']}"><img class="lockup" src="/logo-lockup.svg" alt="Mochi Squad"></a>
  <a class="dnav-docs dnav-demo" href="{d['demo']}">Demo</a>
  <a class="dnav-docs dnav-blog" href="{t['blog']}" aria-current="page">Blog</a>
  <a class="dnav-docs" href="{t['docs']}">{d["docs"]}</a>
  <button class="dsearch-open" type="button" aria-label="{d["search_open"]}">{D.ICON_SEARCH}<span>{d["search"]}</span><kbd>/</kbd></button>{switch}
</header>
<div class="dsearch" role="dialog" aria-modal="true" aria-label="{d["search_open"]}" hidden>
  <div class="dsearch-box">
    <label class="dsearch-field">{D.ICON_SEARCH}<input type="search" placeholder="{d["placeholder"]}" autocomplete="off" spellcheck="false" aria-label="{d["placeholder"]}"><kbd>esc</kbd></label>
    <ul class="dsearch-results" role="listbox"></ul>
    <p class="dsearch-empty" hidden>{d["empty"]}</p>
  </div>
</div>
<div class="dwrap bwrap">
  <main class="dmain" id="content">"""


def chrome_bottom(lang):
    t, d = T[lang], D.LANGS[lang]
    return f"""
    <footer class="foot dfoot">
      <span><img src="/logo.svg" alt=""> mochi squad · {t['foot']}</span>
      <span><a href="{t['home']}">{d["home_link"]}</a><a href="{d['demo']}">Demo</a><a href="{t['blog']}">Blog</a><a href="{t['docs']}">{d["docs"]}</a><a href="{t['feed']}">RSS</a><a href="{REPO}">GitHub</a><a href="{t['legal_url']}">{t['legal']}</a><a href="{t['privacy_url']}">{t['privacy']}</a></span>
    </footer>
  </main>
</div>
</body>
</html>
"""


def crumbs(lang, items):
    """Visible breadcrumb; items: [(name, path or None)]."""
    lis = "".join(f'<li><a href="{p}">{esc(n)}</a></li>' if p else f'<li aria-current="page">{esc(n)}</li>' for n, p in items)
    return f'<nav class="crumbs" aria-label="{T[lang]["crumbs"]}"><ol>{lis}</ol></nav>'


def crumb_ld(items):
    els = []
    for i, (name, path) in enumerate(items, 1):
        el = {"@type": "ListItem", "position": i, "name": name}
        if path:
            el["item"] = SITE + path
        els.append(el)
    return {"@type": "BreadcrumbList", "itemListElement": els}


def author_ld(lang):
    return {"@type": "Person", "@id": PERSON_ID, "name": AUTHOR["name"], "url": SITE + T[lang]["author"],
            "sameAs": [AUTHOR["github"]]}


ORG_REF = {"@type": "Organization", "@id": f"{SITE}/#org", "name": "Mochi Squad", "url": f"{SITE}/"}


def post_card(p, index=False):
    """A glass card in the article's colour, with its Mochi. On the index the title is a heading and the lead the teaser."""
    t = T[p["lang"]]
    title = esc(p["meta"]["title"])
    if index:
        teaser = re.sub(r"</?a\b[^>]*>", "", D.inline(p["teaser"]))
        text = f'<h2>{title}</h2><p class="pcard-text">{teaser}</p>'
        meta = f'<time datetime="{p["meta"]["date"]}">{fmt_date(p["meta"]["date"], p["lang"])}</time> · {t["minutes"].format(n=p["minutes"])}'
    else:
        text = f'<b>{title}</b><span class="pcard-text">{esc(p["meta"]["description"])}</span>'
        meta = t["minutes"].format(n=p["minutes"])
    return (f'<li class="pcard" style="--m:#{p["mascot"]["hex"]}"><a href="{p["url"]}">'
            f'{mochi_slot("pcard-m", p["mascot"]["data"])}{text}'
            f'<small class="pcard-meta"><span>{meta}</span><em>{t["read"]} <i aria-hidden="true">→</i></em></small></a></li>')


def faq_accordion(body):
    """The FAQ section (an H2 followed by H3 questions) becomes a list of details/summary accordions."""
    m = re.search(r'<h2 id="(faq|häufige-fragen|haeufige-fragen)">.*?</h2>', body)
    if not m:
        return body
    end = body.find("<h2 ", m.end())
    end = len(body) if end < 0 else end
    section = body[m.end():end]
    parts = re.split(r"(?=<h3 )", section)
    if len(parts) < 2 or parts[0].strip():
        return body
    items = []
    for part in parts[1:]:
        q = re.match(r'<h3 id="([^"]+)">(.*?)</h3>', part, re.S)
        if not q:
            return body
        title = re.sub(r'<a class="hash"[^>]*>#</a>', "", q.group(2))
        items.append(f'<details class="faq-item" id="{q.group(1)}"><summary><h3>{title}</h3><i class="faq-x" aria-hidden="true"></i></summary>'
                     f'<div class="faq-a">{part[q.end():].strip()}</div></details>')
    return body[:m.end()] + '\n<div class="post-faq">' + "\n".join(items) + "</div>\n" + body[end:]


def mark_wide_tables(body):
    """Tables with many columns or long cells may use a wider measure than the reading column (blog.css)."""
    def one(m):
        table = m.group(0)
        cols = len(re.findall(r"<th\b", table.split("</tr>", 1)[0]))
        text = len(re.sub(r"<[^>]+>", "", table))
        return table.replace('<div class="table">', '<div class="table table-wide">', 1) if cols >= 4 or text > 700 else table
    return re.sub(r'<div class="table">.*?</table></div>', one, body, flags=re.S)


def toc(lang, heads):
    h2 = [h for h in heads if h[0] == 2]
    if len(h2) < 5:
        return ""
    items = "".join(f'<li><a href="#{a}">{title}</a></li>' for _, title, a in h2)
    return f'<nav class="toc-inline" aria-label="{T[lang]["toc"]}"><p>{T[lang]["toc"]}</p><ol>{items}</ol></nav>'


def split_sources(lang, body):
    """The source list goes last on the page, after the author and the related articles."""
    for anchor in T[lang]["sources"]:
        m = re.search(r'<h2 id="' + anchor + r'">', body)
        if m:
            return body[:m.start()], body[m.start():]
    return body, ""


def with_inline_cta(lang, body):
    """Puts the plain download line before the section that starts after about a third of the article."""
    t = T[lang]
    cta = (f'<aside class="cta-inline"><span class="cta-squad" data-squad="3" aria-hidden="true"></span><p>{t["cta_inline"]}</p>'
           f'<a class="btn btn-light btn-sm" href="{DMG}">{D.ICON_DL}<span>{t["cta_inline_link"]}</span></a></aside>')
    text_len = lambda s: len(re.sub(r"<[^>]+>", "", s))
    total = text_len(body)
    for m in re.finditer(r"<h2 ", body):
        if m.start() > 0 and text_len(body[:m.start()]) >= total / 3:
            return body[:m.start()] + cta + "\n" + body[m.start():]
    return body + cta


def article_page(p, posts):
    lang, t, meta = p["lang"], T[p["lang"]], p["meta"]
    other = next(o for o in posts[OTHER[lang]] if o["slug"] == meta["translation"])
    title = f"{meta['title']} | Mochi Squad"
    published = meta["date"]
    modified = meta["updated"]
    extra = (f'\n<meta property="article:published_time" content="{published}">'
             f'\n<meta property="article:modified_time" content="{modified}">'
             f'\n<meta property="article:author" content="{SITE}{t["author"]}">')
    items = [(t["home_name"], t["home"]), ("Blog", t["blog"]), (meta["title"], None)]
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "BlogPosting", "@id": f"{SITE}{p['url']}#article", "headline": meta["title"], "description": meta["description"],
         "inLanguage": lang, "datePublished": published, "dateModified": modified, "image": [SITE + p["og"]],
         "author": author_ld(lang), "publisher": ORG_REF, "mainEntityOfPage": SITE + p["url"],
         "isPartOf": {"@type": "Blog", "@id": f"{SITE}{t['blog']}#blog", "name": t["blog_name"], "url": SITE + t["blog"]},
         "about": {"@id": f"{SITE}/#app"}, "wordCount": p["words"],
         "keywords": [k.strip() for k in meta.get("keywords", "").split(",") if k.strip()]},
        crumb_ld(items)]}
    body, sources = split_sources(lang, p["html"])
    body = faq_accordion(mark_wide_tables(with_inline_cta(lang, body)))
    # Two more articles: the next two in the list, wrapping round, so every article is linked from two others.
    here = next(i for i, o in enumerate(posts[lang]) if o["id"] == p["id"])
    others = (posts[lang][here + 1:] + posts[lang][:here])[:2]
    related = "".join(post_card(o) for o in others)
    docs = "".join(f'<li><a href="{D.LANGS[lang]["base"]}{s}/">{esc(doc_title(s, lang))}</a></li>' for s in p["docs"][:3])
    meta_line = (f'<p class="post-meta">{mochi_slot("meta-m", AUTHOR_MASCOT)}{t["by"]} <a href="{t["author"]}" rel="author">{AUTHOR["name"]}</a>'
                 f' · {t["published"]} <time datetime="{published}">{fmt_date(published, lang)}</time>'
                 f' · {t["checked"]} <time datetime="{modified}">{fmt_date(modified, lang)}</time>'
                 f' · {t["minutes"].format(n=p["minutes"])}</p>')
    page = head(lang, title, meta["description"], p["url"], other["url"], p["og"], t["og_alt"], "article", extra, schema)
    page += chrome_top(lang, other["url"])
    page += f"""
    <article class="doc post" style="--m:#{p['mascot']['hex']}" data-mascot="{p['mascot']['data']}">
      {crumbs(lang, items)}
      <h1>{esc(p['h1'])}</h1>
      {meta_line}
      <div class="lead-box">{mochi_slot("lead-m", p['mascot']['data'])}<p class="lead">{p['lead']}</p></div>
      {toc(lang, p['heads'])}
      {body}
      <section class="cta-end" aria-labelledby="cta-end-title">
        <div class="cta-squad" data-squad="5" aria-hidden="true"></div>
        <h2 id="cta-end-title">{t['cta_title']}</h2>
        <p>{t['cta_text']}</p>
        <p class="cta-row"><a class="btn btn-light btn-sm" href="{DMG}">{D.ICON_DL}<span>{t['cta_dmg']}</span></a><a class="btn btn-ghost btn-sm" href="{D.LANGS[lang]['base']}first-agent/">{t['cta_first']}</a><a class="btn btn-ghost btn-sm" href="{REPO}">GitHub</a></p>
      </section>
      <section class="author-box" aria-labelledby="about-author">
        {mochi_slot("author-m", AUTHOR_MASCOT, '<img src="/brand/logo-mochi.svg" alt="" width="56" height="43">')}
        <div>
          <p class="kicker" id="about-author">{t['about']}</p>
          <p class="author-name"><a href="{t['author']}" rel="author">{AUTHOR['name']}</a>, {t['role']}</p>
          <p>{t['bio']}</p>
          <p class="author-links"><a href="{AUTHOR['github']}" rel="me noopener">GitHub</a><a href="{t['author']}">{t['author_page']}</a></p>
        </div>
      </section>
      <section class="post-related" aria-labelledby="related-title">
        <h2 id="related-title">{t['related']}</h2>
        <ul class="post-cards pgrid">{related}</ul>
        <p class="kicker docs-kicker">{t['in_docs']}</p>
        <ul class="post-docs">{docs}</ul>
      </section>
      <section class="sources">
      {sources}
      </section>
    </article>"""
    page += chrome_bottom(lang)
    return page


def nowrap_hyphens(text):
    """Keeps a hyphenated word such as "KI-Agenten" on one line in a display headline."""
    return re.sub(r"(\S+-\S+)", r'<span class="nw">\1</span>', esc(text))


def index_page(lang, posts):
    t = T[lang]
    items = [(t["home_name"], t["home"]), ("Blog", None)]
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "Blog", "@id": f"{SITE}{t['blog']}#blog", "name": t["blog_name"], "description": t["index_desc"],
         "url": SITE + t["blog"], "inLanguage": lang, "publisher": ORG_REF,
         "blogPost": [{"@type": "BlogPosting", "@id": f"{SITE}{p['url']}#article", "headline": p["meta"]["title"],
                       "url": SITE + p["url"], "datePublished": p["meta"]["date"], "dateModified": p["meta"]["updated"],
                       "author": {"@id": PERSON_ID}} for p in posts[lang]]},
        crumb_ld(items)]}
    lis = "".join(post_card(p, index=True) for p in posts[lang])
    page = head(lang, f"Blog | Mochi Squad", t["index_desc"], t["blog"], T[OTHER[lang]]["blog"], "/og-image.png", t["site_og_alt"], schema=schema)
    page += chrome_top(lang, T[OTHER[lang]]["blog"])
    page += f"""
    <article class="doc blog-index">
      {crumbs(lang, items)}
      <header class="blog-hero">
        <p class="kicker">{t['index_title']}</p>
        <h1 class="big"><span>{nowrap_hyphens(t['hero_h1'][0])}</span> <span class="soft">{nowrap_hyphens(t['hero_h1'][1])}</span></h1>
        <p class="lead">{t['index_desc']}</p>
        <div class="hero-peek" data-mochi="FFFFFF,none,shiny,none" aria-hidden="true"></div>
      </header>
      <ul class="post-grid pgrid">{lis}</ul>
    </article>"""
    return page + chrome_bottom(lang)


def author_page(lang, posts):
    t = T[lang]
    items = [(t["home_name"], t["home"]), ("Blog", t["blog"]), (AUTHOR["name"], None)]
    person = dict(author_ld(lang), description=t["author_desc"], jobTitle=t["role"], worksFor={"@id": f"{SITE}/#org"})
    schema = {"@context": "https://schema.org", "@graph": [
        {"@type": "ProfilePage", "@id": f"{SITE}{t['author']}#page", "url": SITE + t["author"], "inLanguage": lang,
         "name": AUTHOR["name"], "mainEntity": person},
        crumb_ld(items)]}
    lis = "".join(post_card(p) for p in posts[lang])
    page = head(lang, f"{AUTHOR['name']} | Mochi Squad", t["author_desc"], t["author"], T[OTHER[lang]]["author"],
                "/og-image.png", t["site_og_alt"], "profile", schema=schema)
    page += chrome_top(lang, T[OTHER[lang]]["author"])
    page += f"""
    <article class="doc author-page">
      {crumbs(lang, items)}
      {mochi_slot("author-avatar", AUTHOR_MASCOT, '<img src="/brand/logo-mochi.svg" alt="" width="72" height="55">')}
      <h1>{AUTHOR['name']}</h1>
      <p class="lead">{t['role'][0].upper() + t['role'][1:]}.</p>
      <p>{t['author_text']}</p>
      <p class="author-links"><a href="{AUTHOR['github']}" rel="me noopener">GitHub: fabianheimann5128</a><a href="{REPO}">{t['repo']}</a></p>
      <h2 id="articles">{t['articles']}</h2>
      <ul class="post-cards pgrid">{lis}</ul>
    </article>"""
    return page + chrome_bottom(lang)


def feed(lang, posts):
    t = T[lang]
    updated = max(p["meta"]["updated"] for p in posts[lang])
    stamp = lambda d: f"{d}T00:00:00Z"
    x = lambda s: html.escape(s, quote=True)
    entries = "".join(f"""
  <entry>
    <title>{x(p['meta']['title'])}</title>
    <link rel="alternate" type="text/html" href="{SITE}{p['url']}"/>
    <id>{SITE}{p['url']}</id>
    <published>{stamp(p['meta']['date'])}</published>
    <updated>{stamp(p['meta']['updated'])}</updated>
    <summary>{x(p['teaser'].replace('**', ''))}</summary>
  </entry>""" for p in posts[lang][:20])
    return f"""<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="{lang}">
  <title>{t['blog_name']}</title>
  <subtitle>{x(t['index_desc'])}</subtitle>
  <link rel="self" type="application/atom+xml" href="{SITE}{t['feed']}"/>
  <link rel="alternate" type="text/html" href="{SITE}{t['blog']}"/>
  <id>{SITE}{t['blog']}</id>
  <updated>{stamp(updated)}</updated>
  <author><name>{AUTHOR['name']}</name><uri>{AUTHOR['github']}</uri></author>
  <icon>{SITE}/favicon.svg</icon>{entries}
</feed>
"""


# ---------- share images ----------

def wrap(title, width):
    lines, line = [], ""
    for word in title.split():
        if line and len(line) + 1 + len(word) > width:
            lines.append(line)
            line = word
        else:
            line = f"{line} {word}".strip()
    return lines + [line]


def svg_symbol(path, height, x, y):
    """Places a brand SVG (one viewBox, paths only) at x, y with the given height."""
    src = (ROOT / path).read_text().strip()
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', src).group(1).split()]
    inner = re.sub(r"^<svg[^>]*>|</svg>$", "", src)
    s = height / vb[3]
    return f'<g transform="translate({x} {y}) scale({s:.5f}) translate({-vb[0]} {-vb[1]})">{inner}</g>', vb[2] * s


def og_svg(title):
    for size, width in ((76, 24), (68, 27), (60, 31), (54, 35)):
        lines = wrap(title, width)
        if len(lines) <= 4:
            break
    lh = round(size * 1.08)
    top = 382 - (len(lines) - 1) * lh / 2
    # one <text> per line: the SVG renderer of macOS places a <tspan> at the top, whatever its y says
    text = "".join(f'<text x="80" y="{top + i * lh:.0f}" font-family="Geist" font-weight="700" font-size="{size}" '
                   f'letter-spacing="{-size * 0.045:.1f}" fill="#f5f5f5">{html.escape(l)}</text>' for i, l in enumerate(lines))
    mochi, _ = svg_symbol("brand/logo-mochi.svg", 64, 80, 64)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="glow" cx="50%" cy="-10%" r="90%"><stop offset="0" stop-color="#2f6bff" stop-opacity=".22"/><stop offset=".7" stop-color="#2f6bff" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#0a0a0a"/>
<rect width="1200" height="630" fill="url(#glow)"/>
{mochi}
{text}
<text x="80" y="566" font-family="Geist Mono" font-weight="500" font-size="24" letter-spacing="1" fill="#8b8b8b">mochi-squad.com</text>
<text x="1120" y="566" text-anchor="end" font-family="Geist Mono" font-weight="500" font-size="24" letter-spacing="1" fill="#8b8b8b">BLOG</text>
</svg>
"""


def logo_svg():
    """The squad logo on black, square, for Organization.logo in the home page's structured data."""
    g, w = svg_symbol("logo.svg", 150, 0, 0)
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#0a0a0a"/>
<g transform="translate({(512 - w) / 2:.2f} 181)">{g}</g>
</svg>
"""


RENDERER = None


def render_png(svg_text, svg_path, png_path, width, height):
    """Renders only when the SVG source changed or the PNG is missing."""
    global RENDERER
    svg_path.parent.mkdir(parents=True, exist_ok=True)
    png_path.parent.mkdir(parents=True, exist_ok=True)
    if svg_path.exists() and svg_path.read_text() == svg_text and png_path.exists():
        return
    svg_path.write_text(svg_text)
    if RENDERER is None:
        tool = ROOT / "tools" / "render_svg.swift"
        digest = hashlib.sha256(tool.read_bytes()).hexdigest()[:10]
        RENDERER = Path(tempfile.gettempdir()) / f"mochi-render-svg-{digest}"
        if not RENDERER.exists():
            subprocess.run(["swiftc", "-O", str(tool), "-o", str(RENDERER)], check=True)
    subprocess.run([str(RENDERER), str(svg_path), str(png_path), str(width), str(height),
                    str(ROOT / "fonts" / "geist.woff2"), str(ROOT / "fonts" / "geist-mono.woff2")], check=True, stdout=subprocess.DEVNULL)
    print("rendered", png_path.relative_to(ROOT))


# ---------- site-wide files ----------

def git_date(path):
    out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(path)], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    return out or datetime.date.fromtimestamp(path.stat().st_mtime).isoformat()


def sitemap(posts):
    entries = []  # (path, lastmod, {lang: path} or None)

    def pair(en, de, lastmod_en, lastmod_de):
        alts = {"en": en, "de": de}
        entries.append((en, lastmod_en, alts))
        entries.append((de, lastmod_de, alts))

    pair("/", "/de/", git_date(ROOT / "index.html"), git_date(ROOT / "de" / "index.html"))
    pair("/demo/", "/de/demo/", git_date(ROOT / "demo" / "index.html"), git_date(ROOT / "de" / "demo" / "index.html"))
    for p in posts["en"]:
        de = next(o for o in posts["de"] if o["slug"] == p["meta"]["translation"])
        pair(p["url"], de["url"], p["meta"]["updated"], de["meta"]["updated"])
    newest = {lang: max(p["meta"]["updated"] for p in posts[lang]) for lang in posts}
    pair(T["en"]["blog"], T["de"]["blog"], newest["en"], newest["de"])
    pair(T["en"]["author"], T["de"]["author"], newest["en"], newest["de"])
    for src in sorted(D.SRC.glob("*.md")):
        slug = src.stem
        en = "/docs/" if slug == "index" else f"/docs/{slug}/"
        de_src = D.SRC / "de" / src.name
        if de_src.exists():
            de = "/docs/de/" if slug == "index" else f"/docs/de/{slug}/"
            pair(en, de, git_date(src), git_date(de_src))
        else:
            entries.append((en, git_date(src), None))
    for name in ("impressum.html", "datenschutz.html"):
        pair(f"/{name}", f"/de/{name}", git_date(ROOT / name), git_date(ROOT / "de" / name))
    for path, _, _ in entries:
        target = ROOT / path.lstrip("/")
        assert (target / "index.html" if path.endswith("/") else target).exists(), f"sitemap: {path} does not exist"
    urls = []
    for path, lastmod, alts in entries:
        links = ""
        if alts:
            links = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{l}" href="{SITE}{alts[l]}"/>' for l in ("en", "de"))
            links += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{alts["en"]}"/>'
        urls.append(f"  <url>\n    <loc>{SITE}{path}</loc>\n    <lastmod>{lastmod}</lastmod>{links}\n  </url>")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
            + "\n".join(urls) + "\n</urlset>\n")


ROBOTS = f"""User-agent: *
Allow: /

# Search and answer engines, and the agents that fetch a page when a person asks for it
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /

# Training: Mochi Squad is open source, so training crawlers are allowed as well.
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: {SITE}/sitemap.xml
"""


def llms(posts):
    docs = [("install", "Install", "download and first launch"), ("first-agent", "Your first task", ""),
            ("access-levels", "Access levels and the sandbox", ""), ("routines", "Routines", "scheduled runs"),
            ("messengers", "Telegram and WhatsApp", ""), ("marketplace", "Mochi Store", "apps for job applications, finance and shopping"), ("data", "Where your data is", ""), ("security", "Security model", ""),
            ("work-and-license", "Using it at work and the licence", ""), ("subscriptions", "Is this allowed with my subscription?", ""),
            ("compare", "Compare with other apps", "")]
    for slug, _, _ in docs:
        assert (ROOT / "docs" / slug / "index.html").exists(), f"llms.txt: no docs page {slug}"
    doc_lines = "\n".join(f"- [{name}]({SITE}/docs/{slug}/)" + (f": {note}" if note else "") for slug, name, note in docs)
    blog_lines = "\n".join(f"- [{p['meta']['title']}]({SITE}{p['url']})" for p in posts["en"])
    return f"""# Mochi Squad

> Free, open-source (Apache-2.0) Mac app with one assistant, Mochi, that does the work with the official Claude Code and Codex CLIs. You chat with Mochi, and it brings in helpers for bigger jobs – no terminal, no API keys, runs on your own Claude or ChatGPT plan. Apps from the Mochi Store: Job applications, Finance and Shopping. No server of ours sees your work; macOS 14+.

Not affiliated with Anthropic or OpenAI. Use is subject to their terms.

## Docs
{doc_lines}

## Blog
{blog_lines}

## Deutsch
- [Dokumentation]({SITE}/docs/de/)
- [Blog]({SITE}/de/blog/)

## Optional
- [Changelog]({SITE}/docs/changelog/)
- [Source code]({REPO})
"""


# ---------- build ----------

def clean(folder, keep=()):
    if folder.exists():
        for child in folder.iterdir():
            if child.name in keep:
                continue
            shutil.rmtree(child) if child.is_dir() else child.unlink()
    folder.mkdir(parents=True, exist_ok=True)


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def main():
    assert (ROOT / "docs" / "index.html").exists(), "run python3 build_docs.py first"
    posts = load_posts()
    check_links(posts)
    clean(ROOT / "blog", keep=("og",))
    clean(ROOT / "de" / "blog")
    for lang in ("en", "de"):
        base = ROOT / T[lang]["blog"].strip("/")
        for p in posts[lang]:
            write(base / p["slug"] / "index.html", article_page(p, posts))
            render_png(og_svg(p["meta"]["title"]), SRC / "og" / f"{p['slug']}.svg", ROOT / p["og"].lstrip("/"), 1200, 630)
        write(base / "index.html", index_page(lang, posts))
        write(ROOT / T[lang]["author"].strip("/") / "index.html", author_page(lang, posts))
        write(ROOT / T[lang]["feed"].lstrip("/"), feed(lang, posts))
        print(f"built {len(posts[lang])} articles, the index, the author page and the feed into {T[lang]['blog'].strip('/')}/")
    slugs = {p["slug"] for lang in posts for p in posts[lang]}
    for old in (ROOT / "blog" / "og").glob("*.png"):
        if old.stem not in slugs:
            old.unlink()
    render_png(logo_svg(), SRC / "og" / "logo-512.svg", ROOT / "brand" / "logo-512.png", 512, 512)
    write(ROOT / "sitemap.xml", sitemap(posts))
    write(ROOT / "robots.txt", ROBOTS)
    write(ROOT / "llms.txt", llms(posts))
    print("wrote sitemap.xml, robots.txt and llms.txt")


if __name__ == "__main__":
    main()
