// Mochi Squad home page. The top of the page is one pinned stage: a copy of the app window in which one conversation
// plays as you scroll, with the Mochi sitting on the window. An anime.js timeline is sought by the scroll position (so it
// runs backwards as well as forwards); what is not tied to the scroll (hops, text reveals) is played on its own.
// Underneath it is plain HTML: without WebGL, or when this script fails, it stays a still, fully usable page.
import * as THREE from "three";
import { animate, createTimeline, stagger, spring, utils } from "animejs";
import "animejs/adapters/three"; // lets animate() and the timeline take three.js objects directly

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const narrow = () => innerWidth < 900;
const root = document.documentElement;
const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");

// ───────── page chrome ─────────
$$("[data-m]").forEach((el) => { const [hex, top, eyes, extra] = el.dataset.m.split(","); el.innerHTML = Mochi.render({ hex, top, eyes, extra }, { plate: true }); });
$$("[data-lines] > span").forEach((line) => { line.innerHTML = `<i>${line.innerHTML}</i>`; });
$$(".m.h").forEach((block) => { const wrap = document.createElement("div"); wrap.className = "hrows"; wrap.append(...block.children); block.append(wrap); }); // one child, so the block can open by its height
{ const final = $(".final"), spot = document.createElement("div"); spot.id = "final-spot"; final.insertBefore(spot, $(".foot", final)); } // where the Mochi stands at the end

// The hero headline is set to fit: its lines never break, and the widest one fills the column.
// It is measured at the size it has, never blown up first: a line wider than a phone's screen would make the phone
// widen its layout, which fires "resize", which would measure again, without end.
let fittedFor = 0;
function fitHero(again) {
  const h1 = $(".cap-hero h1"); if (!h1) return;
  const column = h1.parentNode.clientWidth; if (!column || (column === fittedFor && again !== true)) return;
  const size = parseFloat(getComputedStyle(h1).fontSize);
  const widest = Math.max(...$$("span > i", h1).map((line) => line.getBoundingClientRect().width));
  if (!widest) return;
  const limit = narrow() ? innerWidth * 0.132 : 136;
  h1.style.fontSize = clamp(size * column / widest, 34, limit).toFixed(1) + "px";
  fittedFor = column;
}
fitHero(); addEventListener("resize", () => fitHero()); document.fonts.ready.then(() => fitHero(true));

const pointer = { nx: 0, ny: 0, sx: 0, sy: 0 };
const hovers = matchMedia("(hover: hover)").matches;
addEventListener("pointermove", (e) => { if (!hovers || e.pointerType === "touch") return; pointer.nx = e.clientX / innerWidth - 0.5; pointer.ny = e.clientY / innerHeight - 0.5; }, { passive: true });

// Buttons lean towards the pointer and spring back.
if (hovers && !calmMotion.matches) $$("[data-magnetic]").forEach((el) => {
  el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); animate(el, { x: (e.clientX - b.left - b.width / 2) * 0.22, y: (e.clientY - b.top - b.height / 2) * 0.3, duration: 300, ease: "out(3)" }); });
  el.addEventListener("pointerleave", () => animate(el, { x: 0, y: 0, ease: spring({ bounce: 0.55, duration: 450 }) }));
});

// The one switch on the safety panel really switches, and the Mochi notices.
$$(".toggle").forEach((t) => t.addEventListener("click", () => { const on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", on); $("span", t).textContent = on ? t.dataset.on : t.dataset.off; dispatchEvent(new CustomEvent("mochi-react", { detail: on })); }));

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

// Text below the film: headline lines rise out of their own line, the rest follows, once per visit from below.
function reveal(scope, play = true) {
  const lines = $$("[data-lines] > span > i", scope), rises = $$(".rise", scope);
  const tl = createTimeline({ autoplay: false });
  if (lines.length) tl.add(lines, { y: ["112%", "0%"], duration: 950, ease: "out(4)", delay: stagger(85) }, 0);
  if (rises.length) tl.add(rises, { opacity: [0, 1], y: [24, 0], duration: 800, ease: "out(3)", delay: stagger(60) }, 160);
  tl.seek(0); if (play) tl.play();
  return tl;
}
function setUpReveals() {
  const waiting = new Map($$(".block, .final").map((el) => [el, reveal(el, false)]));
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    const tl = waiting.get(e.target);
    if (e.isIntersecting) { if (!e.target.dataset.shown) { e.target.dataset.shown = 1; tl.restart(); } }
    else if (e.boundingClientRect.top > 0) { delete e.target.dataset.shown; tl.pause(); tl.seek(0); }
  }), { rootMargin: "0px 0px -22% 0px" });
  waiting.forEach((_, el) => seen.observe(el));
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

// ───────── renderer and camera ─────────
// The camera is orthographic and one unit is one CSS pixel, so the Mochi can stand exactly on the edge of an HTML element.
const canvas = $("#stage");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
window.MOCHI_3D = true; // tells the head script that the stage started
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -4000, 4000); camera.position.z = 1000;

