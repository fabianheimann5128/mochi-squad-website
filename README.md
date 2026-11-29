# mochi-squad.com

The website of [Mochi Squad](https://github.com/fabianheimann5128/mochi-squad). Plain HTML, CSS and JavaScript, no build step.
One fixed WebGL stage (three.js) on which the Mochis act out every chapter while the page scrolls.

```bash
python3 -m http.server 4412
```

Every push to `main` goes live on https://mochi-squad.com.

## Docs and blog

The docs at `/docs/` are built from the Markdown sources in `docs-src/` (one file per page, order in `docs-src/nav.txt`).
Each source names the app version it describes in its front matter.

The blog at `/blog/` (English) and `/de/blog/` (German) is built from `blog-src/en/<slug>.md` and `blog-src/de/<slug>.md`.
`blog-src/posts.json` pairs the two languages of each article and names the docs pages it belongs to.
The same build writes the Atom feeds (`/blog/feed.xml`, `/de/blog/feed.xml`), the share image of each article
(`blog/og/`, rendered from `blog-src/og/*.svg` with `tools/render_svg.swift` when the title changes),
`sitemap.xml`, `robots.txt` and `llms.txt`.

After editing either, run all three, in this order:

```bash
python3 build_docs.py && python3 build_blog.py && python3 stamp.py
```

`build_docs.py` writes `docs/` and `docs/search.json`, `build_blog.py` the blog and the site-wide files (it reads the
built docs, so it runs second), and `stamp.py` versions the stylesheets and scripts in every page (always last, before every push).
The scripts need Python 3.9 or newer and nothing else; the `python3` that comes with macOS is enough. Rendering a new
share image also needs the Xcode command line tools (`swiftc`).

`mochi.js` draws the 2D Mochis; outline and lighting follow the app's avatar, adapted from Rakazo (Apache-2.0).

Bundled so that the page loads nothing from other servers: three.js r160 (MIT, `vendor/THREE-LICENSE`) and the
Geist typefaces by Vercel (SIL Open Font License 1.1, full text with the copyright notice in `fonts/OFL.txt`).
