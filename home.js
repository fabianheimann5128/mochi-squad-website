// Mochi Squad home page. One Mochi on a fixed WebGL stage; every chapter is a colour room it walks into.
// The whole scene is one anime.js timeline that the scroll position seeks through (so it runs backwards as well as
// forwards); small moments that are not tied to the scroll (hops, text reveals, the phone chat) are played on their own.
// Underneath it is plain HTML: without WebGL, or when this script fails, it stays a still, fully usable page.
import * as THREE from "three";
import { animate, createTimeline, stagger, spring, utils } from "animejs";
import "animejs/adapters/three"; // lets animate() and the timeline take three.js objects directly

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const TAU = Math.PI * 2;
const narrow = () => innerWidth < 900;
const root = document.documentElement;
const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");
const DE = root.lang === "de";
const T = DE ? {
  jobs: ["Angebot für Müller", "Wochenbericht", "Wettbewerb prüfen", "Postfach aufräumen", "Landingpage reparieren"],
  helpers: ["Recherche", "Zahlen", "Lektorat", "Texte"], helper: "Helfer",
  done: "Angebot für Müller ist fertig",
  plan: [["Montag 07:00", "Wettbewerb prüfen"], ["Freitag 16:00", "Wochenbericht"]],
  hello: "hallo Mochi", price: "0 €", typing: "schreibt …", online: "dein Mochi · online",
} : {
  jobs: ["Quote for Miller", "Weekly report", "Competitor check", "Tidy the inbox", "Fix the landing page"],
  helpers: ["research", "numbers", "proofreading", "writing"], helper: "helper",
  done: "Quote for Miller is ready",
  plan: [["Monday 07:00", "Competition check"], ["Friday 16:00", "Weekly report"]],
  hello: "hello Mochi", price: "$0", typing: "typing…", online: "your Mochi · online",
};

// ───────── page chrome ─────────
$$("[data-m]").forEach((el) => { const [hex, top, eyes, extra] = el.dataset.m.split(","); el.innerHTML = Mochi.render({ hex, top, eyes, extra }, { plate: true }); });
$$("[data-lines] > span").forEach((line) => { line.innerHTML = `<i>${line.innerHTML}</i>`; });

const pointer = { nx: 0, ny: 0, sx: 0, sy: 0 };
const hovers = matchMedia("(hover: hover)").matches;
addEventListener("pointermove", (e) => { if (!hovers || e.pointerType === "touch") return; pointer.nx = e.clientX / innerWidth - 0.5; pointer.ny = e.clientY / innerHeight - 0.5; }, { passive: true });

// Buttons lean towards the pointer and spring back.
if (hovers && !calmMotion.matches) $$("[data-magnetic]").forEach((el) => {
  el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); animate(el, { x: (e.clientX - b.left - b.width / 2) * 0.22, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 300, ease: "out(3)" }); });
  el.addEventListener("pointerleave", () => animate(el, { x: 0, y: 0, ease: spring({ bounce: 0.55, duration: 450 }) }));
});

// Questions open and close with their height, one at a time.
$$(".faq-list details").forEach((d) => {
  const p = $("p", d); p.style.overflow = "hidden";
  $("summary", d).addEventListener("click", (e) => {
    if (calmMotion.matches) return; // the browser's own toggle
    e.preventDefault();
    const shut = (x) => { const q = $("p", x); animate(q, { height: 0, opacity: 0, duration: 320, ease: "out(3)", onComplete: () => { x.open = false; q.style.height = ""; q.style.opacity = ""; } }); };
    if (d.open) return shut(d);
    $$(".faq-list details[open]").forEach(shut);
    d.open = true;
    const h = p.offsetHeight;
    animate(p, { height: [0, h], opacity: [0, 1], duration: 520, ease: "out(4)", onComplete: () => { p.style.height = ""; } });
  });
});

const chapters = $$(".ch");
const KEYS = chapters.map((c) => c.dataset.k);
const idx = (key) => KEYS.indexOf(key);

// Text: headline lines rise out of their own line, the rest follows. Plays each time a chapter comes in from below.
const reveals = new Map();
function setUpReveals() {
  chapters.forEach((ch) => {
    const lines = $$("[data-lines] > span > i", ch).filter((n) => !n.closest(".promise"));
    const rises = $$(".rise", ch);
    const tl = createTimeline({ autoplay: false });
    if (lines.length) tl.add(lines, { y: ["112%", "0%"], duration: 950, ease: "out(4)", delay: stagger(85) }, 0);
    if (rises.length) tl.add(rises, { opacity: [0, 1], y: [26, 0], duration: 800, ease: "out(3)", delay: stagger(70) }, 180);
    tl.seek(0);
    reveals.set(ch, tl);
  });
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    const tl = reveals.get(e.target);
    if (e.isIntersecting) { if (!e.target.dataset.shown) { e.target.dataset.shown = 1; tl.restart(); } }
    else if (e.boundingClientRect.top > 0) { delete e.target.dataset.shown; tl.pause(); tl.seek(0); } // left through the bottom: play again next time
  }), { rootMargin: "0px 0px -28% 0px" });
  chapters.slice(1).forEach((c) => seen.observe(c));
}

// ───────── without WebGL: a still page ─────────
function stillPage() { root.classList.add("no3d", "ready"); }
const webgl = !root.classList.contains("no3d") && (() => {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
})();
if (!webgl) stillPage();
else Promise.race([document.fonts.load('600 40px "Geist"'), new Promise((r) => setTimeout(r, 1500))]).then(() => {
  try { stage3D(); } catch (error) { console.warn("Mochi Squad: the 3D stage could not start, the page stays still.", error); $("#stage").hidden = true; stillPage(); }
});

function stage3D() {
const calm = calmMotion.matches;

// ───────── renderer, camera, light ─────────
const canvas = $("#stage");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
window.MOCHI_3D = true; // tells the head script that the stage started
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8478, 1.05); scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 2.5); key.position.set(4, 10, 7); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 }); key.shadow.radius = 7; key.shadow.bias = -0.0004; scene.add(key);
const rim = new THREE.PointLight(0xffffff, 120, 40); rim.position.set(-7, 4, -5); scene.add(rim);
const fill = new THREE.PointLight(0xffffff, 70, 40); fill.position.set(8, 3, -4); scene.add(fill);
const lamp = new THREE.SpotLight(0xfff0c8, 0, 30, 0.5, 0.7, 1.4); lamp.position.set(0, 9, 2); scene.add(lamp, lamp.target);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ opacity: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

// ───────── the Mochi ─────────
// Body: a dome that flares into a soft base, turned on a lathe.
const profile = [new THREE.Vector2(0, 0), new THREE.Vector2(0.9, 0), new THREE.Vector2(0.99, 0.05)];
for (let k = 2; k <= 40; k++) {
  const t = k / 40, y = t * 1.85;
  const r = t < 0.62 ? 0.6 + 0.4 * Math.pow(1 - t / 0.62, 1.7) : 0.6 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.62) / 0.38, 2)));
  profile.push(new THREE.Vector2(r, y));
}
const bodyGeometry = new THREE.LatheGeometry(profile, 64);
const ball = new THREE.SphereGeometry(1, 32, 24);
const archGeometry = new THREE.TorusGeometry(0.075, 0.024, 10, 20, Math.PI);
const ink = new THREE.MeshBasicMaterial({ color: 0x101014 }), glint = new THREE.MeshBasicMaterial({ color: 0xffffff });
const flat = (hex, extra = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5, ...extra });

