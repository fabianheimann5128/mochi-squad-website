// Mochi Squad docs: search over titles and headings (no external service), the menu on phones, the table of contents.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const menu = $(".dmenu"), side = $(".side");
  const dialog = $(".dsearch"), input = $(".dsearch input"), list = $(".dsearch-results"), empty = $(".dsearch-empty");
  let index = null, hits = [], at = 0, opener = null;

  // A failed load is not cached: the next search tries again, and the dialog says that the index is missing.
  let failed = false;
  const load = () => index || (index = fetch(document.documentElement.lang === "de" ? "/docs/de/search.json" : "/docs/search.json")
    .then((r) => { if (!r.ok) throw new Error(r.status); failed = false; return r.json(); })
    .catch(() => { index = null; failed = true; return []; }));
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const mark = (text, words) => {
    let out = esc(text);
    for (const w of words) out = out.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    return out;
  };

  // Every page and every heading is a candidate; all words must appear, a match in the title ranks first.
  async function search(q) {
    const pages = await load();
    const words = fold(q).split(/\s+/).filter(Boolean);
    if (!words.length) { hits = []; draw(words); return; }
    const found = [];
    for (const p of pages) {
      const page = fold(p.t + " " + p.s);
      if (words.every((w) => page.includes(w))) found.push({ score: words.every((w) => fold(p.t).includes(w)) ? 0 : 2, part: p.p, title: p.t, sub: p.s, url: p.u });
      for (const [h, a] of p.h) {
        const head = fold(h), text = head + " " + fold(p.t);
        if (words.some((w) => head.includes(w)) && words.every((w) => text.includes(w))) found.push({ score: words.every((w) => fold(h).includes(w)) ? 1 : 3, part: p.p + " · " + p.t, title: h, sub: "", url: p.u + "#" + a });
      }
    }
    hits = found.sort((a, b) => a.score - b.score).slice(0, 12);
    at = 0;
    draw(words);
  }

  function draw(words) {
    list.innerHTML = hits.map((h, i) => `<li role="option" aria-selected="${i === at}"><a href="${h.url}"><small>${esc(h.part)}</small><b>${mark(h.title, words)}</b>${h.sub ? `<span>${esc(h.sub)}</span>` : ""}</a></li>`).join("");
    empty.hidden = !(input.value.trim() && !hits.length);
    empty.textContent = failed ? empty.dataset.offline : empty.dataset.none;
  }

  // While the search is open, the page behind it is inert: Tab stays inside the dialog.
  const behind = [...document.body.children].filter((el) => el !== dialog && el.tagName !== "SCRIPT");
  empty.dataset.none = empty.textContent;
  empty.dataset.offline = document.documentElement.lang === "de" ? "Die Suche ist gerade nicht erreichbar. Prüf die Verbindung und tipp noch einmal." : "Search is not available right now. Check your connection and type again.";
  function open() {
    opener = document.activeElement;
    closeMenu(false);
    dialog.hidden = false;
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    load();
    input.value = ""; hits = []; draw([]);
    input.focus();
  }
  function close() {
    dialog.hidden = true;
    behind.forEach((el) => (el.inert = false));
    document.body.style.overflow = "";
    opener && opener.focus && opener.focus();
  }

  $(".dsearch-open").addEventListener("click", open);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
  list.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  input.addEventListener("input", () => search(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!hits.length) return;
      at = (at + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length;
      [...list.children].forEach((li, i) => li.setAttribute("aria-selected", i === at));
      list.children[at].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Tab") {
      // the dialog has one field and its results: Tab moves between them and never leaves
      const stops = [input, ...list.querySelectorAll("a")];
      const i = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(i + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
    } else if (e.key === "Enter" && hits[at]) {
      e.preventDefault();
      close();
      location.href = hits[at].url;
    }
  });
  list.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const stops = [input, ...list.querySelectorAll("a")];
    const i = stops.indexOf(document.activeElement);
    e.preventDefault();
    stops[(i + (e.shiftKey ? stops.length - 1 : 1)) % stops.length].focus();
  });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && document.activeElement !== input;
    if (e.key === "Escape" && !dialog.hidden) close();
    else if (e.key === "Escape" && side && side.classList.contains("open")) closeMenu(true);
    else if (!typing && dialog.hidden && (e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)))) { e.preventDefault(); open(); }
  });

  // Phones: the side bar is a menu behind a button. Escape closes it and gives the focus back to the button.
  // The blog has no side bar and no menu button.
  function closeMenu(refocus) {
    if (!side || !side.classList.contains("open")) return;
    side.classList.remove("open");
    menu.setAttribute("aria-expanded", false);
    document.body.style.overflow = "";
    if (refocus) menu.focus();
  }
  if (menu && side) {
    menu.addEventListener("click", () => {
      if (side.classList.contains("open")) return closeMenu(false);
      side.classList.add("open");
      menu.setAttribute("aria-expanded", true);
      document.body.style.overflow = "hidden";
    });
    side.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(false); });
  }

  // The language switch keeps the section: German headings carry the English anchors (in the docs, not in the blog).
  const lang = $(".dnav-lang");
  if (lang && side) lang.addEventListener("click", () => { if (location.hash.length > 1) lang.href = lang.href.split("#")[0] + location.hash; });

  // Table of contents: the section in view is marked.
  const links = [...document.querySelectorAll(".toc a")];
  if (links.length && "IntersectionObserver" in window) {
    const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let current = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top < 140) current = h;
      links.forEach((a) => a.classList.toggle("on", a.hash.slice(1) === current.id));
    };
    addEventListener("scroll", mark, { passive: true });
    mark();
  }
})();
