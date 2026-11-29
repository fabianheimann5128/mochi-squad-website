#!/usr/bin/env python3
"""Builds the docs at /docs/ (English) and /docs/de/ (German) from the Markdown sources in docs-src/.

    python3 build_docs.py      # then python3 stamp.py, as before every push

Needs Python 3.9 or newer (the python3 that comes with macOS is enough), standard library only.

Standard library only. The sources use a small, plain subset of Markdown:
headings (## to ####), paragraphs, lists (two levels), tables, fenced code,
**bold**, *italic*, `code`, <kbd>…</kbd>, links and GitHub-style notes
(> [!NOTE], > [!TIP], > [!WARNING]). A link to another page is written as
its source file name, for example [Routines](routines.md#start-links).

docs-src/nav.txt sets the order: "# Part" lines open a part, every other line
names a source file without ".md". Each source starts with front matter:

    ---
    title: Routines
    summary: One or two sentences on what you can do on this page.
    app: 0.2.1
    ---

German: docs-src/de/<name>.md holds the German version of docs-src/<name>.md and is built to /docs/de/<name>/.
Every page exists in both languages, and every German source must have an English one. nav.txt is shared,
and the German part titles are in LANGS["de"]["parts"]. A link in a German source is written like in English
([Routinen](routines.md#start-links)) and goes to the German page. German headings carry the English anchor
(## Start-Links {#start-links}), so the same #anchor works in both languages and the language switch keeps it.
Each page gets hreflang alternates and a small EN/DE switch in its header. Should a German page ever be
missing, the build still runs: it prints a warning, and the German side bar, overview and links then point
to the English page for it (no previous/next or search entry) until the translation is added.
The UI strings of the template (search, "On this page", previous/next, notes, footer) are in LANGS.
"""
import html
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "docs-src"
OUT = ROOT / "docs"
SITE = "https://mochi-squad.com"
DMG = "https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg"
REPO = "https://github.com/fabianheimann5128/mochi-squad"

# The language being built; set by build() before anything is rendered.
LANG = "en"
LANGS = {
    "en": {
        "src": SRC, "out": OUT, "base": "/docs/", "home": "/", "parts": {},
        "notes": {"NOTE": "Note", "TIP": "Tip", "WARNING": "Careful"},
        "skip": "Skip to content", "docs": "Docs", "docs_title": "Mochi Squad docs", "title_suffix": " – Mochi Squad docs",
        "search_open": "Search the docs", "search": "Search", "download": "Download for Mac", "menu": "Menu",
        "placeholder": "Search titles and headings", "empty": "Nothing found. Try another word.",
        "overview": "Overview", "toc": "On this page", "prev": "Previous", "next": "Next", "pager": "Previous and next page",
        "version": "Docs for version", "home_link": "Home", "legal": "Legal notice", "privacy": "Privacy",
        "legal_url": "/impressum.html", "privacy_url": "/datenschutz.html", "og_alt": "The Mochi Squad logo: three round Mochis above the words mochi squad, on black",
        "switch": ("DE", "Deutsch"),
        "blog": "/blog/", "from_blog": "From the blog", "demo": "/demo/",
    },
    "de": {
        "src": SRC / "de", "out": OUT / "de", "base": "/docs/de/", "home": "/de/",
        "parts": {"Getting started": "Erste Schritte", "Guides": "Anleitungen", "Reference": "Nachschlagen", "Help": "Hilfe"},
        "notes": {"NOTE": "Hinweis", "TIP": "Tipp", "WARNING": "Vorsicht"},
        "skip": "Zum Inhalt springen", "docs": "Doku", "docs_title": "Mochi Squad Doku", "title_suffix": " – Mochi Squad Doku",
        "search_open": "Doku durchsuchen", "search": "Suchen", "download": "Für Mac herunterladen", "menu": "Menü",
        "placeholder": "Titel und Überschriften durchsuchen", "empty": "Nichts gefunden. Versuch es mit einem anderen Wort.",
        "overview": "Übersicht", "toc": "Auf dieser Seite", "prev": "Zurück", "next": "Weiter", "pager": "Vorherige und nächste Seite",
        "version": "Doku für Version", "home_link": "Startseite", "legal": "Impressum", "privacy": "Datenschutz",
        "legal_url": "/de/impressum.html", "privacy_url": "/de/datenschutz.html", "og_alt": "Das Logo von Mochi Squad: drei runde Mochis über dem Schriftzug mochi squad, auf Schwarz",
        "switch": ("EN", "English"),
        "blog": "/de/blog/", "from_blog": "Aus dem Blog", "demo": "/de/demo/",
    },
}
TRANSLATED = set()  # slugs with a German source, filled by main()
BLOG = ROOT / "blog-src"  # the blog sources (see build_blog.py); the docs only read their titles for "From the blog"