function topFor(kind, material) {
  const g = new THREE.Group();
  const at = (mesh, x, y, z, s = 1) => { mesh.position.set(x, y, z); if (Array.isArray(s)) mesh.scale.set(...s); else mesh.scale.setScalar(s); mesh.castShadow = true; g.add(mesh); return mesh; };
  const cone = (r, h, m) => new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), m);
  if (kind === "bear") { at(new THREE.Mesh(ball, material), -0.4, 1.7, 0, 0.21); at(new THREE.Mesh(ball, material), 0.4, 1.7, 0, 0.21); }
  if (kind === "cat") { at(cone(0.2, 0.42, material), -0.33, 1.74, 0).rotation.z = 0.32; at(cone(0.2, 0.42, material), 0.33, 1.74, 0).rotation.z = -0.32; }
  if (kind === "antenna") { at(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42), flat(0x888888)), 0, 2.02, 0); at(new THREE.Mesh(ball, flat(0xff5a4d, { emissive: 0xff5a4d, emissiveIntensity: 0.6 })), 0, 2.28, 0, 0.1); }
  if (kind === "sprout") { const leaf = flat(0x35c873); at(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.3), leaf), 0, 1.96, 0); at(new THREE.Mesh(ball, leaf), -0.15, 2.14, 0, [0.17, 0.05, 0.1]); at(new THREE.Mesh(ball, leaf), 0.15, 2.16, 0, [0.17, 0.05, 0.1]); }
  return g;
}

// root: where it stands (timeline) › act: what the scene makes it do (timeline) › live: what happens on its own (hops, breathing)
function createMochi(look) {
  const material = new THREE.MeshPhysicalMaterial({ color: look.hex, roughness: 0.48, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color(look.hex).lerp(new THREE.Color(0xffffff), 0.5), clearcoat: 0.22, clearcoatRoughness: 0.5, transparent: true });
  const rootGroup = new THREE.Group(), act = new THREE.Group(), live = new THREE.Group(), breath = new THREE.Group();
  rootGroup.add(act); act.add(live); live.add(breath);
  const body = new THREE.Mesh(bodyGeometry, material); body.castShadow = true; body.receiveShadow = true; breath.add(body);
  const hands = [-1, 1].map((side) => { const hand = new THREE.Mesh(ball, material); hand.position.set(side * 0.5, 0.3, 0.74); hand.scale.set(0.25, 0.3, 0.2); hand.castShadow = true; breath.add(hand); return hand; });
  const eyes = new THREE.Group(); eyes.position.set(0, 1.3, 0.555); breath.add(eyes);
  // Happy eyes: two little arches that take over when the eyes close in a smile.
  const smile = new THREE.Group(); smile.position.copy(eyes.position); smile.visible = false; breath.add(smile);
  for (const side of [-1, 1]) { const arch = new THREE.Mesh(archGeometry, ink); arch.position.set(side * 0.19, -0.02, 0.01); arch.rotation.y = side * 0.3; smile.add(arch); }
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(ball, ink); eye.position.x = side * 0.19; eye.scale.set(0.085, 0.13, 0.04); eye.rotation.y = side * 0.3; eyes.add(eye);
    const shine = new THREE.Mesh(ball, glint); shine.position.set(side * 0.19 - 0.025, 0.045, 0.04); shine.scale.setScalar(0.022); eyes.add(shine);
  }
  breath.add(topFor(look.top, material));
  scene.add(rootGroup);
  const m = { root: rootGroup, act, live, breath, eyes, smile, hands, material, look, blink: 1 + Math.random() * 4 };
  if (!calm) animate(breath, { scaleY: [1, 1.03], scaleX: [1, 0.988], scaleZ: [1, 0.988], duration: 1700 + Math.random() * 500, loop: true, alternate: true, ease: "inOutSine" });
  return m;
}
const mochi = createMochi({ hex: 0xf4f4f2, top: "none" });
const helpers = [{ hex: 0x2a92fe, top: "antenna" }, { hex: 0xff781c, top: "cat" }, { hex: 0x00c972, top: "sprout" }, { hex: 0xa97efe, top: "bear" }].map(createMochi);
const everyone = [mochi, ...helpers];

/** A hop that is not tied to the scroll: up, down, squash, wobble back. */
function hop(m, height = 0.9) {
  if (calm) return;
  const settle = { duration: 560, ease: "outElastic(1, .42)" };
  animate(m.live, {
    y: [{ to: height, duration: 230, ease: "out(2.4)" }, { to: 0, duration: 210, ease: "in(2.4)" }],
    scaleY: [{ to: 1.1, duration: 230 }, { to: 1.04, duration: 210 }, { to: 0.76, duration: 80 }, { to: 1, ...settle }],
    scaleX: [{ to: 0.95, duration: 230 }, { to: 0.98, duration: 210 }, { to: 1.16, duration: 80 }, { to: 1, ...settle }],
    scaleZ: [{ to: 0.95, duration: 230 }, { to: 0.98, duration: 210 }, { to: 1.16, duration: 80 }, { to: 1, ...settle }],
  });
}

// ───────── props ─────────
// Cards: a label drawn on a 2D canvas and used as a texture, so the type is the page's own typeface.
function card(title, { dark = true, big = false, meta = "", icon = "", bubble = false } = {}) {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  const size = big ? 150 : 46, padX = big ? 44 : 34, h = big ? 210 : meta ? 148 : 108, shade = 30; // shade: room around the card for its shadow
  const font = `${big ? 800 : 500} ${size}px Geist, system-ui, sans-serif`, small = '500 24px "Geist Mono", ui-monospace, monospace';
  const mark = icon ? 62 : 0; // a round checkbox in front of the title
  g.font = font; let w = g.measureText(title).width;
  if (meta) { g.font = small; g.letterSpacing = "2px"; w = Math.max(w, g.measureText(meta.toUpperCase()).width); }
  c.width = Math.ceil(w + padX * 2 + mark + shade * 2); c.height = h + shade * 2;
  const ink = dark ? "#f5f5f5" : "#111114", paper = dark ? "#17171c" : "#fbfaf7";
  const radius = big ? 52 : bubble ? 50 : 24;
  g.shadowColor = "rgba(0,0,0,.28)"; g.shadowBlur = 22; g.shadowOffsetY = 8;
  g.fillStyle = paper; g.beginPath(); g.roundRect(shade, shade, c.width - shade * 2, h, bubble ? [radius, radius, radius, 12] : radius); g.fill();
  g.shadowColor = "transparent";
  g.strokeStyle = dark ? "rgba(255,255,255,.14)" : "rgba(17,17,20,.12)"; g.lineWidth = 2; g.stroke();
  const x = shade + padX, mid = shade + h / 2;
  if (icon) {
    g.beginPath(); g.arc(x + 20, mid, 19, 0, Math.PI * 2);
    if (icon === "done") { g.fillStyle = "#00a35c"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 4.5; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(x + 11, mid + 1); g.lineTo(x + 18, mid + 8); g.lineTo(x + 30, mid - 7); g.stroke(); }
    else { g.strokeStyle = dark ? "rgba(255,255,255,.5)" : "rgba(17,17,20,.4)"; g.lineWidth = 3; g.stroke(); }
  }
  g.fillStyle = ink; g.textBaseline = "middle";
  if (meta) { g.font = small; g.letterSpacing = "2px"; g.globalAlpha = 0.55; g.fillText(meta.toUpperCase(), x + mark, shade + 44); g.globalAlpha = 1; g.letterSpacing = "0px"; }
  g.font = font; g.fillText(title, x + mark, meta ? shade + 98 : mid + size * 0.06);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const height = (big ? 0.9 : meta ? 0.62 : 0.45) * c.height / h;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(height * c.width / c.height, height), new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false }));
  mesh.renderOrder = 5; scene.add(mesh);
  return mesh;
}
const jobCards = T.jobs.map((text) => card(text, { icon: "todo" }));
const doneCard = card(T.done, { dark: false, icon: "done" });
const planCards = T.plan.map(([when, what]) => card(what, { dark: false, meta: when }));
const priceCard = card(T.price, { big: true });
const licenceCard = card("Apache-2.0"); licenceCard.material.depthTest = false; // it sits inside the Mochi and shows through it
const helloCard = card(T.hello, { bubble: true });
// The app icon as a tile the Mochi can stand next to.
const iconMap = new THREE.TextureLoader().load(new URL("app-icon.png", import.meta.url).href); iconMap.colorSpace = THREE.SRGBColorSpace; iconMap.anisotropy = 8;
const iconTile = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: iconMap, transparent: true, toneMapped: false })); iconTile.renderOrder = 5; scene.add(iconTile);
const allCards = [...jobCards, doneCard, ...planCards, priceCard, licenceCard, helloCard, iconTile];