// Soft studio light: a small set of glowing panels, baked into an environment the Mochi reflects.
{ const studio = new THREE.Scene(), panel = (color, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  studio.background = new THREE.Color(0x2a2a30);
  panel(0xffffff, 0, 9, 4, 14, 8); panel(0xfff1dd, -9, 2, 5, 6, 8); panel(0xdfe9ff, 9, 1, 3, 5, 7); panel(0xffffff, 0, -3, 9, 10, 3);
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(studio, 0.04).texture; pmrem.dispose(); }
const hemi = new THREE.HemisphereLight(0xffffff, 0x8f8a80, 0.55); scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(0.5, 1, 1.2); scene.add(key);
const rim = new THREE.DirectionalLight(0xffe2c4, 0.9); rim.position.set(-1, 0.3, -0.6); scene.add(rim);

// ───────── the Mochi ─────────
// Body: a dome that flares into a soft base, turned on a lathe.
const profile = [new THREE.Vector2(0, 0), new THREE.Vector2(0.9, 0), new THREE.Vector2(0.99, 0.05)];
for (let k = 2; k <= 40; k++) {
  const t = k / 40, y = t * 1.85;
  const r = t < 0.62 ? 0.6 + 0.4 * Math.pow(1 - t / 0.62, 1.7) : 0.6 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.62) / 0.38, 2)));
  profile.push(new THREE.Vector2(r, y));
}
const bodyGeometry = new THREE.LatheGeometry(profile, 72);
const ball = new THREE.SphereGeometry(1, 32, 24);
const archGeometry = new THREE.TorusGeometry(0.075, 0.024, 10, 20, Math.PI);
const ink = new THREE.MeshBasicMaterial({ color: 0x101014 }), glint = new THREE.MeshBasicMaterial({ color: 0xffffff });
const flat = (hex, extra = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5, ...extra });

function topFor(kind, material) {
  const g = new THREE.Group();
  const at = (mesh, x, y, z, s = 1) => { mesh.position.set(x, y, z); if (Array.isArray(s)) mesh.scale.set(...s); else mesh.scale.setScalar(s); g.add(mesh); return mesh; };
  const cone = (r, h, m) => new THREE.Mesh(new THREE.ConeGeometry(r, h, 24), m);
  if (kind === "cat") { at(cone(0.2, 0.42, material), -0.33, 1.74, 0).rotation.z = 0.32; at(cone(0.2, 0.42, material), 0.33, 1.74, 0).rotation.z = -0.32; }
  if (kind === "antenna") { at(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42), flat(0x888888)), 0, 2.02, 0); at(new THREE.Mesh(ball, flat(0xff5a4d, { emissive: 0xff5a4d, emissiveIntensity: 0.6 })), 0, 2.28, 0, 0.1); }
  if (kind === "sprout") { const leaf = flat(0x35c873); at(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.3), leaf), 0, 1.96, 0); at(new THREE.Mesh(ball, leaf), -0.15, 2.14, 0, [0.17, 0.05, 0.1]); at(new THREE.Mesh(ball, leaf), 0.15, 2.16, 0, [0.17, 0.05, 0.1]); }
  return g;
}