def L(key):
    return LANGS[LANG][key]


# ---------- sources ----------

def read_nav():
    parts = []
    for line in (SRC / "nav.txt").read_text().splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith("# "):
            parts.append({"title": line[2:], "pages": []})
        else:
            parts[-1]["pages"].append(line)
    return parts


def read_page(slug, lang="en"):
    meta, text = front_matter((LANGS[lang]["src"] / f"{slug}.md").read_text())
    for key in ("title", "summary", "app"):
        assert meta.get(key), f"{lang}/{slug}.md: front matter needs {key}"
    return meta, text


def front_matter(text):
    """Splits "---" front matter from the body. Values may be quoted."""
    meta = {}
    if text.startswith("---\n"):
        head, text = text[4:].split("\n---\n", 1)
        for line in head.splitlines():
            key, _, value = line.partition(":")
            value = value.strip()
            if len(value) > 1 and value[0] == value[-1] and value[0] in "\"'":
                value = value[1:-1]
            meta[key.strip()] = value
    return meta, text


def blog_posts():
    """The blog articles that belong to each docs page: {slug: [post id, ...]}, plus the posts by id."""
    if not (BLOG / "posts.json").exists():
        return {}, {}
    posts = {p["id"]: p for p in json.loads((BLOG / "posts.json").read_text())}
    by_doc = {}
    for post in posts.values():
        for doc in post.get("docs", []):
            by_doc.setdefault(doc, []).append(post["id"])
    return by_doc, posts


def from_blog(slug):
    """The "From the blog" box at the end of a docs page, with the articles that belong to it."""
    by_doc, posts = blog_posts()
    links = []
    for pid in by_doc.get(slug, [])[:2]:
        post_slug = posts[pid][LANG]
        meta, _ = front_matter((BLOG / LANG / f"{post_slug}.md").read_text())
        links.append(f'<a href="{L("blog")}{post_slug}/"><b>{html.escape(meta["title"])}</b><span>{html.escape(meta["description"])}</span></a>')
    if not links:
        return ""
    return f'<aside class="from-blog" aria-label="{L("from_blog")}"><p class="kicker">{L("from_blog")}</p>{"".join(links)}</aside>'


def url_of(slug, lang=None):
    """The page in the given language (default: the one being built); German falls back to English."""
    lang = lang or LANG
    if lang == "de" and slug not in TRANSLATED:
        lang = "en"
    base = LANGS[lang]["base"]
    return base if slug == "index" else f"{base}{slug}/"


def english_only(slug):
    """True when a German page is missing and the German build has to send it to the English version."""
    return LANG == "de" and slug not in TRANSLATED


# ---------- Markdown ----------

def slugify(text):
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"[^\w\s-]", "", text.lower().replace("’", "").replace("'", ""))
    return re.sub(r"[\s_]+", "-", text).strip("-")


def inline(text):
    """Escapes the text and renders the inline marks. Only <kbd> survives as HTML."""
    codes = []

    def keep_code(m):
        codes.append(m.group(1))
        return f"\x00{len(codes) - 1}\x00"

    text = re.sub(r"`([^`]+)`", keep_code, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"&lt;kbd&gt;(.+?)&lt;/kbd&gt;", r"<kbd>\1</kbd>", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)

    def link(m):
        label, target = m.group(1), m.group(2)
        page = re.match(r"^([a-z0-9-]+)\.md(#.*)?$", target)
        if page:
            assert (SRC / f"{page.group(1)}.md").exists(), f"broken link to {target}"
            target = url_of(page.group(1)) + (page.group(2) or "")
            if english_only(page.group(1)):
                return f'<a href="{html.escape(target)}" hreflang="en">{label}</a>'
        external = target.startswith("http")
        rel = ' rel="noopener"' if external else ""
        return f'<a href="{html.escape(target)}"{rel}>{label}</a>'

    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", link, text)
    return re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{html.escape(codes[int(m.group(1))], quote=False)}</code>", text)