const box = new THREE.Group();
const boxSize = [2.7, 2.9, 2.7], boxShape = new THREE.BoxGeometry(...boxSize);
box.add(new THREE.Mesh(boxShape, new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })));
box.add(new THREE.LineSegments(new THREE.EdgesGeometry(boxShape), new THREE.LineBasicMaterial({ color: 0x111114, transparent: true, opacity: 0.9 })));
scene.add(box);
const ring = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.045, 14, 120), new THREE.MeshBasicMaterial({ color: 0x111114 })); scene.add(ring);

// Stars for the night room.
const starLayer = $("#stars");
for (let i = 0; i < 70; i++) { const s = document.createElement("i"); s.style.left = Math.random() * 100 + "%"; s.style.top = Math.random() * 62 + "%"; s.style.scale = 0.5 + Math.random() * 1.1; starLayer.append(s); }
if (!calm) animate("#stars i", { opacity: [1, 0.15], duration: () => 900 + Math.random() * 1600, delay: () => Math.random() * 2000, loop: true, alternate: true, ease: "inOutSine" });

// The blob behind the Mochi: one path, twelve points; every room has its own outline and colour.
const blobShape = $("#blob-shape"), blobMove = $("#blob-move"), wipeMove = $("#wipe-move"), wipeShape = $("#wipe-shape");
function outline(radii) {
  const n = radii.length, pts = radii.map((r, i) => { const a = (i / n) * TAU - Math.PI / 2; return [Math.cos(a) * r * 100, Math.sin(a) * r * 100]; });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f = (p) => p[0].toFixed(1) + " " + p[1].toFixed(1);
  let d = "M" + f(mid(pts[n - 1], pts[0]));
  for (let i = 0; i < n; i++) d += " Q" + f(pts[i]) + " " + f(mid(pts[i], pts[(i + 1) % n]));
  return d + " Z";
}
const R = 1.035; // a twelve-point curve of radius 1 reads a little small
const SHAPES = {
  circle: outline(Array(12).fill(R)),
  soft: outline([1.1, 0.95, 1.14, 0.98, 1.05, 0.92, 1.12, 1.0, 1.04, 0.93, 1.13, 0.97]),
  flower: outline([1.16, 0.9, 1.16, 0.9, 1.16, 0.9, 1.16, 0.9, 1.16, 0.9, 1.16, 0.9]),
  wobble: outline([1.0, 1.12, 0.94, 1.08, 1.15, 0.96, 1.02, 1.13, 0.92, 1.07, 1.14, 0.95]),
  square: outline([1.18, 0.98, 0.98, 1.18, 0.98, 0.98, 1.18, 0.98, 0.98, 1.18, 0.98, 0.98].map((v, i, a) => a[(i + 10) % 12])),
};
if (!calm) animate("#blob-turn", { rotate: 360, duration: 110000, loop: true, ease: "linear" });

// ───────── the rooms ─────────
const PAPER = "#f5f5f5", INK = "#111114";
const HOW_STEPS = [0.3, 0.56]; // where the second and the third step of "how it works" begin, as a share of the chapter
// m: where the Mochi stands [x, z, size, turn°] on wide screens · n: size on phones (0 = off stage; there it always stands in the middle)
// sy: how far the stage sits below the middle of the screen · bs / ox / oy: blob size and its offset from the Mochi
const ROOMS = {
  hero:    { bg: "#f4efe6", fg: INK,   blob: "#ff781c", shape: "circle", m: [0, 1.0, 1.2, 0],      n: 0.82, sy: 0.22,  nsy: 0.33,  bs: 1.12, nb: { s: 0.86, ox: 0, oy: 0 } },
  jobs:    { bg: "#e6efff", fg: INK,   blob: "#2a92fe", shape: "soft",   m: [2.6, 0.6, 1.25, -18],   n: 0.88, sy: 0.05, nsy: 0.34, bs: 0.92, cam: [0.9, 0, 0.88], rx: -9, ncam: [1.0, 1.08] },
  helpers: { bg: "#121216", fg: PAPER, blob: "#6b46d6", shape: "flower", m: [-2.3, 0.6, 1.15, 12],    n: 0.78,  sy: 0.05, nsy: 0.28, bs: 1.08, dark: 1, cam: [1.7, 0, 1], ncam: [2.3, 1.2] },
  night:   { bg: "#0b1030", fg: PAPER, blob: "#f4f1e4", shape: "circle", m: [3.3, 0, 0.72, -14],   n: 0.66, sy: 0.05, nsy: 0.3, bs: 0.62, ox: 0.05, oy: -0.42, nb: { s: 0.36, ox: 0.3, oy: -0.3 }, night: 1, dark: 1, cam: [1.6, 0, 1.12], ncam: [1.6, 1.25] },
  phone:   { bg: "#ffdcec", fg: INK,   blob: "#ff5eb1", shape: "wobble", m: [0.5, 1.0, 0.78, 24],  n: 0,    sy: 0.08, nsy: 0.25, bs: 0.7 },
  safe:    { bg: "#dcf6e8", fg: INK,   blob: "#00c972", shape: "square", m: [-2.3, 0, 1.05, 30],    n: 0.42,    sy: 0.05, nsy: 0.34, bs: 0.92, cam: [3.4, 26, 1], ncam: [3.0, 1.2] },
  values:  { bg: "#fff0d2", fg: INK,   blob: "#ffaf38", shape: "flower", m: [3.2, 0.3, 1.3, -12],  n: 0.95,  sy: 0.06, nsy: 0.27, bs: 0.95, cam: [2.3, -8, 0.95] },
  how:     { bg: "#f4efe6", fg: INK,   blob: "#2a92fe", shape: "soft",   m: [3.0, 0.2, 1.15, -14],  n: 0.7,    sy: 0.05,  nsy: 0.35, bs: 0.95 },
  faq:     { bg: "#f4efe6", fg: INK,   blob: "#ffaf38", shape: "circle", m: [5.0, 0.6, 1.5, -34],    n: 0,    sy: 0.05, nsy: 0.25, bs: 1.15, cam: [2.0, 0, 1], rz: 13 },
  final:   { bg: "#111114", fg: PAPER, blob: "#ff781c", shape: "circle", m: [0, 1.0, 1.1, 0],      n: 1.0,  sy: 0.2, nsy: 0.1,  bs: 1.15, dark: 1, cam: [1.5, 0, 0.95] },
};
// The five promises: each has its own room colours inside the values chapter.
const PROMISE_ROOMS = [
  { bg: "#fff0d2", blob: "#ffaf38", shape: "flower" },
  { bg: "#dff5f2", blob: "#1cc3b0", shape: "soft" },
  { bg: "#ffe6d8", blob: "#ff781c", shape: "wobble" },
  { bg: "#ffe0e4", blob: "#ff3e51", shape: "circle" },
  { bg: "#ebe3ff", blob: "#a97efe", shape: "flower" },
];