// root: where it stands and how big (set every frame) › act: what the timeline makes it do › live: what happens on its own (hops, breathing)
function createMochi(look) {
  const material = new THREE.MeshPhysicalMaterial({ color: look.hex, roughness: 0.42, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color(look.hex).lerp(new THREE.Color(0xffffff), 0.5), clearcoat: 0.3, clearcoatRoughness: 0.45, envMapIntensity: 0.55 });
  const rootGroup = new THREE.Group(), act = new THREE.Group(), live = new THREE.Group(), breath = new THREE.Group();
  rootGroup.add(act); act.add(live); live.add(breath);
  breath.rotation.x = 0.16; // seen a little from above, so the form reads as round
  breath.add(new THREE.Mesh(bodyGeometry, material));
  const hands = [-1, 1].map((side) => { const hand = new THREE.Mesh(ball, material); hand.position.set(side * 0.5, 0.3, 0.74); hand.scale.set(0.25, 0.3, 0.2); breath.add(hand); return hand; });
  const eyes = new THREE.Group(); eyes.position.set(0, 1.3, 0.555); breath.add(eyes);
  const smile = new THREE.Group(); smile.position.copy(eyes.position); smile.visible = false; breath.add(smile); // happy eyes: two little arches
  for (const side of [-1, 1]) { const arch = new THREE.Mesh(archGeometry, ink); arch.position.set(side * 0.19, -0.02, 0.01); arch.rotation.y = side * 0.3; smile.add(arch); }
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(ball, ink); eye.position.x = side * 0.19; eye.scale.set(0.085, 0.13, 0.04); eye.rotation.y = side * 0.3; eyes.add(eye);
    const shine = new THREE.Mesh(ball, glint); shine.position.set(side * 0.19 - 0.025, 0.045, 0.04); shine.scale.setScalar(0.022); eyes.add(shine);
  }
  if (look.blush) for (const side of [-1, 1]) { // two rosy cheeks in the accent colour
    const cheek = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: 0xf04a23, transparent: true, opacity: 0.42 })); cheek.position.set(side * 0.34, 1.13, 0.5); cheek.scale.set(0.105, 0.06, 0.03); cheek.rotation.y = side * 0.55; breath.add(cheek);
  }
  breath.add(topFor(look.top, material));
  scene.add(rootGroup);
  const m = { root: rootGroup, act, live, breath, eyes, smile, hands, material, look, blink: 1 + Math.random() * 4, grow: 0 };
  if (!calm) animate(breath, { scaleY: [1, 1.03], scaleX: [1, 0.988], scaleZ: [1, 0.988], duration: 1700 + Math.random() * 500, loop: true, alternate: true, ease: "inOutSine" });
  return m;
}
const mochi = createMochi({ hex: 0xf6f5f1, top: "none", blush: true });
const helpers = [{ hex: 0x2a92fe, top: "antenna" }, { hex: 0xff781c, top: "cat" }, { hex: 0x00c972, top: "sprout" }].map(createMochi);
const everyone = [mochi, ...helpers];

/** A hop that is not tied to the scroll: up, down, squash, wobble back. */
function hop(m, height = 0.7) {
  if (calm) return;
  const settle = { duration: 560, ease: "outElastic(1, .42)" };
  animate(m.live, {
    y: [{ to: height, duration: 220, ease: "out(2.4)" }, { to: 0, duration: 200, ease: "in(2.4)" }],
    scaleY: [{ to: 1.1, duration: 220 }, { to: 1.04, duration: 200 }, { to: 0.78, duration: 80 }, { to: 1, ...settle }],
    scaleX: [{ to: 0.95, duration: 220 }, { to: 0.98, duration: 200 }, { to: 1.15, duration: 80 }, { to: 1, ...settle }],
    scaleZ: [{ to: 0.95, duration: 220 }, { to: 0.98, duration: 200 }, { to: 1.15, duration: 80 }, { to: 1, ...settle }],
  });
}

// ───────── what the timeline moves ─────────
const PAPER = "#f3efe7", INK = "#0e0e12", LIGHT = "#f5f5f5", DARK = "#111114", ACCENT = "#f04a23";
const theme = { bg: PAPER, fg: DARK };                 // page colours
const wipe = { s: 0, color: PAPER };                   // the next colour, opening as a circle from the Mochi
const win = { x: 0, y: 0, w: 600, h: 500, r: 14, phone: 0 }; // the app window, in pixels
const sit = { x: 0.2 };                                // where on the window's top edge the Mochi sits (0…1)
const spots = helpers.map(() => ({ x: 0.5, s: 0 }));   // the helpers on the same edge, and how far they are out
const face = { open: 1, lx: 0, ly: 0 };                // eyes: 1 normal, below a smile, above wide; lx / ly = where they look
const fx = { wave: 0 };
const REST_FACE = { open: 1, lx: 0, ly: 0 };