def render(text):
    """Returns (html, headings) for a page body."""
    lines = text.strip("\n").split("\n")
    out, heads, i = [], [], 0

    def para_end(j):
        return j >= len(lines) or not lines[j].strip() or re.match(r"^(#{2,4} |```|> |\||\s*[-*] |\s*\d+\. )", lines[j])

    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        m = re.match(r"^(#{2,4}) (.+?)(?: \{#([a-z0-9-]+)\})?$", line)
        if m:
            level, title = len(m.group(1)), m.group(2)
            anchor = m.group(3) or slugify(title)
            assert anchor not in [h[2] for h in heads], f"duplicate heading anchor {anchor}"
            heads.append((level, re.sub(r"<[^>]+>", "", inline(title)), anchor))
            out.append(f'<h{level} id="{anchor}"><a class="hash" href="#{anchor}" aria-hidden="true" tabindex="-1">#</a>{inline(title)}</h{level}>')
            i += 1
            continue
        if line.startswith("```"):
            lang = line[3:].strip()
            body = []
            i += 1
            while not lines[i].startswith("```"):
                body.append(lines[i])
                i += 1
            i += 1
            label = f'<span class="code-lang">{html.escape(lang)}</span>' if lang and lang != "text" else ""
            out.append(f'<div class="code">{label}<pre><code>{html.escape(chr(10).join(body), quote=False)}</code></pre></div>')
            continue
        if line.startswith(">"):
            body = []
            while i < len(lines) and lines[i].startswith(">"):
                body.append(lines[i][1:].lstrip())
                i += 1
            kind = "NOTE"
            note = re.match(r"^\[!(NOTE|TIP|WARNING)\]\s*$", body[0])
            if note:
                kind, body = note.group(1), body[1:]
            inner, _ = render("\n".join(body))
            out.append(f'<aside class="note note-{kind.lower()}"><b>{L("notes")[kind]}</b>{inner}</aside>')
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            head, body = rows[0], [r for r in rows[1:] if not re.match(r"^:?-+:?$", r[0])]
            t = "<thead><tr>" + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
            t += "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body) + "</tbody>"
            out.append(f'<div class="table"><table>{t}</table></div>')
            continue
        if re.match(r"^([-*]|\d+\.) ", line):
            html_list, i = render_list(lines, i)
            out.append(html_list)
            continue
        body = [line]
        i += 1
        while not para_end(i):
            body.append(lines[i])
            i += 1
        out.append(f"<p>{inline(' '.join(s.strip() for s in body))}</p>")
    return "\n".join(out), heads


def render_list(lines, i, indent=0):
    ordered = bool(re.match(r"^\s*\d+\. ", lines[i]))
    items = []
    while i < len(lines):
        line = lines[i]
        m = re.match(r"^(\s*)([-*]|\d+\.) (.*)$", line)
        if not m:
            if line.strip() and len(line) - len(line.lstrip()) > indent and items:
                items[-1][0].append(line.strip())  # continuation line
                i += 1
                continue
            if not line.strip() and i + 1 < len(lines) and re.match(r"^\s+([-*]|\d+\.) |^\s{2,}\S", lines[i + 1]) and items:
                i += 1
                continue
            break
        depth = len(m.group(1))
        if depth < indent:
            break
        if depth > indent:
            sub, i = render_list(lines, i, depth)
            items[-1][1].append(sub)
            continue
        if bool(re.match(r"\d+\.", m.group(2))) != ordered:
            break
        items.append(([m.group(3)], []))
        i += 1
    tag = "ol" if ordered else "ul"
    body = "".join(f"<li>{inline(' '.join(text))}{''.join(subs)}</li>" for text, subs in items)
    steps = ' class="steps"' if ordered and indent == 0 else ""
    return f"<{tag}{steps}>{body}</{tag}>", i


# ---------- page ----------

ICON_DL = '<svg class="dl-ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5v10m0 0-4-4m4 4 4-4M3.5 15.5h13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ICON_SEARCH = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'


def part_title(part):
    return L("parts").get(part, part)


def page_link(slug, pages, current=None):
    """A link in the side bar or the overview."""
    cur = ' aria-current="page"' if slug == current else ""
    hreflang = ' hreflang="en"' if english_only(slug) else ""
    return f'<a href="{url_of(slug)}"{hreflang}{cur}>{html.escape(pages[slug]["meta"]["title"])}</a>'


def sidebar(parts, pages, current):
    blocks = []
    for part in parts:
        links = "".join(f"<li>{page_link(s, pages, current)}</li>" for s in part["pages"])
        blocks.append(f'<div class="side-part"><p>{html.escape(part_title(part["title"]))}</p><ul>{links}</ul></div>')
    cur = ' aria-current="page"' if current == "index" else ""
    home = f'<a class="side-home" href="{L("base")}"{cur}>{L("overview")}</a>'
    blog = (f'<a class="side-blog" href="{L("demo")}">Demo</a>'  # only on phones, where the top bar has no room for them
            f'<a class="side-blog" href="{L("blog")}">Blog</a>')
    return blog + home + "".join(blocks)