// Things the timeline moves that are not three.js objects.
const theme = { bg: ROOMS.hero.bg, fg: ROOMS.hero.fg, blob: ROOMS.hero.blob };
const view = { sy: 0.22, far: 1, h: 2.3, orbit: 0 };
const blob = { s: 1, ox: 0, oy: 0, intro: calm ? 1 : 0 };
const fx = { stars: 0, tags: 0, wave: 0 };
const face = { open: 1, lx: 0, ly: 0 }; // eyes: 1 = normal, below = a happy squint, above = wide; lx / ly = where they look (-1…1), 0 = at the pointer
const wipe = { s: 0, color: ROOMS.hero.bg }; // the next room, growing as a circle from the Mochi

// ───────── the timeline ─────────
let tl = null, starts = [], lengths = [], vh = 1;
const blobIn = (r) => (narrow() && r.nb) || { s: r.bs, ox: r.ox ?? 0, oy: r.oy ?? 0 };
const pose = (key) => {
  const r = ROOMS[key], w = !narrow(), c = r.cam ?? [2.3, 0, 1];
  return w ? { x: r.m[0], z: r.m[1], s: r.m[2], ry: r.m[3], sy: r.sy, h: c[0], orbit: c[1], far: c[2], rx: r.rx ?? 0, rz: r.rz ?? 0 }
    : { x: 0, z: 0, s: r.n, ry: 0, sy: r.nsy, h: (r.ncam ?? [2.3, 1.2])[0], orbit: 0, far: (r.ncam ?? [2.3, 1.2])[1], rx: r.rx ?? 0, rz: 0 }; // phones: the Mochi stays in the middle, each room has its own shot
};

function resetStage() {
  const p = pose("hero");
  utils.set(mochi.root, { x: p.x, y: 0, z: p.z, scale: p.s, rotateY: p.ry, rotateZ: 0 });
  everyone.forEach((m) => { utils.set(m.act, { x: 0, y: 0, z: 0, scaleX: 1, scaleY: 1, scaleZ: 1, rotateX: 0, rotateY: 0, rotateZ: 0 }); });
  helpers.forEach((h) => utils.set(h.root, { x: 0, y: 0, z: 0, scale: 0, rotateY: 0 }));
  utils.set(mochi.material, { opacity: 1 });
  utils.set(allCards, { x: 0, y: 1, z: 0, scale: 0, rotateZ: 0 });
  utils.set(box, { x: 0, y: 16, z: 0, scale: 0 });
  utils.set(ring, { x: 0, y: 1, z: 0, scale: 0, rotateX: 78 });
  utils.set(hemi, { intensity: 1.05 }); utils.set(key, { intensity: 2.5 }); utils.set(lamp, { intensity: 0 });
  utils.set(floor.material, { opacity: 0.2 });
  Object.assign(theme, { bg: ROOMS.hero.bg, fg: ROOMS.hero.fg, blob: ROOMS.hero.blob });
  Object.assign(view, { sy: p.sy, far: p.far, h: p.h, orbit: p.orbit });
  Object.assign(blob, blobIn(ROOMS.hero));
  Object.assign(fx, { stars: 0, tags: 0, wave: 0 }); Object.assign(wipe, { s: 0, color: ROOMS.hero.bg }); Object.assign(face, { open: 1, lx: 0, ly: 0 });
  blobShape.setAttribute("d", SHAPES.circle);
}