// The beats of the film, in timeline units (1000 = one screen of scrolling). The messages carry their own times in the HTML.
const CAPS = [0, 700, 1900, 3600, 5100], END = 6600, REST = [0, 1840, 3460, 4900, 6400];
const PACE = 1.22; // timeline units per thousandth of a screen: the film takes about five and a half screens of scrolling
const cues = []; // moments that set off something of its own (a hop), so nothing hangs in the air when the scrolling stops
const winEl = $("#win"), pin = $(".pin"), film = $(".film"), log = $("#log"), input = $(".chat-in"), typed = $("#typed");
const caps = $$(".cap"), messages = $$(".m[data-at]", log), rows = $$(".hrow", log);
const typings = messages.filter((m) => m.dataset.type).map((m) => { const [from, to] = m.dataset.type.split(",").map(Number); return { from, to, at: +m.dataset.at, text: $("p", m).textContent }; });
const tagLayer = $("#tags");
const names = rows.map((row) => { const el = document.createElement("div"); el.className = "tag"; el.textContent = $("b", row).textContent; tagLayer.append(el); return el; });

let tl = null, vw = 1, vh = 1, unit = 60, time = 0;
function resetStage() {
  everyone.forEach((m) => utils.set(m.act, { x: 0, y: 0, z: 0, scaleX: 1, scaleY: 1, scaleZ: 1, rotateY: 0, rotateZ: 0 }));
  Object.assign(theme, { bg: PAPER, fg: DARK }); Object.assign(wipe, { s: 0, color: PAPER });
  Object.assign(sit, { x: 0.2 }); spots.forEach((s, j) => Object.assign(s, { x: 0.5 + j * 0.16, s: 0 }));
  Object.assign(face, { open: 1, lx: 0, ly: 0 }); Object.assign(fx, { wave: 0 });
}