def alternates(slug):
    """hreflang links and the header switch, only for pages that exist in both languages."""
    if slug not in TRANSLATED:
        return "", ""
    en, de = SITE + url_of(slug, "en"), SITE + url_of(slug, "de")
    links = (f'\n<link rel="alternate" hreflang="en" href="{en}">'
             f'\n<link rel="alternate" hreflang="de" href="{de}">'
             f'\n<link rel="alternate" hreflang="x-default" href="{en}">')
    other = "en" if LANG == "de" else "de"
    code, name = L("switch")
    switch = (f'\n  <a class="dnav-lang" href="{url_of(slug, other)}" hreflang="{other}" lang="{other}"'
              f' title="{name}" aria-label="{name}">{code}</a>')
    return links, switch


def page_html(slug, page, parts, pages, order):
    meta, body, heads = page["meta"], page["html"], page["heads"]
    title = meta["title"]
    part = next((part_title(p["title"]) for p in parts if slug in p["pages"]), None)
    idx = order.index(slug)
    prev_slug = order[idx - 1] if idx > 0 else None
    next_slug = order[idx + 1] if idx + 1 < len(order) else None

    def pager(s, label, cls):
        if not s:
            return "<span></span>"
        return f'<a class="pager-{cls}" href="{url_of(s)}"><small>{label}</small><b>{html.escape(pages[s]["meta"]["title"])}</b></a>'

    toc = [h for h in heads if h[0] == 2]
    toc_html = ""
    if len(toc) > 1:
        toc_html = f'<nav class="toc" aria-label="{L("toc")}"><p>{L("toc")}</p><ul>' + "".join(
            f'<li><a href="#{a}">{t}</a></li>' for _, t, a in toc) + "</ul></nav>"
    kicker = f'<p class="kicker">{html.escape(part)}</p>' if part else f'<p class="kicker">{L("docs")}</p>'
    full_title = L("docs_title") if slug == "index" else f"{title}{L('title_suffix')}"
    hreflang, switch = alternates(slug)
    locale = '\n<meta property="og:locale" content="de_DE">' if LANG == "de" else ""
    base, home = L("base"), L("home")
    return f"""<!doctype html>
<html lang="{LANG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(full_title)}</title>
<meta name="description" content="{html.escape(meta['summary'])}">
<meta name="theme-color" content="#0a0a0a">
<meta property="og:title" content="{html.escape(full_title)}">
<meta property="og:description" content="{html.escape(meta['summary'])}">
<meta property="og:type" content="article">
<meta property="og:url" content="{SITE}{url_of(slug)}">{locale}
<meta property="og:image" content="{SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{L("og_alt")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(full_title)}">
<meta name="twitter:description" content="{html.escape(meta['summary'])}">
<meta name="twitter:image" content="{SITE}/og-image.png">
<meta name="twitter:image:alt" content="{L("og_alt")}">
<link rel="canonical" href="{SITE}{url_of(slug)}">{hreflang}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/docs.css">
<script src="/docs.js" defer></script>
</head>
<body class="docs-page">
<a class="skip" href="#content">{L("skip")}</a>
<header class="dnav">
  <a class="brand" href="{home}"><img class="lockup" src="/logo-lockup.svg" alt="Mochi Squad"></a>
  <a class="dnav-docs dnav-demo" href="{L("demo")}">Demo</a>
  <a class="dnav-docs dnav-blog" href="{L("blog")}">Blog</a>
  <a class="dnav-docs" href="{base}" aria-current="page">{L("docs")}</a>
  <button class="dsearch-open" type="button" aria-label="{L("search_open")}">{ICON_SEARCH}<span>{L("search")}</span><kbd>/</kbd></button>{switch}
  <button class="dmenu" type="button" aria-label="{L("menu")}" aria-expanded="false" aria-controls="side"><i></i><i></i></button>
</header>
<div class="dsearch" role="dialog" aria-modal="true" aria-label="{L("search_open")}" hidden>
  <div class="dsearch-box">
    <label class="dsearch-field">{ICON_SEARCH}<input type="search" placeholder="{L("placeholder")}" autocomplete="off" spellcheck="false" aria-label="{L("placeholder")}"><kbd>esc</kbd></label>
    <ul class="dsearch-results" role="listbox"></ul>
    <p class="dsearch-empty" hidden>{L("empty")}</p>
  </div>
</div>
<div class="dwrap">
  <nav class="side" id="side" aria-label="{L("docs")}">{sidebar(parts, pages, slug)}</nav>
  <main class="dmain" id="content">
    <article class="doc">
      {kicker}
      <h1>{html.escape(title)}</h1>
      <p class="lead">{inline(meta['summary'])}</p>
      {body}
    </article>
    {from_blog(slug)}
    <nav class="pager" aria-label="{L("pager")}">{pager(prev_slug, L("prev"), "prev")}{pager(next_slug, L("next"), "next")}</nav>
    <footer class="foot dfoot">
      <span><img src="/logo.svg" alt=""> mochi squad · {L("version")} {html.escape(meta['app'])}</span>
      <span><a href="{home}">{L("home_link")}</a><a href="{L("demo")}">Demo</a><a href="{L("blog")}">Blog</a><a href="{base}">{L("docs")}</a><a href="{REPO}">GitHub</a><a href="{L("legal_url")}">{L("legal")}</a><a href="{L("privacy_url")}">{L("privacy")}</a></span>
    </footer>
  </main>
  {toc_html}
</div>
</body>
</html>
"""


