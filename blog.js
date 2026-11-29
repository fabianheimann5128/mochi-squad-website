// Mochi Squad blog: draws the Mochis (cards, lead, avatars, squads), the reading progress, the FAQ links
// and the Mochi that peeks in from the left edge. Plain SVG/CSS, no WebGL; everything here is decoration (aria-hidden).
(() => {
  if (!window.Mochi) return;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const look = (data) => { const [hex, top, eyes, extra] = (data || "FFFFFF").split(","); return { hex, top: top || "none", eyes: eyes || "oval", extra: extra || "none" }; };
  const draw = (data, plate = false) => Mochi.render(look(data), { plate });
  const article = $("article.post");
  const mascot = article ? article.dataset.mascot : "FFFFFF,none,shiny,none";

  // the Mochis in the page: cards, lead box, avatars (avatars sit on the rounded tile)
  $$("[data-mochi]").forEach((el) => {
    if (el.classList.contains("hero-peek")) return;
    const avatar = /(^|\s)(meta-m|author-m|author-avatar)(\s|$)/.test(el.className);
    el.innerHTML = draw(el.dataset.mochi, avatar);
  });

  // a little squad around the article's own Mochi
  const CREW = ["A97EFE,bear,oval,none", "1CC3B0,headphones,shiny,none", "FFAF38,crown,happy,blush", "FF5EB1,beanie,oval,none", "94A3B8,cap,shiny,none"];
  $$("[data-squad]").forEach((el, n) => {
    const count = Math.max(3, Math.min(5, +el.dataset.squad || 3));
    const crew = CREW.slice(n % 2 ? 2 : 0).concat(CREW).slice(0, count - 1);
    crew.splice(Math.floor(count / 2), 0, mascot);
    el.innerHTML = crew.map((d, i) => `<i style="--i:${i}">${draw(d)}</i>`).join("");
  });

  // FAQ: a link to a question opens it
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (target && target.matches("details.faq-item")) target.open = true;
  };
  addEventListener("hashchange", openFromHash);
  openFromHash();

  if (!calm) Mochi.follow();

  const bounce = (el) => { el.classList.remove("bounce"); void el.offsetWidth; el.classList.add("bounce"); };

  // ---------- blog index: a bigger Mochi peeks over the edge of the header ----------
  const hero = $(".hero-peek");
  if (hero) {
    hero.innerHTML = `<div class="hp-clip"><div class="hp-bob">${draw(hero.dataset.mochi)}</div></div><i class="hp-hand l"></i><i class="hp-hand r"></i>`;
    hero.addEventListener("click", () => bounce(hero));
    if (!calm) {
      const glance = () => {
        if (!document.hidden) { hero.classList.remove("glance"); void hero.offsetWidth; hero.classList.add("glance"); }
        setTimeout(glance, 6000 + Math.random() * 4000);
      };
      setTimeout(glance, 3500);
    }
  }

  if (!article) return;

  // ---------- tables that scroll sideways say so, and fade where more is hidden ----------
  const hintText = document.documentElement.lang === "de" ? "Seitlich wischen →" : "Scroll sideways →";
  $$(".post .table").forEach((box) => {
    const hint = document.createElement("p");
    hint.className = "table-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = hintText;
    box.after(hint);
    const mark = () => {
      const more = box.scrollWidth - box.clientWidth > 2;
      box.classList.toggle("more-r", more && box.scrollLeft < box.scrollWidth - box.clientWidth - 2);
      box.classList.toggle("more-l", more && box.scrollLeft > 2);
    };
    box.addEventListener("scroll", mark, { passive: true });
    addEventListener("resize", mark, { passive: true });
    mark();
  });

  // ---------- reading progress ----------
  const bar = document.createElement("div");
  bar.className = "read-progress";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  bar.style.setProperty("--m", getComputedStyle(article).getPropertyValue("--m"));
  document.body.append(bar);

  const progress = () => {
    const box = article.getBoundingClientRect();
    const total = box.height - innerHeight * 0.6;
    return Math.max(0, Math.min(1, -box.top / (total > 1 ? total : 1)));
  };

  // ---------- the article's Mochi: on a small glass ledge in the margin, fully visible ----------
  const peek = document.createElement("div");
  peek.className = "peek";
  peek.setAttribute("aria-hidden", "true");
  peek.style.setProperty("--m", getComputedStyle(article).getPropertyValue("--m"));
  // its eyes are driven here (the Mochi leans a little, so the pointer direction is turned with it)
  const svg = draw(mascot).replace('class="mochi-eyes"', 'class="peek-eyes"');
  peek.innerHTML = `<div class="peek-in"><div class="peek-body"><div class="peek-tilt"><div class="peek-squish">${svg}</div></div></div><i class="peek-shelf"></i><i class="peek-hand l"></i><i class="peek-hand r"></i><span class="peek-z"><b>z</b><b>z</b><b>z</b></span></div>`;
  document.body.append(peek);
  const eyes = $(".peek-eyes", peek);
  const ANGLE = 7 * Math.PI / 180; // matches .peek-tilt in blog.css

  // it sits in the margin left of the reading column, and only where the margin is wide enough
  let room = false, x = 0;
  const wides = $$(".post .table-wide");
  const fits = () => {
    peek.classList.add("on");
    x = article.getBoundingClientRect().left - peek.offsetWidth - 26;
    room = x >= 12 && innerHeight >= 420;
    peek.classList.toggle("on", room);
  };
  // when a wide table passes beside it, it steps aside (fades) instead of covering a cell
  const clear = () => {
    const top = y - 10, bottom = y + peek.offsetHeight + 10, right = x + peek.offsetWidth + 6;
    peek.classList.toggle("tuck", wides.some((t) => { const r = t.getBoundingClientRect(); return r.left < right && r.top < bottom && r.bottom > top; }));
  };

  // vertical position eases along with the reading progress
  let y = 0, target = 0, frame = 0;
  const place = () => {
    const top = innerHeight * 0.2, span = innerHeight * 0.56;
    target = calm ? innerHeight * 0.34 : top + span * progress();
  };
  const tick = () => {
    frame = 0;
    y += (target - y) * 0.12;
    if (Math.abs(target - y) < 0.4) y = target;
    peek.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    bar.firstChild.style.transform = `scaleX(${progress().toFixed(4)})`;
    if (room) clear();
    if (y !== target) frame = requestAnimationFrame(tick);
  };
  const update = () => { place(); if (!frame) frame = requestAnimationFrame(tick); };

  // where it looks: the pointer, or a glance to either side
  let pointer = null, glancing = false;
  const look_ = (dx, dy) => {
    // screen direction into the Mochi's own (turned) frame
    const c = Math.cos(-ANGLE), s = Math.sin(-ANGLE);
    eyes.style.transform = `translate(${(dx * c - dy * s).toFixed(2)}px, ${(dx * s + dy * c).toFixed(2)}px)`;
  };
  const follow = () => {
    if (glancing || !pointer || !room) return;
    const box = peek.getBoundingClientRect();
    const dx = pointer.x - (box.left + box.width * 0.5), dy = pointer.y - (box.top + box.height * 0.5);
    const d = Math.hypot(dx, dy) || 1, reach = Math.min(1, d / 260);
    look_((dx / d) * 2.6 * reach, (dy / d) * 2 * reach);
  };

  // dozing after a while without scrolling; scrolling wakes it
  let idle = 0;
  const wake = () => {
    peek.classList.remove("doze");
    clearTimeout(idle);
    if (!calm) idle = setTimeout(() => { if (room && !document.hidden) peek.classList.add("doze"); }, 20000);
  };

  const glance = () => {
    if (room && !document.hidden && !peek.classList.contains("doze")) {
      glancing = true;
      peek.classList.add("glance");
      const steps = [[-2.6, -0.6], [2.6, -0.4], [0, 0]];
      steps.forEach(([dx, dy], i) => setTimeout(() => look_(dx, dy), 120 + i * 620));
      setTimeout(() => { glancing = false; peek.classList.remove("glance"); follow(); }, 2100);
    }
    setTimeout(glance, 5000 + Math.random() * 5000);
  };

  // at the call to action it pops out happily, once per box
  const cheer = () => {
    if (!room || calm) return;
    wake();
    peek.classList.remove("hop"); void peek.offsetWidth; peek.classList.add("hop");
  };

  fits(); place(); y = target; tick();
  addEventListener("resize", () => { fits(); update(); }, { passive: true });
  addEventListener("scroll", () => { update(); wake(); }, { passive: true });
  peek.addEventListener("click", () => { wake(); bounce(peek); });
  if (!calm) {
    let pf = 0;
    addEventListener("pointermove", (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!pf) pf = requestAnimationFrame(() => { pf = 0; follow(); });
    }, { passive: true });
    setTimeout(glance, 4000);
    wake();
    if ("IntersectionObserver" in window) {
      const seen = new WeakSet();
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting && !seen.has(e.target)) { seen.add(e.target); cheer(); }
      }), { threshold: 0.6 });
      $$(".cta-inline, .cta-end").forEach((el) => io.observe(el));
    }
  }
})();