function build() {
  if (tl) tl.cancel();
  resetStage(); cues.length = 0;
  vw = innerWidth; vh = innerHeight;
  const wide = !narrow(), pad = Math.max(20, Math.min(96, vw * 0.054));
  unit = wide ? clamp(vh * 0.082, 46, 84) : 44; // the Mochi is 1.85 units tall
  // The window in its three states: behind the headline at the start, working size, and as a phone.
  let work, start, phone;
  if (wide) {
    const capsW = Math.min(vw * 0.4, 620), left = pad + capsW + Math.max(40, vw * 0.05), room = vw - pad - left;
    const w = Math.min(room, 940), h = clamp(vh * 0.66, 380, 640), x = left + (room - w) / 2, y = (vh - h) / 2 + unit * 0.7;
    work = { x, y, w, h, r: 14 };
    start = { x, y: y + h * 0.4, w, h: h * 0.6, r: 14 }; // small while nothing has been said; it grows with the conversation
    const pw = Math.min(340, room), ph = clamp(vh * 0.7, 420, 660);
    phone = { x: left + (room - pw) / 2, y: (vh - ph) / 2 + unit * 0.7, w: pw, h: ph, r: 46 };
  } else {
    const w = vw - pad * 2, h = vh * 0.47, y = vh - h - 18;
    work = { x: pad, y, w, h, r: 14 }; start = { ...work, y: y + h * 0.3, h: h * 0.7 };
    phone = { x: (vw - 250) / 2, y, w: 250, h, r: 34 };
  }
  Object.assign(win, start, { phone: 0 });
  tl = createTimeline({ autoplay: false, defaults: { ease: "inOut(3)", duration: 500 } });

  // Small moves on stage. Tweens of one property have to be added in the order they happen.
  const squash = (m, at, amount = 0.18, length = 260) => tl.add(m.act, {
    scaleY: [{ to: 1 - amount, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
    scaleX: [{ to: 1 + amount * 0.7, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
    scaleZ: [{ to: 1 + amount * 0.7, duration: length * 0.25, ease: "out(2)" }, { to: 1, duration: length * 0.75, ease: "outBack(2.5)" }],
  }, at);
  const arc = (m, at, length, height) => cues.push({ at, run: () => hop(m, height) }); // a hop plays in its own time
  const eyes = (at, open, length = 150) => tl.add(face, { open, duration: length, ease: "out(3)" }, at);
  const look = (at, lx, ly, length = 220) => tl.add(face, { lx, ly, duration: length, ease: "out(3)" }, at);
  const wiggle = (at, length = 420) => tl.add(mochi.act, { rotateZ: [7, -7, 5, 0].map((to) => ({ to, duration: length / 4, ease: "inOut(2)" })) }, at);
  const room = (at, bg, fg, length = 460) => {
    tl.add(wipe, { color: bg, duration: 1, ease: "linear" }, at);
    tl.add(wipe, { s: [0, 1], duration: length, ease: "inOut(2)" }, at + 1);
    tl.add(theme, { fg, duration: 1, ease: "linear" }, at + length * 0.45);
    tl.add(theme, { bg, duration: 1, ease: "linear" }, at + length + 1);
    tl.add(wipe, { s: 0, duration: 1, ease: "linear" }, at + length + 2);
  };
  const reply = () => {}; // the frame loop lets it bob whenever one of its messages appears

  // 0 → 1 · the window comes to its place, the Mochi leans over the edge and reads along while you type.
  tl.add(win, { ...work, duration: 700, ease: "inOut(3)" }, 700);
  look(760, 0.5, -1); eyes(760, 1.15);
  eyes(1560, 1.28, 90); reply(1760); eyes(1780, 1, 150);
  // 2 · it gets help: three come up behind the window's edge, work, and go back in.
  tl.add(sit, { x: 0.13, duration: 360 }, 1880); arc(mochi, 1880, 360, 0.6);
  eyes(1900, 0.3, 90); eyes(2020, 1.25, 100); eyes(2500, 1, 150);
  look(2000, 1, -0.2); look(2520, 0.5, -1);
  helpers.forEach((h, j) => {
    const out = 2000 + j * 130, back = 2960 + j * 70;
    tl.add(spots[j], { s: [0, 1], duration: 300, ease: "outBack(2.2)" }, out);
    arc(h, out, 320, 0.9);
    arc(h, 2420 + j * 110, 240, 0.45);
    arc(h, back, 0, 0.7); // a last hop, and it is gone
    tl.add(spots[j], { s: 0, duration: 200, ease: "in(2.4)" }, back + 60);
  });
  // 3 · the result. It is pleased with itself.
  tl.add(sit, { x: 0.2, duration: 320 }, 3300);
  reply(3380); eyes(3400, 0.3, 90); wiggle(3420); look(3400, 0, 0); eyes(3640, 1, 150);
  // 4 · a routine, and the night in which it runs.
  look(3660, 0.5, -1); eyes(3950, 1.25, 90); eyes(4100, 1, 150);
  room(4160, INK, LIGHT);
  eyes(4240, 0.72, 260); look(4240, 0, 0);
  eyes(4500, 1.28, 100); look(4500, 0.5, -1); arc(mochi, 4520, 300, 0.55); eyes(4760, 1, 160);
  room(5080, ACCENT, DARK, 320); room(5420, PAPER, DARK, 300); // morning: the sun comes up in the accent colour, then it is day
  // 5 · the window becomes your phone, and the Mochi comes along.
  tl.add(win, { ...phone, duration: 520, ease: "inOut(4)" }, 5180);
  tl.add(win, { phone: [0, 1], duration: 10, ease: "linear" }, 5420);
  tl.add(sit, { x: 0.5, duration: 520, ease: "inOut(4)" }, 5180); arc(mochi, 5180, 520, 0.9);
  look(5800, 0, -1); eyes(6160, 1.25, 90); reply(6320); eyes(6330, 0.3, 90); look(6330, 0, 0); eyes(6540, 1, 60);
  // The end of the page: it waves.
  tl.add(fx, { wave: [0, 1], duration: 10 }, END + 100);
  tl.seek(time, true);
}

// Click the Mochi (or a helper) and it hops.
const ray = new THREE.Raycaster(), tap = new THREE.Vector2();
const under = (e) => { tap.set(e.clientX / vw * 2 - 1, -(e.clientY / vh) * 2 + 1); ray.setFromCamera(tap, camera); const hit = ray.intersectObjects(everyone.filter((m) => m.root.scale.x > 2).map((m) => m.root), true)[0]; return hit && everyone.find((c) => { let o = hit.object; while (o && o !== c.root) o = o.parent; return o === c.root; }); };
let hoverAt = 0;
if (hovers) addEventListener("pointermove", (e) => { const now = performance.now(); if (now - hoverAt < 80) return; hoverAt = now; root.classList.toggle("over-mochi", !e.target.closest("a, button, summary") && !!under(e)); }, { passive: true });
addEventListener("click", (e) => { if (calm || e.target.closest("a, button, input, summary")) return; const m = under(e); if (m) { hop(m, 1.25); if (m === mochi) joy = performance.now() / 1000 + 1.1; } });

// ───────── frame loop ─────────
function measure() { vw = innerWidth; vh = innerHeight; renderer.setSize(vw, vh, false); camera.right = vw; camera.bottom = -vh; camera.updateProjectionMatrix(); }
let rebuilding = 0, lastWidth = 0, lastHeight = 0;
function relayout() { measure(); clearTimeout(rebuilding); rebuilding = setTimeout(() => { build(); sought = -1; }, 120); }
addEventListener("resize", () => { if (innerWidth !== lastWidth || Math.abs(innerHeight - lastHeight) > 80) { lastWidth = innerWidth; lastHeight = innerHeight; relayout(); } });

const progress = $("#progress"), ownButtons = $$(".own-dl, .cap-hero .btn-solid"), dock = $("#dock"), nav = $("#nav"), finalSpot = $("#final-spot"), wipeMove = $("#wipe-move"), wipeShape = $("#wipe-shape");
const drawn = { bg: "", fg: "", wipe: "", win: "", phone: null, typed: null };
const perches = $$(".panel, .promises li, .steps li:first-child, .faq-list details"), perch = { el: null, x: 0, y: 0, dx: 0, dy: 0 };
let joy = 0, startle = 0; // a moment of delight after a click; a start when full access is switched on
addEventListener("mochi-react", (e) => { const t = performance.now() / 1000; hop(mochi, 0.8); if (e.detail) startle = t + 1.2; else joy = t + 1; });
const promiseRows = $$(".promises li"); let promiseOn = null;
root.classList.add("focus");
let sought = -1, scroll = scrollY, lastScroll = scrollY, clock = performance.now() / 1000, seconds = 0, capNow = -1, capPlaying = null;

function showCap(i) {
  if (i === capNow) return; capNow = i;
  caps.forEach((c, j) => c.classList.toggle("on", j === i));
  if (calm) return;
  if (capPlaying) capPlaying.cancel();
  capPlaying = reveal(caps[i]);
}

function frame() {
  const now = performance.now() / 1000, real = Math.min(now - clock, 0.5), dt = Math.min(real, 0.05); clock = now; seconds += dt;
  const wide = !narrow();
  scroll = calm ? scrollY : lerp(scroll, scrollY, 1 - Math.pow(0.0006, real));
  const line = scrollY / vh * 1000 * PACE;
  const cap = CAPS.findLastIndex((t) => line >= t - 60);
  const before = time;
  time = calm ? REST[Math.max(0, cap)] : Math.min(scroll / vh * 1000 * PACE, END + 200);
  if (time > before && time - before < 500) for (const cue of cues) if (cue.at > before && cue.at <= time) cue.run();
  const night = time >= 4380 && time < 5300; if (night !== drawn.night) { drawn.night = night; root.classList.toggle("night", night); }
  if (Math.abs(time - sought) > 0.02) { tl.seek(time, true); sought = time; }
  showCap(Math.max(0, cap));

  // Where you are in the conversation: a thin line in the accent colour along the top.
  progress.style.transform = `scaleX(${clamp(time / END).toFixed(4)})`; progress.style.opacity = time > 5 && time < END + 150 ? 1 : 0;

  // Colours.
  for (const key of ["bg", "fg"]) if (drawn[key] !== theme[key]) { drawn[key] = theme[key]; root.style.setProperty("--" + key, theme[key]); }

  // The window, and the conversation in it.
  const style = `${win.x.toFixed(1)},${win.y.toFixed(1)},${win.w.toFixed(1)},${win.h.toFixed(1)},${win.r.toFixed(1)}`;
  if (style !== drawn.win) { drawn.win = style; winEl.style.transform = `translate(${win.x.toFixed(1)}px, ${win.y.toFixed(1)}px)`; winEl.style.width = win.w.toFixed(1) + "px"; winEl.style.height = win.h.toFixed(1) + "px"; winEl.style.borderRadius = win.r.toFixed(1) + "px"; }
  const busy = time > 760; if (busy !== drawn.busy) { drawn.busy = busy; winEl.classList.toggle("busy", busy); }
  const asPhone = win.phone > 0.5; if (asPhone !== drawn.phone) { drawn.phone = asPhone; winEl.classList.toggle("phone", asPhone); }
  messages.forEach((m) => { const on = time >= +m.dataset.at; if (on !== m.classList.contains("on")) { m.classList.toggle("on", on); if (on && m.classList.contains("a")) hop(mochi, 0.35); } });
  rows.forEach((row) => { const from = +row.dataset.from, to = +row.dataset.to, p = clamp((time - from) / (to - from)); row.classList.toggle("show", time >= from); row.classList.toggle("done", p >= 1); row.lastElementChild.firstElementChild.style.width = (p * 100).toFixed(1) + "%"; });
  const typing = typings.find((t) => time >= t.from && time < t.at), text = typing ? typing.text.slice(0, Math.round(clamp((time - typing.from) / (typing.to - typing.from)) * typing.text.length)) : "";
  if (text !== drawn.typed) { drawn.typed = text; typed.textContent = text; input.classList.toggle("typing", !!typing); }

  // Chrome.
  if (Math.abs(scrollY - lastScroll) > 6) { nav.classList.toggle("hide", scrollY > lastScroll && scrollY > 300); lastScroll = scrollY; }
  const own = ownButtons.some((b) => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < vh && getComputedStyle(b.closest(".cap") ?? b).visibility !== "hidden"; });
  const finalBox = finalSpot.getBoundingClientRect(), atEnd = finalBox.top < vh * 0.9;

  // The cast. During the film they sit on the window's top edge; at the end the Mochi stands alone and waves.
  const pinTop = pin.getBoundingClientRect().top, filmOn = pinTop > -vh * 0.72; // once most of the film has left, the Mochi moves on
  dock.classList.toggle("on", wide && line > 700 && pinTop > -vh * 0.5 && !own);
  pointer.sx = calm ? 0 : lerp(pointer.sx, pointer.nx, 0.06); pointer.sy = calm ? 0 : lerp(pointer.sy, pointer.ny, 0.06);
  const edge = win.y + pinTop + 2;
  const place = (m, x, y, size, show) => { m.grow = calm ? +show : lerp(m.grow, +show, 1 - Math.pow(0.001, dt)); m.root.position.set(x, -y, 0); m.root.scale.setScalar(Math.max(0.0001, unit * size * m.grow)); m.root.visible = m.grow > 0.01; };
  if (filmOn) { place(mochi, win.x + win.w * sit.x, edge, 1, true); perch.el = null; }
  else if (atEnd) { place(mochi, vw / 2, finalBox.bottom - 6, wide ? 2.1 : 1.5, true); perch.el = null; }
  else {
    // Below the film it keeps sitting on a line: the rule above whatever you are reading. When that changes, it hops over.
    let best = null, near = 1e9;
    if (wide) for (const el of perches) { if (el.parentNode.classList.contains("promises") && el !== promiseOn) continue; const r = el.getBoundingClientRect(); if (r.top < unit * 1.7 || r.top > vh * 0.82) continue; /* it needs its own height of room above the line */ const d = Math.abs(r.top - vh * 0.44); if (d < near) { near = d; best = { el, x: r.right - unit * (el.tagName === "DETAILS" ? 2.3 : el.id === "panel" ? 1.6 : wide ? 1.1 : 0.9), y: r.top + 1 }; } }
    if (best) {
      if (best.el !== perch.el) { if (perch.el) { perch.dx += perch.x - best.x; perch.dy += perch.y - best.y; hop(mochi, 0.8); } perch.el = best.el; }
      const ease = Math.pow(0.0004, dt); perch.dx *= ease; perch.dy *= ease;
      perch.x = best.x + perch.dx; perch.y = best.y + perch.dy;
      place(mochi, perch.x, perch.y, wide ? 0.82 : 0.7, true);
    } else { place(mochi, perch.x, perch.y, 0.8, false); perch.el = null; }
  }
  helpers.forEach((h, j) => { place(h, win.x + win.w * spots[j].x, edge, 0.62 * spots[j].s, filmOn && spots[j].s > 0.02); h.grow = 1; });
  mochi.root.rotation.y = pointer.sx * 0.35; mochi.root.rotation.x = -pointer.sy * 0.12;
  everyone.forEach((m) => {
    const f = m === mochi ? face : REST_FACE, free = 1 - Math.min(1, Math.abs(f.lx) + Math.abs(f.ly));
    m.blink -= dt; if (m.blink < 0) m.blink = 2 + Math.random() * 4;
    const happy = f.open < 0.5 || (m === mochi && (now < joy || (!filmOn && atEnd)));
    m.smile.visible = happy; m.eyes.visible = !happy;
    m.eyes.scale.y = !calm && m.blink < 0.12 ? 0.12 : m === mochi && now < startle ? 1.35 : f.open;
    m.eyes.position.x = pointer.sx * 0.08 * free + f.lx * 0.085; m.eyes.position.y = 1.3 - pointer.sy * 0.05 * free + f.ly * 0.075;
    m.smile.position.x = m.eyes.position.x; m.smile.position.y = m.eyes.position.y;
  });
  const hand = mochi.hands[1], w = !filmOn && atEnd && !calm ? 1 : 0; fx.wave = lerp(fx.wave, w, 0.08);
  hand.position.set(0.5 + 0.34 * fx.wave, 0.3 + 0.75 * fx.wave + Math.sin(seconds * 9) * 0.07 * fx.wave, 0.74 - 0.3 * fx.wave); hand.rotation.z = Math.sin(seconds * 9) * 0.5 * fx.wave;

  // Names over the helpers while they are out.
  helpers.forEach((h, j) => { const on = filmOn && spots[j].s > 0.9; names[j].classList.toggle("on", on); if (on) names[j].style.transform = `translate(${h.root.position.x.toFixed(1)}px, ${(-h.root.position.y - unit * 0.62 * (2.25 + h.act.position.y)).toFixed(1)}px)`; });

  // The promises: the row in the middle of the screen is the one that is lit.
  { let best = null, near = vh * 0.34; for (const row of promiseRows) { const r = row.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - vh * 0.5); if (d < near) { near = d; best = row; } }
    if (best !== promiseOn) { promiseOn = best; promiseRows.forEach((row) => row.classList.toggle("on", row === best)); } }

  // The wipe opens from where the Mochi sits.
  if (drawn.wipe !== wipe.color) { drawn.wipe = wipe.color; wipeShape.style.fill = wipe.color; }
  wipeMove.setAttribute("transform", `translate(${mochi.root.position.x.toFixed(1)} ${(-mochi.root.position.y - unit).toFixed(1)}) scale(${Math.max(0.0001, wipe.s * Math.hypot(vw, vh) * 1.08 / 100).toFixed(4)})`);

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ───────── start ─────────
measure(); lastWidth = innerWidth; lastHeight = innerHeight;
build();
if (!calm) setUpReveals();
renderer.compile(scene, camera);
requestAnimationFrame(frame);
requestAnimationFrame(() => {
  root.classList.add("ready");
  if (calm) { mochi.grow = 1; return; }
  // The Mochi drops onto the window.
  mochi.grow = 1; utils.set(mochi.live, { y: 9 });
  animate(mochi.live, {
    y: { to: 0, duration: 520, ease: "in(2.2)" },
    scaleY: [{ to: 1.16, duration: 520 }, { to: 0.68, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    scaleX: [{ to: 0.92, duration: 520 }, { to: 1.2, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    scaleZ: [{ to: 0.92, duration: 520 }, { to: 1.2, duration: 90 }, { to: 1, duration: 800, ease: "outElastic(1, .4)" }],
    delay: 500,
  });
});
} // stage3D