def overview_cards(parts, pages):
    """The docs home lists the four parts with their pages."""
    cards = []
    for n, part in enumerate(parts, 1):
        title = part_title(part["title"])
        links = "".join(f"<li>{page_link(s, pages)}</li>" for s in part["pages"])
        cards.append(f'<section class="part-card"><p class="kicker">0{n}</p><h2 id="{slugify(title)}">{html.escape(title)}</h2><ul>{links}</ul></section>')
    return '<div class="part-cards">' + "".join(cards) + "</div>"


def build(lang, parts, english):
    """Renders one language into its folder. english: the English pages the German build falls back to."""
    global LANG
    LANG = lang
    order_all = ["index"] + [s for p in parts for s in p["pages"]]
    pages = {}
    for slug in order_all:
        if english_only(slug):
            pages[slug] = english[slug]
            continue
        meta, text = read_page(slug, lang)
        if lang == "de":
            assert meta["app"] == english[slug]["meta"]["app"], f"de/{slug}.md describes another app version than {slug}.md"
        body, heads = render(text)
        pages[slug] = {"meta": meta, "html": body, "heads": heads}
    pages["index"] = dict(pages["index"], html=pages["index"]["html"] + overview_cards(parts, pages))
    order = [s for s in order_all if not english_only(s)]  # previous and next stay in this language

    out = L("out")
    out.mkdir(parents=True, exist_ok=True)
    index = []
    for slug in order_all:
        part = next((part_title(p["title"]) for p in parts if slug in p["pages"]), L("docs"))
        if english_only(slug):
            continue  # a missing German page stays out of the German search
        target = out / ("index.html" if slug == "index" else f"{slug}/index.html")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(page_html(slug, pages[slug], parts, pages, order))
        index.append({"t": pages[slug]["meta"]["title"], "u": url_of(slug), "p": part, "s": pages[slug]["meta"]["summary"],
                      "h": [[t, a] for _, t, a in pages[slug]["heads"]]})
    (out / "search.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")))
    print(f"built {len(order)} pages into {out.relative_to(ROOT)}/")
    return pages


def main():
    parts = read_nav()
    order = ["index"] + [s for p in parts for s in p["pages"]]
    assert len(order) == len(set(order)), "a page is listed twice in nav.txt"
    listed = set(order)
    for src in SRC.glob("*.md"):
        assert src.stem in listed, f"{src.name} is not listed in nav.txt"
    TRANSLATED.update(src.stem for src in LANGS["de"]["src"].glob("*.md"))
    for slug in TRANSLATED:
        assert slug in listed, f"de/{slug}.md has no English page in nav.txt"
    assert "index" in TRANSLATED, "the German docs need de/index.md"
    missing = [s for s in order if s not in TRANSLATED]
    if missing:
        print("warning: no German version yet for " + ", ".join(missing) + " (the German docs link to English there)")
    for part in parts:
        assert part["title"] in LANGS["de"]["parts"], f"no German title for the part {part['title']}"

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    english = build("en", parts, None)
    german = build("de", parts, english)
    for slug in sorted(TRANSLATED):
        en = {a for _, _, a in english[slug]["heads"]}
        de = {a for _, _, a in german[slug]["heads"]}
        if en != de:
            print(f"warning: {slug}: anchors differ between the languages: only en {sorted(en - de)}, only de {sorted(de - en)}")


if __name__ == "__main__":
    main()