function build() {
  if (tl) tl.cancel();
  resetStage();
  vh = innerHeight;
  starts = chapters.map((c) => c.offsetTop / vh * 1000);
  lengths = chapters.map((c) => c.offsetHeight / vh * 1000);
  const wide = !narrow(), spread = wide ? 1 : 0.5, cardSize = wide ? 0.9 : 0.6;
  const edge = Math.tan(THREE.MathUtils.degToRad(16)) * 13 * (wide ? 1 : 1.15) * camera.aspect; // half the width of the stage at the Mochi
  const T0 = (key) => starts[idx(key)];
  const P = (key, f) => T0(key) + f * Math.max(1, lengths[idx(key)] - 1000); // f: 0…1 while the chapter is pinned
  tl = createTimeline({ autoplay: false, defaults: { ease: "inOut(3)", duration: 700 } });

  const onStage = (c, x, size = cardSize) => { const reach = edge - c.geometry.parameters.width * size / 2 - 0.2; return clamp(x, -reach, reach); }; // keep a whole card on screen
  const inFrame = (x, half) => clamp(x, -edge + half, edge - half);

  // Small moves the Mochi makes on stage.
  const squash = (m, at, amount = 0.2, length = 260) => tl.add(m.act, {
    scaleY: [{ to: 1 - amount, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
    scaleX: [{ to: 1 + amount * 0.7, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
    scaleZ: [{ to: 1 + amount * 0.7, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
  }, at);
  const arc = (m, at, length, height) => { tl.add(m.act, { y: [{ to: height, duration: length / 2, ease: "out(2)" }, { to: 0, duration: length / 2, ease: "in(2)" }] }, at); squash(m, at + length, 0.22); };

  // The face. Tweens of one property have to be added in the order they happen, so every chapter block below keeps to time order.
  const eyes = (at, open, length = 150) => tl.add(face, { open, duration: length, ease: "out(3)" }, at);
  const look = (at, lx, ly, length = 220) => tl.add(face, { lx, ly, duration: length, ease: "out(3)" }, at);
  const wiggle = (at, length = 480) => tl.add(mochi.root, { rotateZ: [7, -7, 5, 0].map((to) => ({ to, duration: length / 4, ease: "inOut(2)" })) }, at);

  // Walking from room to room: while the next chapter's text scrolls in, the Mochi hops over and the room changes colour.
  let shape = SHAPES.circle;
  // A room never fades into the next one (that goes through mud): the new colour opens as a circle behind the Mochi.
  const changeRoom = (at, room, length = 450) => {
    tl.add(wipe, { color: room.bg, duration: 1, ease: "linear" }, at);
    tl.add(wipe, { s: [0, 1], duration: length, ease: "inOut(2)" }, at + 1);
    tl.add(theme, { fg: room.fg ?? INK, duration: 1, ease: "linear" }, at + length * 0.45);
    tl.add(theme, { bg: room.bg, duration: 1, ease: "linear" }, at + length + 1);
    tl.add(wipe, { s: 0, duration: 1, ease: "linear" }, at + length + 2);
    tl.add(theme, { blob: room.blob, duration: length, ease: "linear" }, at);
    tl.add(blobShape, { d: [shape, SHAPES[room.shape]], duration: length + 250, ease: "inOut(2)" }, at);
    shape = SHAPES[room.shape];
  };
  KEYS.forEach((k, i) => {
    if (i === 0) return;
    const room = ROOMS[k], p = pose(k), before = pose(KEYS[i - 1]), at = starts[i] - 900, length = 750;
    tl.add(mochi.root, { x: p.x, z: p.z, scale: p.s, rotateY: p.ry, duration: length }, at);
    if (p.s > 0 && before.s > 0) arc(mochi, at, length, Math.abs(p.x - before.x) > 2 ? 1.5 : 0.6);
    tl.add(view, { sy: p.sy, far: p.far, h: p.h, orbit: p.orbit, duration: length }, at);
    tl.add(mochi.act, { rotateX: p.rx, rotateZ: p.rz, duration: length }, at); // the pose of this room: looking up, leaning in
    { const b = blobIn(room); tl.add(blob, { s: p.s > 0 ? b.s : 0, ox: b.ox, oy: b.oy, duration: length }, at); }
    changeRoom(at + 120, room, 520);
    tl.add(hemi, { intensity: room.night ? 0.2 : 1.05, duration: length }, at);
    tl.add(key, { intensity: room.night ? 0.3 : 2.5, duration: length }, at);
    tl.add(lamp, { intensity: room.night ? 330 : 0, duration: length }, at);
    tl.add(floor.material, { opacity: room.dark ? 0.5 : 0.2, duration: length }, at);
    tl.add(fx, { stars: room.night ? 1 : 0, duration: length }, at);
    // Tweens of one property have to be added in the order they happen, so the promise rooms come right here.
    if (k === "values") PROMISE_ROOMS.forEach((r, j) => { if (j) changeRoom(P("values", j / 5) - 200, r, 380); });
  });

  // 1 · every job: five tasks float in around the Mochi, and it takes them one by one.
  {
    const p = pose("jobs"), mouth = { x: p.x, y: 1.05 * p.s, z: p.z + 0.5 };
    const from = [[-1, 10], [9, 7], [-3, -4], [9, 1], [2, 11]], top = 1.85 * p.s, row = wide ? 0.52 : 0.6 * cardSize;
    eyes(T0("jobs") - 320, 1.28); look(T0("jobs") - 320, -0.5, 1);
    const jobSize = wide ? 0.7 : cardSize;
    jobCards.forEach((c, j) => {
      const half = c.geometry.parameters.width * jobSize / 2, reach = edge * (wide ? p.far : 1) - half - (wide ? 0.55 : 0.2);
      // A cloud of tasks over its head: two columns, three rows, clear of the text beside it.
      const w = wide
        ? { x: clamp(Math.max(j === 4 ? p.x - 0.2 : p.x + (j % 2 ? 0.08 + half : -0.08 - half), 0.25 + half), -reach, reach), y: top + 0.42 + Math.floor(j / 2) * row, z: p.z + (j % 2 ? 0.3 : -0.3) }
        : { x: clamp(j === 4 ? 0 : (j % 2 ? 1.02 : -1.02), -reach, reach), y: top + 0.25 + Math.floor(j / 2) * row * 0.85, z: p.z + 0.3 }; // two columns, three rows
      const tilt = (j % 2 ? 1 : -1) * 1.2, come = T0("jobs") - 320 + j * 100, eat = T0("jobs") + 850 + j * 270;
      tl.add(c, { x: [p.x + from[j][0], w.x], y: [from[j][1], w.y], z: [w.z, w.z], scale: [0, jobSize], rotateZ: [tilt * 6, tilt], duration: 480, ease: "out(3)" }, come);
      tl.add(c, { x: mouth.x, y: mouth.y, z: mouth.z, scale: 0, rotateZ: tilt * -8, duration: 240, ease: "in(2.4)" }, eat);
      squash(mochi, eat + 215, 0.16, 240);
      eyes(eat + 190, 0.3, 60); eyes(eat + 290, j === 4 ? 0.3 : 1.15, 110);
    });
    look(T0("jobs") + 2190, 0, 0); wiggle(T0("jobs") + 2200, 400); eyes(T0("jobs") + 2620, 1, 150);
  }

  // 2 · helpers: three pop out of the Mochi, work, and go back in; then the result comes out.
  {
    const p = pose("helpers"), spots = wide ? [[-1.85, -1.1], [2.0, -1.2], [1.2, 1.5]] : [[-1.3, -0.9], [1.3, -0.9], [0, 1.5]], sizes = wide ? [0.74, 0.74, 0.5] : [0.42, 0.42, 0.42], t0 = T0("helpers");
    squash(mochi, t0 + 40, 0.16, 420);
    eyes(t0 + 20, 0.35, 100); eyes(t0 + 230, 1.3, 100); eyes(t0 + 900, 1, 150); eyes(t0 + 2610, 0.3, 100); eyes(t0 + 2810, 1, 90);
    look(t0 + 420, -1, 0); look(t0 + 680, 1, 0, 260); look(t0 + 950, 0, 0);
    helpers.slice(0, 3).forEach((h, j) => {
      const size = sizes[j], out = t0 + 220 + j * 140, back = t0 + 1950 + j * 170, hx = inFrame(p.x + spots[j][0], size * 1.25), hz = p.z + spots[j][1];
      tl.add(h.root, { x: [p.x, hx], z: [p.z, hz], scale: [0, size], rotateY: [-360, (p.x - hx) * 7], duration: 560, ease: "out(3)" }, out);
      arc(h, out, 560, 1.7);
      for (let n = 0; n < 2; n++) arc(h, t0 + 1000 + n * 430 + j * 110, 300, 0.75); // working
      tl.add(h.root, { x: p.x, z: p.z, scale: 0, rotateY: 360, duration: 480, ease: "in(2.4)" }, back);
      tl.add(h.act, { y: [{ to: 1.5, duration: 240, ease: "out(2)" }, { to: 0.6, duration: 240, ease: "in(2)" }] }, back);
      squash(mochi, back + 440, 0.18, 320);
    });
    tl.add(fx, { tags: [0, 1], duration: 10, ease: "linear" }, t0 + 760);
    tl.add(fx, { tags: 0, duration: 10, ease: "linear" }, t0 + 1900);
    const top = { x: onStage(doneCard, p.x), y: 2.75 * p.s, z: p.z };
    tl.add(doneCard, { x: [top.x, top.x], y: [1.2, top.y], z: [top.z, top.z], scale: [0, cardSize], rotateZ: [-6, 0], duration: 420, ease: "outBack(2)" }, t0 + 2560);
    tl.add(doneCard, { scale: 0, y: top.y + 1, duration: 300 }, T0("night") - 880);
  }

  // 3 · on a schedule: night, a lamp, and two fixed times that come up.
  {
    const p = pose("night"), at = [[-2.6, 2.75], [-2.6, 1.95]];
    eyes(T0("night") - 700, 0.5, 300);
    planCards.forEach((c, j) => {
      const when = T0("night") + 380 + j * 620, half = c.geometry.parameters.width * cardSize / 2, x = wide ? Math.max(onStage(c, p.x + at[j][0]), 0.3 + half) : onStage(c, 0), y = wide ? at[j][1] : 2.3 + j * 0.75;
      tl.add(c, { x: [x, x], y: [y - 1.2, y], z: [p.z, p.z], scale: [0, cardSize], rotateZ: [5, 0], duration: 420, ease: "outBack(2)" }, when);
      arc(mochi, when + 120, 320, 0.7);
      eyes(when, 1.28, 100); eyes(when + 380, 0.5, 200); look(when, wide ? -1 : 0, wide ? 0.3 : 1); look(when + 380, 0, 0);
      tl.add(c, { scale: 0, y: y + 1, duration: 300 }, T0("phone") - 880);
    });
    eyes(T0("phone") - 860, 1, 200);
    if (wide) { look(T0("phone") - 500, 1, 0.2, 300); look(T0("safe") - 860, 0, 0); } // it watches the phone
    tl.add(lamp.position, { x: p.x, duration: 10 }, T0("night") - 900);
    tl.add(lamp.target.position, { x: p.x, duration: 10 }, T0("night") - 900);
  }

  // 5 · safe: a glass box comes down around the Mochi and lifts off again.
  {
    const p = pose("safe"), size = p.s;
    tl.add(box, { x: [p.x, p.x], z: [p.z, p.z], scale: [size, size], y: [15, boxSize[1] / 2 * size], duration: 900, ease: "outBounce" }, T0("safe") + 80);
    squash(mochi, T0("safe") + 410, 0.2, 400);
    eyes(T0("safe") + 80, 1.3, 100); eyes(T0("safe") + 400, 0.3, 80); eyes(T0("safe") + 820, 1, 220);
    look(T0("safe") + 80, 0, 1); look(T0("safe") + 820, 0, 0);
    tl.add(box, { y: 16, duration: 600, ease: "in(3)" }, T0("values") - 900);
    tl.add(box, { scale: 0, duration: 10 }, T0("values") - 290);
  }

  // 6 · five promises, one after the other, each in its own room.
  {
    const p = pose("values"), part = (j, plus = 0) => P("values", j / 5) + plus, above = { x: p.x, y: 2.85 * p.s, z: p.z };
    for (let j = 1; j < 5; j++) arc(mochi, part(j) - 120, 320, 0.9);
    eyes(part(0, 130), 0.3, 100); eyes(part(0, 520), 1, 150);
    look(part(3, 110), 0, -0.9); look(part(3, 720), 0, 0); look(part(4, 90), -1, 0); look(part(4, 420), 1, 0, 260); look(part(4, 700), 0, 0);
    eyes(part(4, 700), 0.3, 100); eyes(T0("how") - 880, 1, 150);
    // Free: the price.
    tl.add(priceCard, { x: [above.x, above.x], z: [above.z, above.z], y: [1.4, above.y], scale: [0, wide ? 1 : 0.7], rotateZ: [10, -3], duration: 420, ease: "outBack(2.2)" }, part(0, 130));
    tl.add(priceCard, { scale: 0, y: above.y + 1.2, duration: 260 }, part(1) - 260);
    // Open: you can see inside.
    tl.add(mochi.material, { opacity: 0.3, duration: 380 }, part(1, 110));
    tl.add(licenceCard, { x: [p.x, p.x], y: [0.95 * p.s, 0.95 * p.s], z: [p.z, p.z], scale: [0, 0.72 * p.s], rotateZ: [-10, -3], duration: 380, ease: "outBack(2)" }, part(1, 170));
    tl.add(licenceCard, { scale: 0, duration: 220 }, part(2) - 300);
    tl.add(mochi.material, { opacity: 1, duration: 260 }, part(2) - 280);
    // Dead simple: a turn on the spot.
    tl.add(mochi.act, { rotateY: 360, duration: 620, ease: "inOut(2.5)" }, part(2, 150));
    // Yours stays yours: a ring that keeps it together.
    tl.add(ring, { x: [p.x, p.x], z: [p.z, p.z], y: [0.62 * p.s, 0.62 * p.s], scale: [0, p.s * 1.08], rotateX: [20, 64], duration: 520, ease: "outBack(1.6)" }, part(3, 110));
    tl.add(ring, { scale: 0, duration: 260 }, part(4) - 280);
    // Community first: the helpers come and stand around.
    const circle = wide ? [[-2.3, -0.9], [-0.95, -2.0], [0.95, -2.0], [2.3, -0.9]] : [[-1.8, -0.6], [-0.7, -1.8], [0.7, -1.8], [1.8, -0.6]];
    helpers.forEach((h, j) => {
      const at = part(4, 90) + j * 110, hx = inFrame(p.x + circle[j][0], 0.75), hz = p.z + circle[j][1];
      tl.add(h.root, { x: [hx, hx], z: [hz - 3, hz], scale: [0, wide ? 0.62 : 0.5], rotateY: [200, -circle[j][0] * 9 + p.ry], duration: 520, ease: "out(3)" }, at);
      arc(h, at, 520, 1.3);
      arc(h, part(4, 560) + j * 90, 300, 0.8);
      tl.add(h.root, { scale: 0, z: hz - 3, duration: 420, ease: "in(2)" }, T0("how") - 900 + j * 50);
    });
  }

  // 7 · how it works, acted out: the app arrives, you say hello, the first task gets done. It is the Miller quote again.
  {
    const p = pose("how"), t0 = T0("how"), span = Math.max(1, lengths[idx("how")] - 1000), side = wide ? -1.95 : -1.35, up = 1.85 * p.s;
    const first = jobCards[0], beside = { x: p.x + side, y: 0.7 * p.s, z: p.z + 0.5 }, above = { y: up + 0.7 };
    // Download.
    tl.add(iconTile, { x: [beside.x, beside.x], z: [beside.z, beside.z], y: [9, beside.y], scale: [p.s * 0.8, p.s * 0.8], rotateZ: [-30, -6], duration: 520, ease: "outBounce" }, t0 + 40);
    eyes(t0 + 40, 1.28, 100); look(t0 + 40, -1, 1); look(t0 + 380, -1, -0.4); eyes(t0 + 420, 0.3, 90);
    arc(mochi, t0 + 400, 300, 0.8);
    // Say hello.
    const s2 = t0 + span * HOW_STEPS[0], third = span * (HOW_STEPS[1] - HOW_STEPS[0]);
    tl.add(iconTile, { scale: 0, rotateZ: 40, duration: 260, ease: "in(2)" }, s2 - 40);
    tl.add(helloCard, { x: [p.x - 9, onStage(helloCard, p.x + (wide ? -1.5 : -0.5))], y: [above.y + 1, above.y], z: [p.z, p.z], scale: [cardSize, cardSize], rotateZ: [6, 0], duration: 380, ease: "out(3)" }, s2);
    eyes(s2, 1.2, 100); look(s2, -0.8, 0.9); eyes(s2 + 240, 0.3, 90);
    tl.add(fx, { wave: [0, 1], duration: 180, ease: "out(2)" }, s2 + 220);
    tl.add(fx, { wave: 0, duration: 160 }, s2 + third - 130);
    // Go.
    const s3 = t0 + span * HOW_STEPS[1], rest = span * (1 - HOW_STEPS[1]);
    tl.add(helloCard, { scale: 0, y: above.y + 1.2, duration: 220 }, s3 - 100);
    eyes(s3, 1.2, 100); look(s3, wide ? -0.6 : 0, 1);
    tl.add(first, { x: [p.x - 8, onStage(first, p.x + (wide ? -1.4 : 0))], y: [above.y + 2, above.y], z: [p.z + 0.3, p.z + 0.3], scale: [0, cardSize], rotateZ: [8, 0], duration: 300, ease: "out(3)" }, s3 + 10);
    tl.add(first, { x: p.x, y: 1.05 * p.s, z: p.z + 0.5, scale: 0, rotateZ: -30, duration: 200, ease: "in(2.4)" }, s3 + 330);
    squash(mochi, s3 + 510, 0.18, 240);
    eyes(s3 + 500, 0.3, 70); look(s3 + 500, 0, 0);
    tl.add(doneCard, { x: [onStage(doneCard, p.x), onStage(doneCard, p.x)], y: [1.2, above.y], z: [p.z, p.z], scale: [0, cardSize], rotateZ: [-6, 0], duration: 260, ease: "outBack(2)" }, s3 + 560);
    wiggle(s3 + 600, Math.max(80, Math.min(360, rest - 620)));
    tl.add(doneCard, { scale: 0, y: above.y + 1, duration: 280 }, T0("faq") - 880);
    eyes(T0("faq") - 860, 1.15, 200); eyes(T0("final") - 880, 1, 200);
  }

  // 9 · the end: a wave and a happy face.
  tl.add(fx, { wave: [0, 1], duration: 400, ease: "out(2)" }, T0("final") - 420);
  eyes(T0("final") - 320, 0.34, 220);

  tl.seek(time, true);
}

// ───────── tags over the helpers ─────────
const tagLayer = $("#tags"), v3 = new THREE.Vector3();
const names = helpers.slice(0, 3).map((h, i) => { const el = document.createElement("div"); el.className = "tag"; el.innerHTML = `${T.helpers[i]}<small>${T.helper}</small>`; tagLayer.append(el); return el; });
function place(el, m, lift, on) {
  el.classList.toggle("on", on);
  if (!on) return;
  v3.set(m.root.position.x, (m.act.position.y + lift) * m.root.scale.x, m.root.position.z).project(camera);
  const half = el.offsetWidth / 2 + 8;
  el.style.transform = `translate(${clamp((v3.x * 0.5 + 0.5) * width, half, width - half)}px, ${(-v3.y * 0.5 + 0.5) * height}px)`;
}

// Click the Mochi (or a helper) and it hops.
const ray = new THREE.Raycaster(), tap = new THREE.Vector2();
const under = (e) => { tap.set(e.clientX / width * 2 - 1, -(e.clientY / height) * 2 + 1); ray.setFromCamera(tap, camera); const hit = ray.intersectObjects(everyone.filter((m) => m.root.scale.x > 0.05).map((m) => m.root), true)[0]; return hit && everyone.find((c) => { let o = hit.object; while (o && o !== c.root) o = o.parent; return o === c.root; }); };
let hoverAt = 0;
if (hovers) addEventListener("pointermove", (e) => { const now = performance.now(); if (now - hoverAt < 80) return; hoverAt = now; root.classList.toggle("over-mochi", !e.target.closest("a, button, summary") && !!under(e)); }, { passive: true });
addEventListener("click", (e) => {
  if (calm || e.target.closest("a, button, input, summary")) return;
  const m = under(e);
  if (m) hop(m, 1.1);
});

// ───────── frame loop ─────────
let width = 0, height = 0, time = 0, sought = -1, scroll = scrollY, lastScroll = scrollY, lastWidth = 0, clock = performance.now() / 1000, seconds = 0;
function measure() { width = innerWidth; height = innerHeight; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); }
let rebuilding = 0;
function relayout() { measure(); clearTimeout(rebuilding); rebuilding = setTimeout(() => { build(); sought = -1; }, 120); }
addEventListener("resize", relayout); new ResizeObserver(() => { if (Math.abs(document.body.offsetHeight - relayout.h) > 4 || innerWidth !== lastWidth) { relayout.h = document.body.offsetHeight; lastWidth = innerWidth; relayout(); } }).observe(document.body);

const phone = $("#phone"), phoneLines = $$(".phone-chat .msg[data-at]"), typingRow = $("#typing"), phoneSub = $("#phone-sub"), banner = $("#banner");
const howRows = $$("#steps li"); let howStep = -2;
const ownButtons = $$(".own-dl"), dock = $("#dock"), nav = $("#nav");
const promiseRows = $$("#promises .promise"), ticks = $$("#ticks i"), promiseCount = $("#promise-now"); let promiseNow = -1;
const REST = { hero: 0, jobs: 0.3, helpers: 0.42, night: 0.75, phone: 0.9, safe: 0.6, values: 0.12, how: 0.9, faq: 0, final: 0 }; // reduce motion: the one picture of each chapter
const drawn = { bg: "", fg: "", blob: "", wipe: "" };
const aim = new THREE.Vector3(0, 1.1, 0), REST_FACE = { open: 1, lx: 0, ly: 0 };

function showPromise(j) {
  if (j === promiseNow) return; promiseNow = j;
  promiseRows.forEach((row, i) => row.classList.toggle("on", i === j));
  ticks.forEach((tick, i) => tick.classList.toggle("on", i === j));
  if (promiseCount) promiseCount.textContent = j + 1;
  if (calm) return;
  animate($$("[data-lines] i", promiseRows[j]), { y: ["112%", "0%"], duration: 800, ease: "out(4)", delay: stagger(70) });
  animate($(".body", promiseRows[j]), { opacity: [0, 1], y: [22, 0], duration: 700, delay: 160, ease: "out(3)" });
}

function frame() {
  const now = performance.now() / 1000, dt = Math.min(now - clock, 0.05); clock = now; seconds += dt;
  const wide = !narrow();
  // Where we are: 1000 on the timeline is one screen of scrolling. The picture follows the scroll softly.
  scroll = calm ? scrollY : lerp(scroll, scrollY, 1 - Math.pow(0.0006, Math.min(now - (frame.last ?? now), 0.5))); frame.last = now; // real time, so a slow device catches up just as fast
  const line = scrollY / vh * 1000;
  let at = 0; for (let i = starts.length - 1; i >= 0; i--) if (line + 500 >= starts[i]) { at = i; break; }
  const k = KEYS[at], part = clamp((line - starts[at]) / Math.max(1, lengths[at] - 1000));
  const promise = k === "values" ? clamp(Math.floor(part * 5), 0, 4) : at > idx("values") ? 4 : 0;
  time = calm ? starts[at] + (k === "values" ? (promise + 0.6) / 5 : REST[k]) * Math.max(1, lengths[at] - 1000) : scroll / vh * 1000;
  if (Math.abs(time - sought) > 0.02) { tl.seek(time, true); sought = time; }
  showPromise(promise);

  // Room colours.
  for (const key of ["bg", "fg", "blob"]) if (drawn[key] !== theme[key]) { drawn[key] = theme[key]; root.style.setProperty("--" + key, theme[key]); }
  starLayer.style.opacity = fx.stars.toFixed(3);

  // Chrome.
  if (Math.abs(scrollY - lastScroll) > 6) { nav.classList.toggle("hide", scrollY > lastScroll && scrollY > 300); lastScroll = scrollY; }
  const own = ownButtons.some((b) => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < height; });
  dock.classList.toggle("on", at > 0 && !own && k !== "final" && !((k === "phone" || k === "safe") && !wide));

  // Camera: fixed; the stage is shifted on the screen instead, so nothing distorts.
  pointer.sx = calm ? 0 : lerp(pointer.sx, pointer.nx, 0.06); pointer.sy = calm ? 0 : lerp(pointer.sy, pointer.ny, 0.06);
  const orbit = THREE.MathUtils.degToRad(view.orbit) + pointer.sx * 0.06, reachOut = 13 * view.far;
  camera.position.set(Math.sin(orbit) * reachOut, view.h - pointer.sy * 0.45, Math.cos(orbit) * reachOut); camera.lookAt(aim);
  camera.setViewOffset(width, height, 0, -view.sy * height, width, height);

  // The cast: eyes follow the pointer, everyone blinks, and at the very end the Mochi waves.
  everyone.forEach((m) => {
    const f = m === mochi ? face : REST_FACE, free = 1 - Math.min(1, Math.abs(f.lx) + Math.abs(f.ly)); // the pointer only has its attention when nothing on stage does
    m.blink -= dt; if (m.blink < 0) m.blink = 2 + Math.random() * 4;
    const happy = f.open < 0.5; // a smile, not a squint
    m.smile.visible = happy; m.eyes.visible = !happy;
    m.eyes.scale.y = !calm && m.blink < 0.12 ? 0.12 : f.open;
    m.smile.position.x = m.eyes.position.x; m.smile.position.y = m.eyes.position.y;
    m.eyes.position.x = pointer.sx * 0.08 * free + f.lx * 0.085; m.eyes.position.y = 1.3 - pointer.sy * 0.05 * free + f.ly * 0.07;
  });
  const hand = mochi.hands[1], w = fx.wave;
  hand.position.set(0.5 + 0.34 * w, 0.3 + 0.75 * w + Math.sin(seconds * 9) * 0.07 * w, 0.74 - 0.3 * w); hand.rotation.z = Math.sin(seconds * 9) * 0.5 * w;
  ring.rotation.z = seconds * 0.8; ring.visible = ring.scale.x > 0.01; box.visible = box.scale.x > 0.01;

  // The blob sits behind the Mochi wherever it stands.
  v3.set(mochi.root.position.x, 1.0 * mochi.root.scale.x, mochi.root.position.z).project(camera);
  const bx = (v3.x * 0.5 + 0.5) * width + blob.ox * width, by = (-v3.y * 0.5 + 0.5) * height + blob.oy * height;
  const br = Math.min(width, height * 1.15) * 0.34 * blob.s * blob.intro / 100;
  blobMove.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${Math.max(0.0001, br).toFixed(4)})`);
  if (drawn.wipe !== wipe.color) { drawn.wipe = wipe.color; wipeShape.style.fill = wipe.color; }
  wipeMove.setAttribute("transform", `translate(${(bx - blob.ox * width).toFixed(1)} ${(by - blob.oy * height).toFixed(1)}) scale(${Math.max(0.0001, wipe.s * Math.hypot(width, height) * 1.06 / 100).toFixed(4)})`);

  // Tags.
  helpers.slice(0, 3).forEach((h, i) => place(names[i], h, 2.25, fx.tags > 0.5 && k === "helpers" && h.root.scale.x > 0.3));

  // Phone: the chat plays as you scroll, and the Mochi hops when it answers.
  if (k === "phone" || Math.abs(at - idx("phone")) <= 1) {
    const p = at === idx("phone") ? part : at > idx("phone") ? 1 : 0, near = clamp((line - (starts[idx("phone")] - 650)) / 500);
    if (wide) {
      phone.style.opacity = near.toFixed(3);
      phone.style.transform = `perspective(1600px) rotateX(${((1 - near) * 22 + 4 - pointer.sy * 8).toFixed(2)}deg) rotateY(${(-14 + pointer.sx * 16 - (1 - near) * 10).toFixed(2)}deg) rotateZ(${((1 - near) * 5 + 1.5).toFixed(2)}deg)`;
      phone.style.setProperty("--gx", (30 + pointer.sx * 70 + p * 40).toFixed(1) + "%");
    } else { phone.style.opacity = ""; phone.style.transform = ""; }
    let typing = false;
    phoneLines.forEach((row) => {
      const when = +row.dataset.at, on = p >= when, mine = row.classList.contains("me");
      if (on && !row.classList.contains("on") && !mine) hop(mochi, 0.8);
      row.classList.toggle("on", on);
      if (!mine && !on && p >= when - 0.06) typing = true;
    });
    typingRow.classList.toggle("on", typing);
    if (phoneSub.classList.contains("typing-now") !== typing) { phoneSub.textContent = typing ? T.typing : T.online; phoneSub.classList.toggle("typing-now", typing); }
    banner.classList.toggle("on", p >= 0.66);
  }

  // How it works: the three words and the three rows light up one after the other.
  { const h = idx("how"), step = at < h ? -1 : at > h ? 3 : part < HOW_STEPS[0] ? 0 : part < HOW_STEPS[1] ? 1 : 2;
    if (step !== howStep) { howStep = step; howRows.forEach((el, j) => { el.classList.toggle("on", j === step); el.classList.toggle("done", j < step); }); } }

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ───────── start ─────────
measure(); lastWidth = innerWidth; relayout.h = document.body.offsetHeight;
build();
if (!calm) setUpReveals();
renderer.compile(scene, camera);
requestAnimationFrame(frame);
requestAnimationFrame(() => {
  root.classList.add("ready");
  const hero = chapters[0];
  if (calm) return;
  // The Mochi drops in, the blob opens behind it, then the words.
  utils.set(mochi.live, { y: 11 });
  animate(mochi.live, {
    y: { to: 0, duration: 560, ease: "in(2.2)" },
    scaleY: [{ to: 1.16, duration: 560 }, { to: 0.66, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    scaleX: [{ to: 0.92, duration: 560 }, { to: 1.2, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    scaleZ: [{ to: 0.92, duration: 560 }, { to: 1.2, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    delay: 250,
  });
  animate(blob, { intro: [0, 1], duration: 1200, delay: 700, ease: "outElastic(1, .6)" });
  hero.dataset.shown = 1; const words = reveals.get(hero); setTimeout(() => words.restart(), 500);
});
} // stage3D
