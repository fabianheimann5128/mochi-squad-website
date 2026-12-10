// Mochi Squad demo: a clickable copy of the Mac app's main window with sample data.
// The window of version 0.4: the icon bar on the left and one chat, your Mochi's. Helpers show as lines under the chat;
// the marketplace, running tasks, Mochi Memory, the settings and the documentation are pages of their own.
// Everything happens in this page: nothing is sent anywhere, no request leaves the browser.
(() => {
  const root = document.getElementById("demo");
  if (!root || !window.Mochi) return;
  const DE = document.documentElement.lang === "de";
  const tr = (en, de) => (DE ? de : en);
  const DMG = "https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg";
  const DOCS = DE ? "/docs/de/" : "/docs/";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = () => document.documentElement.classList.contains("stacked");

  // ---------- icons (drawn after the SF Symbols the app uses) ----------
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  const P = {
    plus: "M12 5v14M5 12h14", wave: "M3 12h4l2.2-6 4 12 2.3-6H21",
    puzzle: "M10 3.6a2 2 0 0 1 4 0V5h4v4h-1.4a2 2 0 0 0 0 4H18v5h-4v-1.4a2 2 0 0 0-4 0V18H6v-5h1.4a2 2 0 0 0 0-4H6V5h4z",
    cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2.2 9 2.2 12 0v-5M22 9v5",
    brain: "M9.5 4.5A2.7 2.7 0 0 0 6.6 7 3 3 0 0 0 4.5 12a3 3 0 0 0 2 4.8A3 3 0 0 0 12 18V6a2.6 2.6 0 0 0-2.5-1.5zM14.5 4.5A2.7 2.7 0 0 1 17.4 7a3 3 0 0 1 2.1 5 3 3 0 0 1-2 4.8A3 3 0 0 1 12 18",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
    bug: "M8 10.5a4 4 0 0 1 8 0V15a4 4 0 0 1-8 0zM12 10v9M9.5 6.5l1 1.5M14.5 6.5l-1 1.5M3.5 12.5H8M16 12.5h4.5M4.5 18.5l3.5-2M19.5 18.5l-3.5-2M4.5 7.5l3.5 2M19.5 7.5l-3.5 2",
    search: "M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM16 16l4.5 4.5",
    display: "M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 20h6M12 16v4", x: "M6.5 6.5l11 11M17.5 6.5l-11 11",
    clip: "M19.5 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.7-7.6",
    mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21", up: "M12 19V5M6 11l6-6 6 6",
    down: "M7 10l5 5 5-5", right: "M10 7l5 5-5 5", left: "M15 6l-6 6 6 6", check: "M5 12l5 5 9-10",
    hand: "M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.2-5.500-3.500L4 14.500a1.500 1.500 0 0 1 2.500-1.600L8 15",
    folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    list: "M4 5h16v14H4zM8 9h8M8 12h8M8 15h5", clock: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM12 7.5V12l3 2",
    doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
    sparkles: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z",
    arrowUL: "M17 17L7 7M7 15V7h8", arrowUR: "M7 17L17 7M9 7h8v8", hash: "M5 9h14M5 15h14M10 4l-2 16M16 4l-2 16",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    globe: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.100-6.100 3.400-8.500z",
    pencil: "M15.5 4.5l4 4L9 19H5v-4zM13.5 6.5l4 4",
    store: "M4 9.5l1.500-5h13l1.500 5M4 9.500a2.670 2.670 0 0 0 5.330 0 2.670 2.670 0 0 0 5.340 0 2.670 2.670 0 0 0 5.330 0M5.500 12.200V19.500h13v-7.300M10 19.500v-4.500h4v4.500",
    grid: "M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",
    help: "M5 4.500h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.500L7 20.500v-4H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM9.800 8.800a2.300 2.300 0 1 1 3.300 2.100c-.700.400-1.100.800-1.100 1.500M12 14.300v.100",
    gear: "M19.4 15a1.650 1.650 0 0 0 .33 1.820l.06.06a2 2 0 0 1 0 2.830 2 2 0 0 1-2.830 0l-.06-.06a1.650 1.650 0 0 0-1.820-.33 1.650 1.650 0 0 0-1 1.510V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.650 1.650 0 0 0 9 19.400a1.650 1.650 0 0 0-1.820.33l-.06.06a2 2 0 0 1-2.830 0 2 2 0 0 1 0-2.830l.06-.06a1.650 1.650 0 0 0 .33-1.820 1.650 1.650 0 0 0-1.510-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.650 1.650 0 0 0 4.600 9a1.650 1.650 0 0 0-.33-1.820l-.06-.06a2 2 0 0 1 0-2.830 2 2 0 0 1 2.830 0l.06.06a1.650 1.650 0 0 0 1.820.33H9a1.650 1.650 0 0 0 1-1.510V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.650 1.650 0 0 0 1 1.510 1.650 1.650 0 0 0 1.820-.33l.06-.06a2 2 0 0 1 2.830 0 2 2 0 0 1 0 2.830l-.06.06a1.650 1.650 0 0 0-.33 1.820V9a1.650 1.650 0 0 0 1.510 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.650 1.650 0 0 0-1.510 1z" + circ(12, 12, 3),
    eye: "M2.500 12s3.500-6.500 9.500-6.500S21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" + circ(12, 12, 3),
    cpu: "M7.500 5h9A2.500 2.500 0 0 1 19 7.500v9a2.500 2.500 0 0 1-2.500 2.500h-9A2.500 2.500 0 0 1 5 16.500v-9A2.500 2.500 0 0 1 7.500 5zM9.500 9.500h5v5h-5zM9 2.500V5M15 2.500V5M9 19v2.500M15 19v2.500M2.500 9H5M2.500 15H5M19 9h2.500M19 15h2.500",
    people: circ(9, 8.300, 3.200) + "M2.500 19c.500-3.200 3-5 6.500-5s6 1.800 6.500 5M15.500 5.300a3.200 3.200 0 0 1 0 6M17.500 14.300c2.200.600 3.600 2.200 4 4.700",
    person: circ(12, 8, 3.500) + "M4.500 20c.600-3.700 3.600-5.500 7.500-5.500s6.900 1.800 7.500 5.500",
    book: "M7.500 4H18.500V20H7.500A2.500 2.500 0 0 1 5 17.500v-11A2.500 2.500 0 0 1 7.500 4zM5 17.500A2.500 2.500 0 0 1 7.500 15H18.500M9.500 8.500h5",
    route: circ(6, 17, 2) + circ(18, 7, 2) + "M8 17h6.500a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H16",
    cal: "M5 6h14a1.500 1.500 0 0 1 1.500 1.500V19a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V7.500A1.500 1.500 0 0 1 5 6zM3.500 10.500h17M8 3.500v4M16 3.500v4",
    dots: circ(6, 12, 0.900) + circ(12, 12, 0.900) + circ(18, 12, 0.900),
    seal: "M12 3l2.200 1.700 2.800-.100.900 2.600 2.300 1.600-.800 2.700.800 2.700-2.300 1.600-.900 2.600-2.800-.100L12 20.900l-2.200-1.700-2.800.100-.900-2.600-2.300-1.600.800-2.700-.800-2.700 2.300-1.600.900-2.600 2.800.100zM8.500 12l2.500 2.500 4.500-5",
    star: "M12 3.500l2.600 5.300 5.900.900-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800-4.300-4.100 5.900-.900z",
    stop: "M7.500 7.500h9v9h-9z",
    bubble: "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7.500L7 20.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    info: circ(12, 12, 8.500) + "M12 11v5.500M12 7.800v.100",
    phone: "M8 3h8a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 16 21H8a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 8 3zM10.500 18h3",
    card: "M4 6h16a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 20 18H4a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 4 6zM2.500 10h19M6 14.500h4",
    drive: "M5.500 5h13l2.500 9v4.500H3V14zM3 14h18M17 16.300v.100",
    lock: "M6.500 11h11a1.500 1.500 0 0 1 1.500 1.500v6a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 18.500v-6A1.500 1.500 0 0 1 6.500 11zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",
    send: "M20.500 3.500L3.500 10.500l6.500 3 3 6.500zM10 13.500l4-4",
    board: "M4 5h16a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 20 19H4a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 4 5zM12 5v14",
    net: circ(12, 6, 2) + circ(5.500, 17.500, 2) + circ(18.500, 17.500, 2) + "M11 7.800L6.500 15.700M13 7.800l4.500 7.900M7.500 17.500h9",
    books: "M5 4h3.500v16H5zM10.500 4H14v16h-3.500zM16 6.200l3.300-.900 2.200 13.600-3.300.900z",
    foldall: "M8 4.500l4 4 4-4M8 19.500l4-4 4 4", tag: "M4 4h7.500l8.500 8.500-7.500 7.500L4 11.500zM8 8v.100",
    macwin: "M4 5h16a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 20 19H4a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 4 5zM2.500 9h19M5.500 7h.100M8 7h.100",
    box: "M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9",
    bell: "M6.500 10a5.500 5.500 0 0 1 11 0c0 5 2 6 2 6h-15s2-1 2-6zM10 19a2 2 0 0 0 4 0",
    cube: "M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9", checkc: circ(12, 12, 8.500) + "M8.500 12l2.500 2.500 4.500-5",
  };
  const ic = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name] || ""}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------- sample data (a fictional agency) ----------
  const CLAUDE = [["claude-fable-5-2", "Fable 5.2"], ["claude-opus-5-5", "Opus 5.5"], ["claude-sonnet-5-5", "Sonnet 5.5"], ["claude-haiku-5-5", "Haiku 5.5"],
    ["opus", tr("Opus · always the newest", "Opus · immer das neueste")], ["sonnet", tr("Sonnet · always the newest", "Sonnet · immer das neueste")], ["haiku", tr("Haiku · always the newest", "Haiku · immer das neueste")]];
  const CODEX = [["gpt-5.5", "GPT-5.5"]];
  // The three rights with the one sentence the app says about each (Core/Agent.swift).
  const ACCESS = [
    ["read", tr("Look only", "Nur anschauen"), tr("Reads files, but never in protected areas, and changes nothing. A good start for an agent that only looks things up.", "Liest Dateien, aber nie in geschützten Bereichen, und ändert nichts. Ein guter Start für einen Agenten, der nur nachschaut.")],
    ["edit", tr("Work in its folder", "Im Squad-Ordner arbeiten"), tr("Creates and changes files in the squad's folder, reads your Downloads, Documents and Desktop and uses the web without asking. Everything else on your Mac stays protected.", "Legt Dateien im Squad-Ordner an und ändert sie, liest ohne Rückfrage Downloads, Dokumente und Schreibtisch und nutzt das Web. Alles andere auf deinem Mac bleibt geschützt.")],
    ["full", tr("Full access", "Vollzugriff"), tr("No protected work area and no confirmations: the agent can read, change and delete every file and app on this Mac. Only for agents you trust completely.", "Ohne geschützten Arbeitsbereich und ohne Rückfragen: Der Agent kann alle Dateien und Programme dieses Macs lesen, ändern und löschen. Nur für Agenten, denen du voll vertraust.")],
  ];
  const SQUAD = tr("Nordlicht Agency", "Agentur Nordlicht");
  const pad = (n) => String(n).padStart(2, "0");
  const time = (hm) => { if (DE) return hm; const [h, m] = hm.split(":").map(Number); return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`; };
  const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  const TODAY = tr("Today", "Heute"), YESTERDAY = tr("Yesterday", "Gestern");
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  let seq = 0;
  const uid = () => "x" + ++seq;
  // File and folder names of the sample, the same story as on the home page.
  const F = { quote: tr("quote-miller.pdf", "angebot-mueller.pdf"), draft: tr("quote-miller.docx", "angebot-mueller.docx"), list: tr("price-list-2026.xlsx", "preisliste-2026.xlsx"),
    cmp: tr("price-comparison.md", "preisvergleich.md"), rivals: tr("competitors.md", "konkurrenz.md"), M: tr("Miller", "Müller"), R: tr("Research", "Recherche"), Pr: tr("Prices", "Preise") };
  const MILLER = tr("Miller needs the quote by Friday. Check our prices against the competition first.", "Müller braucht das Angebot bis Freitag. Prüf vorher unsere Preise gegen die Konkurrenz.");
  const ONIT = tr("On it. I'll get three helpers for that.", "Mach ich. Dafür hole ich mir drei Helfer.");
  const DONE = tr("Done. The quote is in your Miller folder. One helper caught a typo.", "Fertig. Das Angebot liegt in deinem Müller-Ordner. Ein Helfer hat einen Tippfehler gefunden.");
  const ROUTINE = tr("Competitor check", "Wettbewerbs-Check");
  // A step in the app's plain words (Sessions/History.swift); a thought is the agent's own short line, set in italics.
  const st = (i, en, de, thought) => ({ i, t: tr(en, de), thought: !!thought });

  // ---------- state ----------
  const S = { sel: "mochi", page: null, drawer: false, archive: false, more: false, panel: false, tab: "activity", openSteps: {}, openPosts: {}, allSteps: {}, drafts: {},
    routineSel: {}, routineDraft: {}, routineEdit: null, testing: null, restartNote: {}, info: {}, learned: {}, tour: null,
    market: { shown: null, query: "" }, tasksGone: {}, set: "general", svc: "claude", skf: "all", skq: "",
    mem: { mode: "files", note: null, back: [], fwd: [], query: "", open: {}, near: false, missing: false, spin: 0, hide: {} },
    docs: { page: "", query: "", open: {} },
    settings: { name: "Alex", coord: "Mochi", lang: DE ? "de" : "en", dictation: "", apple: false, awake: true, wake: true, pulse: true, fallback: "ask" } };
  const leadName = () => S.settings.coord.trim() || "Mochi";

  const agents = [
    { id: "mochi", get name() { return leadName(); }, job: "", lead: true, look: { hex: "FFFFFF", top: "none", eyes: "oval", extra: "none" },
      provider: "claude", model: "claude-opus-5-5", access: "edit", session: "ready", began: Date.now() - 95000, time: "09:41",
      task: MILLER,
      msgs: [
        { k: "day", t: tr("Last week", "Letzte Woche") },
        { k: "u", t: tr("Do the competitor check every Monday at 7.", "Mach den Wettbewerbs-Check jeden Montag um 7."), read: "16:02" },
        { k: "a", t: tr("Set. Every Monday at 07:00, even with the app closed, as long as your Mac is on and awake.", "Eingerichtet. Jeden Montag um 07:00, auch bei geschlossener App, solange dein Mac an und wach ist.") },
        { k: "day", t: (new Date().getDay() === 1 ? TODAY : tr("Monday", "Montag")) + " " + time("07:00") },
        { k: "a", t: tr("The Monday check is done. Two agencies raised their prices.", "Der Montags-Check ist fertig. Zwei Agenturen haben ihre Preise erhöht.") },
        { k: "day", t: TODAY + " " + time("09:41") },
        { k: "a", t: tr("Morning. What do you need?", "Guten Morgen. Was brauchst du?") },
        { k: "u", t: MILLER, read: "09:41" },
        { k: "a", t: ONIT },
      ],
      files: [[tr("competitor-check.md", "wettbewerbs-check.md"), F.R, tr("on Monday", "am Montag")], [tr("week-plan.md", "wochenplan.md"), tr("Notes", "Notizen"), tr("last week", "letzte Woche")]],
      routines: [{ id: "r-check", task: tr(`${ROUTINE}: look at the websites and price lists of the five agencies in ${F.R}/${F.rivals}, compare them with last week's table and tell me what changed.`, `${ROUTINE}: Sieh dir die Websites und Preislisten der fünf Agenturen aus ${F.R}/${F.rivals} an, vergleiche mit der Tabelle der Vorwoche und sag mir, was sich geändert hat.`),
        kind: "time", hour: 7, minute: 0, days: [1], active: true, quiet: true, web: true,
        runs: [[0, "07:00", "done", tr("The Monday check is done. Two agencies raised their prices, by 5 and 8 percent.", "Der Montags-Check ist fertig. Zwei Agenturen haben ihre Preise erhöht, um 5 und 8 Prozent.")],
          [-7, "07:00", "quiet", ""], [-14, "07:00", "done", tr("One agency has a new website with a price calculator.", "Eine Agentur hat eine neue Website mit Preisrechner.")]] }] },
    { id: "nori", name: "Nori", job: tr("Research", "Recherche"), helper: true, look: { hex: "2A92FE", top: "none", eyes: "shiny", extra: "glasses" }, provider: "claude",
      task: tr(`Compare our prices with the five agencies in \`${F.R}/${F.rivals}\`: day rates, packages and minimum terms. Write the result to \`${F.R}/${F.cmp}\` and report in a few lines.`, `Vergleiche unsere Preise mit den fünf Agenturen aus \`${F.R}/${F.rivals}\`: Tagessätze, Pakete und Mindestlaufzeiten. Schreib das Ergebnis nach \`${F.R}/${F.cmp}\` und berichte in ein paar Zeilen.`),
      plan: [[0, st("doc", `reads ${F.R}/${F.rivals}`, `liest ${F.R}/${F.rivals}`)], [3, st("globe", "searches the web: agency day rates 2026", "sucht im Web: Agentur Tagessätze 2026")],
        [5.4, st("globe", "opens a web page: agency-a.example", "öffnet Webseite: agentur-a.example")], [7.4, st("bubble", "comparing five agencies", "vergleicht fünf Agenturen", true)],
        [11.4, st("pencil", `writes ${F.R}/${F.cmp}`, `schreibt ${F.R}/${F.cmp}`)]], done: 14,
      report: tr(`Five agencies compared.\n- Our day rate (€760) sits in the middle; the range is €640 to €960.\n- Two agencies raised their prices this month, by 5 and 8 percent.\n- Nobody else offers a fixed-price newsletter package.\n\nThe table is in \`${F.R}/${F.cmp}\`.`,
        `Fünf Agenturen verglichen.\n- Unser Tagessatz (760 €) liegt in der Mitte; die Spanne reicht von 640 bis 960 €.\n- Zwei Agenturen haben diesen Monat ihre Preise erhöht, um 5 und 8 Prozent.\n- Ein Newsletter-Paket zum Festpreis bietet sonst niemand an.\n\nDie Tabelle liegt in \`${F.R}/${F.cmp}\`.`),
      made: [[F.cmp, F.R]], msgs: [], files: [] },
    { id: "yuzu", name: "Yuzu", job: tr("Numbers", "Zahlen"), helper: true, look: { hex: "FF781C", top: "cap", eyes: "focused", extra: "none" }, provider: "codex",
      task: tr(`Update \`${F.Pr}/${F.list}\` with the supplier prices of December and check that the Miller quote uses the new list. Report what changed.`, `Aktualisiere \`${F.Pr}/${F.list}\` mit den Lieferantenpreisen vom Dezember und prüf, ob das Müller-Angebot die neue Liste nutzt. Berichte, was sich geändert hat.`),
      plan: [[0, st("doc", `reads ${F.Pr}/${F.list}`, `liest ${F.Pr}/${F.list}`)], [2.6, st("bubble", "updating the price list", "aktualisiert die Preisliste", true)], [6.6, st("pencil", `edits ${F.Pr}/${F.list}`, `bearbeitet ${F.Pr}/${F.list}`)]], done: 9,
      report: tr(`Price list updated.\n- Three positions follow the supplier prices of December.\n- The Miller quote now uses the new list.\n- Its total is 3 percent higher than in the draft.\n\nChanged: \`${F.Pr}/${F.list}\`.`,
        `Preisliste aktualisiert.\n- Drei Positionen folgen den Lieferantenpreisen vom Dezember.\n- Das Müller-Angebot nutzt jetzt die neue Liste.\n- Die Summe liegt 3 Prozent über dem Entwurf.\n\nGeändert: \`${F.Pr}/${F.list}\`.`),
      made: [[F.list, F.Pr]], msgs: [], files: [] },
    { id: "miso", name: "Miso", job: tr("Proofreading", "Lektorat"), helper: true, look: { hex: "00C972", top: "sprout", eyes: "happy", extra: "none" }, provider: "claude",
      task: tr(`Read the quote in \`${F.M}/${F.draft}\` from start to end: spelling, numbers that contradict each other, tone. Fix what is clearly wrong and report the rest.`, `Lies das Angebot in \`${F.M}/${F.draft}\` von vorn bis hinten: Rechtschreibung, Zahlen, die sich widersprechen, Ton. Korrigiere, was eindeutig falsch ist, und berichte den Rest.`),
      plan: [[0, st("doc", `reads ${F.M}/${F.draft}`, `liest ${F.M}/${F.draft}`)], [3.8, st("bubble", "reading the quote", "liest das Angebot", true)], [9, st("pencil", `edits ${F.M}/${F.draft}`, `bearbeitet ${F.M}/${F.draft}`)]], done: 11.6,
      report: tr(`Quote read from start to end.\n- One typo on page 2: “recieve” is now “receive”.\n- The delivery date was named twice; one of them is gone.\n- Tone and numbers are consistent.\n\nChanged: \`${F.M}/${F.draft}\`.`,
        `Angebot von vorn bis hinten gelesen.\n- Ein Tippfehler auf Seite 2: „Lieferrung“ heißt jetzt „Lieferung“.\n- Der Liefertermin stand zweimal da; einer ist gestrichen.\n- Ton und Zahlen passen zusammen.\n\nGeändert: \`${F.M}/${F.draft}\`.`),
      made: [[F.draft, F.M]], msgs: [], files: [] },
    // An agent set up in an earlier version: still there, as a permanent agent.
    { id: "juna", name: "Juna", job: "Newsletter", look: { hex: "A97EFE", top: "headphones", eyes: "oval", extra: "blush" }, provider: "claude", model: "claude-sonnet-5-5", access: "read", time: "Yesterday",
      msgs: [
        { k: "day", t: YESTERDAY + " " + time("16:20") },
        { k: "u", t: tr("Please outline the December newsletter: a look back at the year, three short sections, friendly tone.", "Skizzier bitte den Dezember-Newsletter: Jahresrückblick, drei kurze Abschnitte, freundlicher Ton."), read: "16:20" },
        { k: "a", t: tr("Here is the outline:\n1. A thank-you to our clients\n2. Three projects of the year\n3. What is coming in January\n\nShall I write it out, about 350 words?", "Hier ist die Gliederung:\n1. Ein Dankeschön an unsere Kunden\n2. Drei Projekte des Jahres\n3. Was im Januar kommt\n\nSoll ich ihn ausschreiben, etwa 350 Wörter?") },
      ], files: [[tr("newsletter-december-outline.md", "newsletter-dezember-gliederung.md"), tr("Texts", "Texte"), tr("yesterday", "gestern")]], routines: [] },
  ];
  const archived = [{ id: "pia", name: "Pia", job: "Events", look: { hex: "1CC3B0", top: "beanie", eyes: "oval", extra: "scarf" } }];
  // Earlier conversations that belong to no agent: read only.
  const MORE = [
    { id: "c1", title: tr("Trade fair flyer: three headline ideas", "Messe-Flyer: drei Ideen für die Überschrift"), msgs: [
      { k: "day", t: tr("14 November", "14. November") },
      { k: "u", t: tr("Three headline ideas for the trade fair flyer, please. Short ones.", "Bitte drei Ideen für die Überschrift des Messe-Flyers. Kurz.") },
      { k: "a", t: tr("Three ideas:\n1. Marketing that fits on one page.\n2. Small agency, clear prices.\n3. Come by. We'll have a plan by the time you leave.", "Drei Ideen:\n1. Marketing, das auf eine Seite passt.\n2. Kleine Agentur, klare Preise.\n3. Komm vorbei. Wenn du gehst, steht der Plan.") }] },
    { id: "c2", title: tr("Website relaunch: first notes", "Website-Relaunch: erste Notizen"), msgs: [
      { k: "day", t: tr("3 November", "3. November") },
      { k: "u", t: tr("What should the new start page say first?", "Was soll die neue Startseite zuerst sagen?") },
      { k: "a", t: tr("What you do, for whom, and what it costs. In that order, in three lines.", "Was ihr macht, für wen, und was es kostet. In dieser Reihenfolge, in drei Zeilen.") }] },
  ];
  const byId = (id) => agents.find((a) => a.id === id);
  const HELPERS = agents.filter((a) => a.helper);
  const MOCHI_STEPS = [st("doc", `reads ${F.R}/${F.cmp}`, `liest ${F.R}/${F.cmp}`), st("doc", `reads ${F.M}/${F.draft}`, `liest ${F.M}/${F.draft}`), st("pencil", `writes ${F.M}/${F.quote}`, `schreibt ${F.M}/${F.quote}`)];

  // What Mochi answers in the demo. The two ready questions get a sample answer; everything else gets told, in the
  // visitor's language, that this is a demo.
  const SUGGEST = [tr("What can you do for me?", "Was kannst du für mich tun?"), tr("Summarise this week in three points.", "Fass diese Woche in drei Punkten zusammen.")];
  let storyBusy = false, storyDone = false, storyRun = 0;
  const canned = (text) => {
    if (text === SUGGEST[0]) return tr(
      `A lot of everyday work:\n- Small things I do myself: answer a question, read or change a file, write a short text.\n- For bigger work I start helpers, check what they deliver and tell you the result.\n- From the Mochi Store I learn a new kind of work with one click.\n- With a routine I work at fixed times, like the competitor check every Monday at 07:00.\n\nThis is an interactive demo with sample data. On your Mac I work in your real folders, on your own Claude or ChatGPT plan. [Download Mochi Squad for free](${DMG}).`,
      `Vieles aus dem Alltag:\n- Kleines erledige ich selbst: eine Frage beantworten, eine Datei lesen oder ändern, einen kurzen Text schreiben.\n- Für Größeres starte ich Helfer, prüfe, was sie liefern, und sage dir das Ergebnis.\n- Im Mochi Store lerne ich mit einem Klick eine neue Art von Arbeit.\n- Mit einer Routine arbeite ich zu festen Zeiten, wie beim Wettbewerbs-Check jeden Montag um 07:00.\n\nDas hier ist eine interaktive Demo mit Beispieldaten. Auf deinem Mac arbeite ich in deinen echten Ordnern, mit deinem eigenen Claude- oder ChatGPT-Abo. [Lade Mochi Squad kostenlos herunter](${DMG}).`);
    if (text === SUGGEST[1]) return tr("This week in three points:\n1. Monday: the competitor check found that two agencies raised their prices.\n", "Diese Woche in drei Punkten:\n1. Montag: Der Wettbewerbs-Check hat ergeben, dass zwei Agenturen ihre Preise erhöht haben.\n") +
      (storyDone ? tr(`2. Today: the Miller quote is checked against the competition and lies in your Miller folder as \`${F.quote}\`.\n3. Open: Miller wants the quote by Friday. Shall I draft the e-mail that goes with it?`, `2. Heute: Das Müller-Angebot ist gegen die Konkurrenz geprüft und liegt als \`${F.quote}\` in deinem Müller-Ordner.\n3. Offen: Müller will das Angebot bis Freitag. Soll ich die E-Mail dazu entwerfen?`)
        : tr("2. Today: three helpers are working on the Miller quote: research, numbers and proofreading.\n3. Open: Miller wants the quote by Friday. I'll tell you as soon as it is ready.", "2. Heute: Drei Helfer arbeiten am Müller-Angebot: Recherche, Zahlen und Lektorat.\n3. Offen: Müller will das Angebot bis Freitag. Ich melde mich, sobald es fertig ist."));
    return null;
  };
  const reply = (a, text) => {
    const snip = text.length > 60 ? text.slice(0, 57).trim() + "…" : text;
    const start = a.lead ? tr("I'd love to do that for you.", "Das würde ich gern für dich erledigen.") : a.helper ? tr("I'd add that to my task.", "Das würde ich in meinen Auftrag aufnehmen.") : tr("I'd love to write that.", "Das würde ich gern schreiben.");
    return start + " " + tr(
      `But this is an interactive demo with sample data, so I can't really start on “${snip}” here.\n\nIn Mochi Squad on your Mac I would, on your own Claude or ChatGPT plan. [Download it for free](${DMG}): it is set up in two minutes.`,
      `Aber das hier ist eine interaktive Demo mit Beispieldaten, darum kann ich mit „${snip}“ nicht wirklich loslegen.\n\nIn Mochi Squad auf deinem Mac schon, mit deinem eigenen Claude- oder ChatGPT-Abo. [Lade es kostenlos herunter](${DMG}), das dauert zwei Minuten.`);
  };
  const stepsFor = (a, text) => {
    const q = text.replace(/[`@]/g, "").trim(), snip = q.length > 32 ? q.slice(0, 30).trim() + "…" : q;
    return [a.lead ? st("brain", "reads Mochi Memory", "liest Mochi Memory") : st("doc", `reads ${F.M}/${F.draft}`, `liest ${F.M}/${F.draft}`),
      { i: "search", t: tr("searches the files: ", "sucht in den Dateien: ") + snip }, st("list", "plans the next steps", "plant die nächsten Schritte")];
  };
  const isStory = (text) => text === MILLER || (/m(i|ü|ue)ller/i.test(text) && /quote|angebot|price|preis/i.test(text));

  // The one skill of the Mochi Store, after the app's catalog (marketplace/catalog.json, version 3), without award comparisons.
  const SKILLS = [{ id: "website-studio", icon: "macwin", colors: ["E8456B", "3D6BFF"], version: 3, name: tr("Website Studio", "Website-Studio"),
    tagline: tr("Websites built around one idea: a lead figure in 3D, your choice of direction before the build, an honest check at the end.", "Webseiten um eine Idee gebaut: ein Hauptdarsteller in 3D, deine Wahl der Richtung vor dem Bau, am Ende eine ehrliche Prüfung."),
    promise: tr("A website people remember, not a template.", "Eine Webseite, an die man sich erinnert, keine Vorlage."),
    outcomes: [["sparkles", tr("One idea", "Eine Idee"), tr("A concept made for your business, carried from top to bottom.", "Ein Konzept für deinen Betrieb, von oben bis unten durchgezogen.")],
      ["cube", tr("A lead in 3D", "Ein Hauptdarsteller in 3D"), tr("A figure or object that lives on the page and makes it yours.", "Eine Figur oder ein Objekt, das auf der Seite lebt und sie zu deiner macht.")],
      ["seal", tr("An honest verdict", "Ein ehrliches Urteil"), tr("Checked honestly at the end, on phone and desktop.", "Am Ende ehrlich geprüft, auf Handy und Desktop.")]],
    needs: [tr("Claude or Codex signed in", "Claude oder Codex angemeldet"), tr("Your logo, photos or product images, if you have them", "Dein Logo, Fotos oder Produktbilder, falls vorhanden")],
    members: [
      ["Lio", tr("Research and copy", "Recherche und Texte"), tr("Finds the facts and writes words that sound like your business.", "Findet die Fakten und schreibt Texte, die nach deinem Betrieb klingen."), tr("BRIEF.md, COPY.md, the material", "BRIEF.md, COPY.md, das Material"), { hex: "1FA971", top: "none", eyes: "shiny", extra: "glasses" }],
      ["Vera", tr("Concept directions", "Konzept-Richtungen"), tr("Gives the site one idea that carries it from top to bottom.", "Gibt der Seite eine Idee, die sie von oben bis unten trägt."), tr("CONCEPT.md with two or three directions", "CONCEPT.md mit zwei oder drei Richtungen"), { hex: "E8456B", top: "crown", eyes: "happy", extra: "none" }],
      ["Kai", tr("Lead and prototypes", "Hauptdarsteller und Prototypen"), tr("Builds the lead figure and a short scene for each direction.", "Baut den Hauptdarsteller und eine kurze Szene für jede Richtung."), tr("proto/<a|b|c>/ with preview frames, for your choice", "proto/<a|b|c>/ mit Vorschau-Bildern, für deine Wahl"), { hex: "3D6BFF", top: "antenna", eyes: "focused", extra: "none" }],
      ["Mika", tr("Build", "Bau"), tr("Builds the chosen direction: the scene first, then the page around it.", "Baut die gewählte Richtung: zuerst die Szene, dann die Seite darum."), tr("site/ ready for the taste test", "site/ fertig für den Geschmackstest"), { hex: "FF7A59", top: "cap", eyes: "oval", extra: "none" }],
      ["Rosa", tr("Taste test", "Geschmackstest"), tr("Looks at the site on phone and desktop and says honestly where it falls short.", "Schaut die Seite auf Handy und Desktop an und sagt ehrlich, wo sie abfällt."), tr("CRITIQUE-<n>.md with a verdict and the five biggest gaps", "CRITIQUE-<n>.md mit Urteil und den fünf größten Lücken"), { hex: "F25F9A", top: "bear", eyes: "wink", extra: "blush" }],
      ["Tom", tr("Search and last check", "Suche und letzter Check"), tr("Makes the finished site findable and checks every word once more.", "Macht die fertige Seite auffindbar und prüft jedes Wort noch einmal."), tr("SEO-REPORT.md and the fixed texts", "SEO-REPORT.md und die korrigierten Texte"), { hex: "2BB3C0", top: "headphones", eyes: "oval", extra: "moustache" }],
    ],
    learnedSay: tr("I can build websites now, in clear steps: facts and copy first, then two or three directions for you to choose from, and only then the build. For each step I start a helper and check what it delivers.\n\nTo start I need three things:\n1. Which business or project is the site for?\n2. Do you have a logo, photos or product images?\n3. Is there a website you like the look of?",
      "Ich kann jetzt Webseiten bauen, in klaren Schritten: erst Fakten und Texte, dann zwei oder drei Richtungen zur Auswahl, und erst danach der Bau. Für jeden Schritt starte ich einen Helfer und prüfe, was er liefert.\n\nUm loszulegen, brauche ich drei Dinge:\n1. Für welchen Betrieb oder welches Projekt ist die Seite?\n2. Hast du ein Logo, Fotos oder Produktbilder?\n3. Gibt es eine Webseite, deren Stil dir gefällt?") }];

  // Mochi Memory: a small vault of linked notes. The folder names are the ones the app creates.
  const NOW = new Date(), YM = `${NOW.getFullYear()}-${pad(NOW.getMonth() + 1)}`, YMD = `${YM}-${pad(NOW.getDate())}`;
  const N = { about: tr("About me", "Über mich"), miller: tr("Miller", "Müller"), prices: tr("Prices", "Preise"), fair: tr("Trade fair 2025", "Messe 2025"), fair26: tr("Trade fair 2026", "Messe 2026") };
  const YOU = tr("added by you", "von dir");
  const NOTES = [
    { path: `01 Tagesnotizen/${YM}/${YMD}`, props: [["type", "daily"]], body: tr(
      `## Index\n- 09:41 Mochi: quote for [[${N.miller}]], prices checked against the competition\n## Details\n### Mochi, 09:41\n${N.miller} needs the quote by Friday. Three helpers started: research, numbers and proofreading. The prices come from [[${N.prices}]].`,
      `## Index\n- 09:41 Mochi: Angebot für [[${N.miller}]], Preise gegen die Konkurrenz geprüft\n## Details\n### Mochi, 09:41\n${N.miller} braucht das Angebot bis Freitag. Drei Helfer gestartet: Recherche, Zahlen und Lektorat. Die Preise kommen aus [[${N.prices}]].`) },
    { path: `02 Squads/${SQUAD}/${SQUAD}`, props: [["type", "squad"]], body: tr(
      `The overview of the squad ${SQUAD}: its agents read this note first. About you: [[${N.about}]].\n## Clients\n- [[${N.miller}]]\n## How we work\n- [[${N.prices}]]\n- [[${ROUTINE}]]\n- [[${N.fair26}]]`,
      `Die Übersicht des Squads ${SQUAD}: Seine Agenten lesen diese Notiz zuerst. Über dich: [[${N.about}]].\n## Kunden\n- [[${N.miller}]]\n## So arbeiten wir\n- [[${N.prices}]]\n- [[${ROUTINE}]]\n- [[${N.fair26}]]`) },
    { path: `02 Squads/${SQUAD}/${N.miller}`, props: [["type", "client"]], body: tr(
      `A client of [[${SQUAD}]]. #client\n- Needs the quote by Friday · Mochi · ${YMD}\n- The quote lies in the folder \`${F.M}\` · Mochi · ${YMD}\n- Its prices come from [[${N.prices}]]`,
      `Ein Kunde von [[${SQUAD}]]. #kunde\n- Braucht das Angebot bis Freitag · Mochi · ${YMD}\n- Das Angebot liegt im Ordner \`${F.M}\` · Mochi · ${YMD}\n- Die Preise kommen aus [[${N.prices}]]`) },
    { path: `02 Squads/${SQUAD}/${N.prices}`, props: [["type", "reference"]], body: tr(
      `What we charge. #prices\n- The price list is \`${F.Pr}/${F.list}\` · Mochi · ${YM}-01\n- Two agencies raised their prices at the last Monday check · Mochi · ${YMD}\n- Checked every Monday: [[${ROUTINE}]]`,
      `Was wir berechnen. #preise\n- Die Preisliste ist \`${F.Pr}/${F.list}\` · Mochi · ${YM}-01\n- Zwei Agenturen haben beim letzten Montags-Check ihre Preise erhöht · Mochi · ${YMD}\n- Jeden Montag geprüft: [[${ROUTINE}]]`) },
    { path: `03 Abläufe/${ROUTINE}`, props: [["type", "steps"]], body: tr(
      `The steps of the Monday check. #routine\n1. Read \`${F.R}/${F.rivals}\`.\n2. Open the websites and price lists of the five agencies.\n3. Compare with last week's table.\n4. Report only what changed.\n\nBelongs to [[${N.prices}]].`,
      `Die Schritte des Montags-Checks. #routine\n1. \`${F.R}/${F.rivals}\` lesen.\n2. Die Websites und Preislisten der fünf Agenturen öffnen.\n3. Mit der Tabelle der Vorwoche vergleichen.\n4. Nur melden, was sich geändert hat.\n\nGehört zu [[${N.prices}]].`) },
    { path: `09 Archiv/${N.fair}`, props: [["type", "event"]], body: tr("Notes from last year's trade fair. They no longer count; agents leave the archive out.", "Notizen von der Messe im letzten Jahr. Sie zählen nicht mehr; Agenten lassen das Archiv aus.") },
    { path: N.about, props: [["type", "person"]], body: tr(
      `What your Mochi and its helpers know about you.\n- Alex runs ${SQUAD}, a small marketing agency · ${YOU} · ${YM}-01\n- Likes short answers, the result first · Mochi · ${YM}-01\n- Works on: [[${SQUAD}]]`,
      `Was dein Mochi und seine Helfer über dich wissen.\n- Alex führt die ${SQUAD}, eine kleine Marketing-Agentur · ${YOU} · ${YM}-01\n- Mag kurze Antworten, das Ergebnis zuerst · Mochi · ${YM}-01\n- Arbeitet an: [[${SQUAD}]]`) },
  ];
  const VAULT = ["00 Eingang", "01 Tagesnotizen", "02 Squads", "03 Abläufe", "09 Archiv"];
  const VAULT_COLORS = { "": "#f5f5f5", "01 Tagesnotizen": "#ffaf38", "02 Squads": "#4d9bff", "03 Abläufe": "#00ba69", "09 Archiv": "#94a3b8" };
  const noteName = (p) => p.split("/").pop();
  const topOf = (p) => (p.includes("/") ? p.split("/")[0] : "");
  const noteAt = (p) => NOTES.find((x) => x.path === p);
  const noteByName = (n) => NOTES.find((x) => noteName(x.path) === n);
  const linksOf = (note) => [...note.body.matchAll(/\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)].map((m) => m[1]);
  const TREE = (() => {
    const top = { kids: {}, notes: [] };
    VAULT.forEach((f) => (top.kids[f] = { kids: {}, notes: [] }));
    for (const n of NOTES) { let at = top; n.path.split("/").slice(0, -1).forEach((p) => (at = at.kids[p] || (at.kids[p] = { kids: {}, notes: [] }))); at.notes.push(n); }
    return top;
  })();
  S.mem.note = N.about;
  S.mem.open = { "02 Squads": true, ["02 Squads/" + SQUAD]: true };

  // The documentation page: the words the app explains, each with its one sentence (UI/Glossary.swift) and the page of
  // the docs that says more.
  const g = (key, icon, word, text, slug, pts) => ({ key, icon, word, text, slug, pts: pts || [] });
  const GLOSS = [
    [tr("The basics", "Die Grundlagen"), [
      g("squad", "folder", "Squad", tr("One project with its own folder.", "Ein Projekt mit eigenem Ordner."), "first-project"),
      g("coordinator", "star", tr("Your Mochi", "Dein Mochi"), tr("The one assistant you talk to about everything.", "Der eine Assistent, mit dem du alles besprichst."), "meet-the-coordinator", [
        tr("Small things it does itself: answer a question, read a file, write a short text.", "Kleines erledigt er selbst: eine Frage beantworten, eine Datei lesen, einen kurzen Text schreiben."),
        tr("For larger work it starts helpers, checks what they deliver and tells you the result.", "Für Größeres startet er Helfer, prüft, was sie liefern, und sagt dir das Ergebnis."),
        tr("The Mochi at the top of the icon bar always leads back to its chat.", "Der Mochi oben in der Symbolleiste führt immer zurück in seinen Chat.")]),
      g("helper", "people", tr("Helper", "Helfer"), tr("Someone your Mochi starts for one piece of work.", "Jemand, den dein Mochi für ein Stück Arbeit startet."), "helpers", [
        tr("You do not create helpers, choose them or write to them. You tell your Mochi what you need.", "Du legst Helfer nicht an, wählst sie nicht aus und schreibst ihnen nicht. Du sagst deinem Mochi, was du brauchst."),
        tr("While a helper works, it shows as a line under the chat. A click opens its chat.", "Solange ein Helfer arbeitet, steht er als Zeile unter dem Chat. Ein Klick öffnet seinen Chat."),
        tr("A helper has the rights of your Mochi, and never more.", "Ein Helfer hat die Rechte deines Mochi und nie mehr.")]),
      g("agent", "person", tr("Permanent agent", "Fester Agent"), tr("A team member you set up yourself, with one job.", "Ein Teammitglied, das du selbst anlegst, mit einer Aufgabe."), "agents"),
      g("plan", "card", tr("Plan", "Abo"), tr("Your Mochi and its helpers work with your own Claude or ChatGPT plan.", "Dein Mochi und seine Helfer arbeiten mit deinem eigenen Claude- oder ChatGPT-Abo."), "subscriptions"),
      g("planLimit", "clock", tr("Plan limit", "Abo-Limit"), tr("Every plan allows only so much work at a time.", "Jedes Abo erlaubt nur eine bestimmte Menge Arbeit."), "plan-usage")]],
    [tr("Safety", "Sicherheit"), [
      g("approval", "hand", tr("Approval", "Freigabe"), tr("Before an important step, you are asked.", "Vor einem wichtigen Schritt wirst du gefragt."), "chat/#answering-questions"),
      g("rights", "lock", tr("Rights", "Rechte"), tr("How much your Mochi, its helpers and your agents may do on your Mac.", "Wie viel dein Mochi, seine Helfer und deine Agenten auf deinem Mac dürfen."), "access-levels", ACCESS.map((x) => x[1] + ": " + x[2]))]],
    [tr("Working together", "Zusammenarbeiten"), [
      g("routine", "clock", "Routine", tr("A task that runs by itself at set times.", "Eine Aufgabe, die zu festen Zeiten von selbst läuft."), "routines", [
        tr("It starts at a time, every few hours, when a folder changes, on a keyword from your phone or from a start link.", "Sie startet zur Uhrzeit, alle paar Stunden, wenn sich ein Ordner ändert, auf ein Stichwort vom Handy oder über einen Start-Link."),
        tr("The first three run even when Mochi Squad is closed, as long as your Mac is on and awake.", "Die ersten drei laufen auch, wenn Mochi Squad geschlossen ist, solange dein Mac an und wach ist."),
        tr("You get the result as a Mac notification and in the chat.", "Das Ergebnis bekommst du als Mitteilung auf dem Mac und im Chat.")]),
      g("skills", "cap", "Skills", tr("What your Mochi and its helpers know how to do.", "Was dein Mochi und seine Helfer können."), "skills"),
      g("showMe", "hand", tr("Show me", "Zeig's mir"), tr("Show a task once, and your Mochi can do it alone.", "Zeig eine Aufgabe einmal, und dein Mochi kann sie allein."), "show-me"),
      g("whiteboard", "board", "Whiteboard", tr("A board beside the chat that the agent draws on.", "Eine Tafel neben dem Chat, auf der der Agent zeichnet."), "whiteboard"),
      g("watcher", "eye", tr("Watcher", "Beobachter"), tr("Mochi keeps an eye on something for you.", "Mochi passt für dich auf etwas auf."), "watchers"),
      g("runningTasks", "wave", tr("Running tasks", "Laufende Aufgaben"), tr("Which Mochi is working on what right now.", "Welcher Mochi gerade woran arbeitet."), "chat/#running-tasks"),
      g("library", "books", tr("Library", "Bibliothek"), tr("Every file your Mochi, a helper or an agent made.", "Alle Dateien, die dein Mochi, ein Helfer oder ein Agent gemacht hat."), "context-and-computer/#library")]],
    [tr("Memory", "Gedächtnis"), [
      g("memory", "brain", "Mochi Memory", tr("What your Mochi knows and remembers, as notes in folders.", "Was dein Mochi weiß und sich merkt, als Notizen in Ordnern."), "memory", [
        tr("The vault is a folder of plain Markdown notes on your Mac, the same format Obsidian reads.", "Der Tresor ist ein Ordner mit einfachen Markdown-Notizen auf deinem Mac, im selben Format, das Obsidian liest."),
        tr("You can read and change every note, and every change can be taken back.", "Du kannst jede Notiz lesen und ändern, und jede Änderung lässt sich zurücknehmen."),
        tr("It never keeps passwords, keys or tokens.", "Passwörter, Schlüssel oder Tokens merkt es sich nie.")]),
      g("link", "link", "Link", tr("A connection from one note to another.", "Eine Verbindung von einer Notiz zur anderen."), "memory/#links"),
      g("net", "net", tr("Net", "Netz"), tr("A map of all your notes.", "Eine Karte aller deiner Notizen."), "memory/#the-net"),
      g("dailyNote", "cal", tr("Daily note", "Tagesnotiz"), tr("One note per day about what happened.", "Eine Notiz pro Tag darüber, was passiert ist."), "memory/#daily-notes")]],
    [tr("On the go", "Unterwegs"), [
      g("iphone", "phone", tr("iPhone app", "iPhone-App"), tr("Reach your Mac in the same Wi-Fi.", "Erreich deinen Mac im selben WLAN."), "iphone-app"),
      g("messengers", "send", "Telegram & WhatsApp", tr("Your Mochi in the messenger you already use.", "Dein Mochi im Messenger, den du schon nutzt."), "messengers"),
      g("services", "puzzle", tr("Connected services", "Verbundene Dienste"), tr("Calendar, e-mail and more for the helpers of your Mochi.", "Kalender, E-Mail und mehr für die Helfer deines Mochi."), "connectors"),
      g("marketplace", "store", "Mochi Store", tr("Apps and skills for your Mochi, with one click.", "Apps und Skills für deinen Mochi, mit einem Klick."), "marketplace", [
        tr("Click a skill, then “Teach Mochi”. No folder to choose, no agents to set up.", "Klick auf einen Skill, dann auf „Mochi beibringen“. Kein Ordner zu wählen, keine Agenten einzurichten."),
        tr("Your Mochi then writes in the chat what it can do now and what it needs from you.", "Dein Mochi schreibt danach im Chat, was er jetzt kann und was er von dir braucht."),
        tr("Nothing is published or uploaded without your yes in the chat, and your Mochi is told never to buy.", "Ohne dein Ja im Chat wird nichts veröffentlicht oder hochgeladen, und dein Mochi ist angewiesen, nie zu kaufen.")])]],
  ];
  const GLOSS_ALL = GLOSS.flatMap((x) => x[1]);
  S.docs.open = { [GLOSS[0][0]]: true };

  // ---------- small helpers ----------
  // Every avatar gets its own SVG: gradients defined in a hidden copy would not paint in a visible one.
  const avatar = (look, size, opts = {}) =>
    `<span class="av${opts.round ? " round" : ""}${opts.working ? " working" : ""}" style="width:${size}px;height:${size}px">${Mochi.render(look, opts.bare ? { plate: false } : {})}${opts.dot ? '<i class="dot"></i>' : ""}</span>`;
  const groupAvatar = (size) => {
    const keys = agents.slice(0, 3), tile = size * 0.48, shift = size * 0.26;
    const spots = [[0, -shift], [-shift, shift], [shift, shift]];
    return `<span class="grp-av" style="width:${size}px;height:${size}px">${keys.map((a, i) => `<span style="position:absolute;left:${size / 2 - tile / 2 + spots[i][0]}px;top:${size / 2 - tile / 2 + spots[i][1]}px">${avatar(a.look, tile)}</span>`).join("")}</span>`;
  };
  const providerTitle = (p) => (p === "claude" ? "Claude Code" : "Codex");
  const shortTime = (a) => (!a.time ? "" : a.time === "Yesterday" ? YESTERDAY : time(a.time));
  const dayNames = DE ? ["", "Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] : ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rhythm = (r) => (!r.days.length ? tr("daily", "täglich") : r.days.join() === "1,2,3,4,5" ? tr("Mon–Fri", "Mo–Fr") : r.days.map((d) => dayNames[d]).join(", "));
  const summary = (r) => {
    if (r.kind === "folder") return tr(`when “${r.folder}” changes`, `wenn sich „${r.folder}“ ändert`);
    if (r.kind === "hours") return tr(`every ${r.every || 4} hours`, `alle ${r.every || 4} Stunden`);
    if (r.kind === "keyword") return tr("when you write “#report”", "wenn du „#bericht“ schreibst");
    if (r.kind === "link") return tr("with its start link", "über den Start-Link");
    return rhythm(r) + tr(" at ", " um ") + pad(r.hour) + ":" + pad(r.minute);
  };
  // Run dates relative to the last Monday, so the sample never looks stale.
  const monday = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; })();
  const runDate = (offset, hm) => {
    const d = new Date(monday); d.setDate(d.getDate() + offset);
    return d.toLocaleDateString(DE ? "de-DE" : "en-US", { day: "numeric", month: "short" }) + ", " + time(hm);
  };
  const clock = (s) => { s = Math.max(0, Math.floor(s)); return s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` : `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
  const live = (a) => a.session === "working" || a.session === "ready" || a.session === "waiting";
  const working = () => agents.filter((a) => a.session === "working").length;

  // Markdown as the app shows it: paragraphs, bullet and numbered rows, `code` and links.
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  const md = (text) => text.split("\n").filter((l) => l.trim()).map((line) => {
    const m = line.match(/^(?:- |(\d+)\. )(.*)$/);
    if (m) return `<div class="li"><span>${m[1] ? m[1] + "." : "•"}</span><span>${inline(m[2])}</span></div>`;
    return `<p>${inline(line)}</p>`;
  }).join("");
  const firstLine = (text) => (text.split("\n").find((l) => l.trim()) || "").replace(/`/g, "").replace(/^[-•#* ]+/, "").slice(0, 160);

  // Redraws a part of the window. Unchanged markup is left alone, so running animations do not start over, and the
  // focus stays on the same control when its part is drawn again.
  const KEYS = ["sel", "post", "steps", "act", "suggest", "note", "fold", "skill", "learn", "doc", "dgroup", "sec", "tab", "routine", "open", "stop", "arch", "day", "info", "memmode", "netopt", "nethide", "setp"];
  const keyOf = (el) => { if (!el || !el.dataset) return null; for (const k of KEYS) if (el.dataset[k] !== undefined) return `[data-${k}="${CSS.escape(el.dataset[k])}"]`; return null; };
  const bare = (h) => h.replace(/\bm\d+/g, "m").replace(/animation-delay:-[\d.]+s/g, "");
  function redraw(el, html) {
    const plain = bare(html);
    if (el._drawn === plain) return;
    const key = el.contains(document.activeElement) ? keyOf(document.activeElement) : null;
    el._drawn = plain; el.innerHTML = html;
    if (key) el.querySelector(key)?.focus({ preventScroll: true });
  }

  // ---------- the window ----------
  root.innerHTML = `
    <div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <nav class="rail-d" aria-label="${tr("Icon bar", "Symbolleiste")}"></nav>
    <section class="chat" aria-label="Chat">
      <header class="chead"></header>
      <div class="scroll" tabindex="-1"><div class="tx" aria-live="polite"></div></div>
      <form class="compose" autocomplete="off">
        <div class="dchips"></div>
        <div class="capsule">
          <button type="button" class="round-g press" data-act="nid" aria-label="${tr("Attach images or files", "Bilder oder Dateien anhängen")}" title="${tr("Attach images or files", "Bilder oder Dateien anhängen")}">${ic("clip")}</button>
          <textarea rows="1" aria-label="${tr("Message", "Nachricht")}"></textarea>
          <button type="button" class="round-g press" data-act="nid" aria-label="${tr("Dictate", "Diktieren")}" title="${tr("Dictate", "Diktieren")}">${ic("mic")}</button>
          <button type="submit" class="send press" aria-label="${tr("Send", "Senden")}" disabled>${ic("up")}</button>
        </div>
      </form>
    </section>
    <section class="page" tabindex="-1" hidden></section>
    <aside class="panel" aria-label="${tr("Under the hood", "Unter der Haube")}" hidden></aside>
    <div class="drawer-wrap" hidden><div class="drawer-dim"></div><aside class="drawer" role="dialog" aria-label="${tr("Helpers and chats", "Helfer und Chats")}" tabindex="-1"></aside></div>
    <div class="pop usage-pop" role="dialog" aria-label="${tr("Plan usage", "Abo-Verbrauch")}" tabindex="-1" hidden></div>
    <div class="rmenu" role="menu" hidden></div>
    <div class="menu" role="menu" hidden></div>
    <div class="sheet-wrap" hidden><div class="sheet" role="dialog" aria-modal="true"></div></div>
    <div class="tour" hidden><div class="tour-ring" aria-hidden="true"></div><div class="tour-card" role="dialog" aria-modal="true" aria-label="${tr("Tour", "Tour")}"></div></div>
    <div class="notif" hidden role="button" tabindex="0"></div>
    <div class="toast" role="status" hidden></div>`;
  const $ = (s) => root.querySelector(s);
  const rail = $(".rail-d"), chatEl = $(".chat"), chead = $(".chead"), tx = $(".tx"), scroller = $(".scroll"), page = $(".page");
  const form = $(".compose"), chips = $(".dchips"), area = $("textarea"), sendBtn = $(".send"), panel = $(".panel");
  const drawerWrap = $(".drawer-wrap"), drawer = $(".drawer"), usagePop = $(".usage-pop"), railMenu = $(".rmenu"), menu = $(".menu");
  const sheetWrap = $(".sheet-wrap"), sheet = $(".sheet"), tour = $(".tour"), tourRing = $(".tour-ring"), tourCard = $(".tour-card"), notif = $(".notif"), toastEl = $(".toast");
  const scrim = document.createElement("div"); scrim.className = "scrim"; scrim.hidden = true; root.appendChild(scrim);

  // ---------- the icon bar: all the navigation there is (UI/Sidebar.swift, IconRail) ----------
  const highest = 34;
  const gaugeSvg = `<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13.5" fill="none" stroke="rgba(245,245,245,.1)" stroke-width="3"/><circle cx="15" cy="15" r="13.5" fill="none" stroke="#4d9bff" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * 13.5 * highest / 100).toFixed(1)} 200" transform="rotate(-90 15 15)"/></svg><span>${highest}</span>`;
  const atHome = () => !S.page && S.sel === "mochi" && !S.drawer;
  function drawRail() {
    const lead = byId("mochi"), n = working(), name = esc(lead.name);
    const b = (act, icon, label, on, more = "") => `<button type="button" class="rb press${on ? " on" : ""}" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}"${more}>${ic(icon)}${act === "tasks" && n ? `<span class="badge">${n}</span>` : ""}</button>`;
    redraw(rail, `<button type="button" class="rmochi press${atHome() ? " on" : ""}" data-act="home" aria-label="${name}" title="${tr(`${name}: back to your chat`, `${name}: zurück zu deinem Chat`)}"${atHome() ? ' aria-current="page"' : ""}>${avatar(lead.look, 44, { round: true })}</button>` +
      b("market", "store", tr(`Skills: teach ${lead.name} something new`, `Skills: ${lead.name} etwas Neues beibringen`), S.page === "skills") +
      b("tasks", "wave", tr("Running tasks: what is happening right now", "Laufende Aufgaben: was gerade passiert"), S.page === "tasks") +
      b("tools", "grid", tr("Tools: services, memory, helpers and earlier chats", "Werkzeuge: Dienste, Gedächtnis, Helfer und frühere Chats"), railMenu.dataset.kind === "tools" && !railMenu.hidden, ` aria-haspopup="menu" aria-expanded="${railMenu.dataset.kind === "tools" && !railMenu.hidden}"`) +
      '<span class="sp"></span>' +
      `<button type="button" class="rb gauge press${usagePop.hidden ? "" : " on"}" data-act="usage" aria-label="${tr("Plan usage", "Abo-Verbrauch")}: ${highest} %" title="${tr("Plan usage", "Abo-Verbrauch")}" aria-expanded="${!usagePop.hidden}">${gaugeSvg}</button>` +
      b("help", "help", tr("Help and feedback", "Hilfe und Feedback"), railMenu.dataset.kind === "help" && !railMenu.hidden, ` aria-haspopup="menu" aria-expanded="${railMenu.dataset.kind === "help" && !railMenu.hidden}"`) +
      b("settings", "gear", tr("Settings: language, subscriptions, messengers", "Einstellungen: Sprache, Abos, Messenger"), false));
  }

  // ---------- the drawer behind Tools › Helpers and chats (UI/Sidebar.swift, Sidebar) ----------
  const previewOf = (a) => {
    if (a.session === "waiting") return [tr("✋ needs your answer", "✋ braucht deine Antwort"), "warn"];
    if (a.session === "working") return [tr("typing …", "schreibt …"), "busy"];
    const last = [...a.msgs].reverse().find((m) => m.k === "a" || m.k === "u");
    if (!last) return [a.lead ? tr("Does it for you, and gets helpers when needed", "Erledigt es für dich und holt sich bei Bedarf Helfer") : tr("No messages yet", "Noch kein Verlauf"), ""];
    return [last.t.replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\n+(?:- |\d+\. )?/g, " "), ""];
  };
  function row(a) {
    const [prev, cls] = previewOf(a);
    return `<button type="button" class="row press${S.sel === a.id && !S.page ? " on" : ""}" data-sel="${a.id}" aria-current="${S.sel === a.id && !S.page}">
      ${avatar(a.look, 38, { working: a.session === "working", dot: live(a) })}
      <span class="meta"><span class="top"><span class="name">${esc(a.name)}${a.job ? `<small>${esc(a.job)}</small>` : ""}</span><span class="time">${shortTime(a)}</span></span>
      <span class="prev ${cls}">${esc(prev)}</span></span></button>`;
  }
  function drawDrawer() {
    drawerWrap.hidden = !S.drawer;
    if (!S.drawer) return;
    const head = `<div class="side-head">
        <button type="button" class="squad-btn press" data-act="squads" aria-haspopup="menu" aria-label="Squad: ${esc(SQUAD)}"><span>${esc(SQUAD)}</span>${ic("down")}</button>
        <span class="grow"></span>
        <button type="button" class="tool press" data-act="nid" aria-label="${tr("New permanent agent", "Neuer fester Agent")}" title="${tr("New permanent agent", "Neuer fester Agent")}">${ic("plus")}</button>
        <button type="button" class="tool press" data-act="drawer-close" aria-label="${tr("Close", "Schließen")}" title="${tr("Close", "Schließen")}">${ic("x")}</button>
      </div>`;
    let list = "";
    if (S.archive) {
      list = `<button type="button" class="ghead press" data-act="arch-back">${ic("left")}${tr("Put away", "Abgelegte Agenten")}</button>` + (archived.length
        ? archived.map((a) => `<button type="button" class="arch-row press" data-arch="${a.id}" aria-haspopup="menu">${avatar(a.look, 26)}<span>${esc(a.name)}</span></button>`).join("") +
          `<p class="arch-note">${tr("Click an agent to bring it back or delete it.", "Klick auf einen Agenten, um ihn zurückzuholen oder zu löschen.")}</p>`
        : `<p class="empty-note">${tr("Nothing archived. Right-click an agent and choose “Archive” to put it here without deleting it.", "Noch nichts archiviert. Rechtsklick auf einen Agenten › „Archivieren“ legt ihn hier ab, ohne ihn zu löschen.")}</p>`);
    } else {
      list = `<button type="button" class="row press" data-act="nid" aria-label="${tr("Squad chat", "Squad-Chat")}">${groupAvatar(38)}
        <span class="meta"><span class="top"><span class="name">Squad</span></span><span class="prev">${tr("Bring in agents with @name", "Agenten per @Name dazuholen")}</span></span></button>` +
        agents.map(row).join("") +
        (archived.length ? `<button type="button" class="ghead press" data-act="arch-open">${tr(`Put away (${archived.length})`, `Abgelegte Agenten (${archived.length})`)}${ic("right")}</button>` : "") +
        `<button type="button" class="ghead press" data-act="more-chats" aria-expanded="${S.more}">${tr("More chats", "Weitere Chats")}${ic(S.more ? "down" : "right")}</button>` +
        (S.more ? MORE.map((c) => `<button type="button" class="more-row press${S.sel === "arch:" + c.id && !S.page ? " on" : ""}" data-sel="arch:${c.id}">${ic("bubble")}<span>${esc(c.title)}</span></button>`).join("") : "");
    }
    redraw(drawer, head + `<div class="list">${list}</div>`);
  }

  // ---------- the chat (UI/ChatView.swift) ----------
  const cur = () => (S.sel.startsWith("arch:") ? null : byId(S.sel));
  const curMore = () => MORE.find((c) => "arch:" + c.id === S.sel) || null;
  function statusOf(a) {
    if (a.session === "waiting") return `<span class="dstat wait"><i></i>${tr("waiting for you", "wartet auf dich")}</span>`;
    if (a.session === "working") return `<span class="dstat busy"><i></i>${tr("typing …", "schreibt …")}</span>`;
    if (a.session === "ready") return `<span class="dstat"><i></i>online</span>`;
    return "";
  }
  function drawHead() {
    const a = cur(), old = curMore();
    if (!a) { redraw(chead, `<div class="left"></div><span class="pill-title old">${ic("bubble")}<b>${esc(old ? old.title : "")}</b></span><div class="right"></div>`); return; }
    const inside = `${avatar(a.look, 30, { round: true })}<b>${esc(a.name)}</b>${a.helper ? `<span class="pjob">${esc(a.job)}</span>` : ""}${statusOf(a)}`;
    const glass = (act, icon, label, tip, more = "") => `<button type="button" class="glass-btn press${act === "panel" && S.panel ? " on" : ""}" data-act="${act}" aria-label="${esc(label)}" title="${esc(tip)}"${more}>${ic(icon)}</button>`;
    // A helper is Mochi's for one piece of work: there is nothing to set up, so its name is not a button.
    redraw(chead, `<div class="left"></div>` + (a.helper ? `<span class="pill-title">${inside}</span>` : `<button type="button" class="pill-title press" data-act="nid" title="${tr("Edit", "Bearbeiten")}">${inside}</button>`) +
      `<div class="right">${a.helper ? "" : glass("nid", "eye", tr("Show me", "Zeig's mir"), tr(`Show me: do a task once while ${a.name} watches; afterwards ${a.name} can do it alone`, `Zeig's mir: Mach eine Aufgabe einmal vor, während ${a.name} zuschaut; danach kann ${a.name} sie allein`))}` +
      glass("nid", "display", "Whiteboard", tr("Whiteboard: the agent draws along while you talk", "Whiteboard: der Agent zeichnet mit, während ihr redet")) +
      glass("panel", "cpu", tr("Under the hood", "Unter der Haube"), tr("Under the hood: the agent's computer, routines and load", "Unter der Haube: Computer, Routinen und Auslastung des Agenten"), ` aria-expanded="${S.panel}"`) + "</div>");
  }
  // The steps as a small timeline: finished ones with a tick, the one running now with a turning ring (UI/WorkSteps.swift).
  const stepList = (steps, running) => `<ol class="stepl">${steps.map((x, i) => `<li class="${running && i === steps.length - 1 ? "cur" : ""}${x.thought ? " th" : ""}"><span class="smk">${running && i === steps.length - 1 ? "<i></i>" : ic("check")}</span>${ic(x.i)}<span>${esc(cap(x.t))}</span></li>`).join("")}</ol>`;
  // "… is working …" with the last three steps.
  function workBlock(a) {
    const steps = a.work.steps, all = !!S.allSteps[a.id], shown = all ? steps : steps.slice(-3);
    const more = steps.length > 3 ? `<button type="button" class="wmore press" data-act="steps-all" aria-expanded="${all}" title="${tr(`All ${steps.length} steps`, `Alle ${steps.length} Schritte`)}">${all ? tr("Fewer", "Weniger") : tr(`All · ${steps.length}`, `Alle · ${steps.length}`)}${ic("down")}</button>` : "";
    return `<div class="dwork" role="status" aria-label="${esc(tr(a.name + " is working", a.name + " arbeitet"))}"><div class="wh">${avatar(a.look, 24, { round: true, working: true })}<span class="wshim">${esc(tr(`${a.name} is working …`, `${a.name} arbeitet …`))}</span>${more}</div>${shown.length ? stepList(shown, true) : ""}</div>`;
  }
  // The folded "N steps" under a finished answer.
  function stepsDone(m) {
    const open = !!S.openSteps[m.id], n = m.steps.length;
    return `<div class="dsteps${open ? " open" : ""}"><button type="button" class="press" data-steps="${m.id}" aria-expanded="${open}">${ic("checkc")}${n === 1 ? tr("1 step", "1 Schritt") : tr(`${n} steps`, `${n} Schritte`)}${ic("right")}</button>${open ? stepList(m.steps, false) : ""}</div>`;
  }
  // What Mochi handed to a helper, and what a helper reported: one quiet line, opened on a click.
  function postLine(m) {
    const from = byId(m.from), open = !!S.openPosts[m.id];
    const title = m.kind === "task" ? tr(`Task from ${from.name}`, `Auftrag von ${from.name}`) : tr(`${from.name} reported`, `${from.name} hat berichtet`);
    return `<div class="hpost${open ? " open" : ""}"><button type="button" class="post-h press" data-post="${m.id}" aria-expanded="${open}" aria-label="${esc(m.kind === "task" ? title : tr(`Report from ${from.name}`, `Bericht von ${from.name}`))}">${avatar(from.look, 20)}<b>${esc(title)}</b>${open ? "" : `<span class="pv">${esc(firstLine(m.t))}</span>`}${ic("right")}</button>${open ? `<div class="post-b">${md(m.t)}</div>` : ""}</div>`;
  }
  // A file an answer names, under the message: for a PDF its first page, then the bar with the file's actions.
  function fileCard(name) {
    const fb = (icon, label) => `<button type="button" class="press" data-act="nid" aria-label="${esc(label)}" title="${esc(label)}">${ic(icon)}</button>`;
    return `<div class="fcard">${name.endsWith(".pdf") ? `<div class="fpage" aria-hidden="true"><b>${tr("Quote", "Angebot")}</b><span>${tr("Miller", "Müller")}</span><i></i><i></i><i class="s"></i><i></i><i class="s"></i><u></u></div>` : ""}
      <div class="fbar">${ic("doc")}<span class="fname">${esc(name)}</span><small>84 KB</small><span class="grow"></span>${fb("board", tr("Open on the whiteboard", "Auf dem Whiteboard öffnen"))}${fb("eye", tr("Quick Look (space bar)", "Übersicht (Leertaste)"))}${fb("folder", tr("Show in Finder", "Im Finder zeigen"))}${fb("arrowUR", tr("Open with default app", "Mit Standard-App öffnen"))}</div></div>`;
  }
  function emptyChat(a) {
    if (a.lead) return `<div class="dempty">${avatar(a.look, 88, { working: true })}<h3>${esc(a.name)}</h3><p>${esc(tr(`Just write what you need. ${a.name} does it, and gets helpers for the bigger things.`, `Schreib einfach, was du brauchst. ${a.name} erledigt es und holt sich für Größeres Helfer.`))}</p></div>`;
    const ex = [["hand", tr("Introduce yourself briefly and tell me what you can help with.", "Stell dich kurz vor und sag mir, wobei du helfen kannst.")], ["folder", tr("Look at the squad's folder and summarise it in five sentences.", "Sieh dir den Ordner des Squads an und fasse ihn in fünf Sätzen zusammen.")], ["bulb", tr("Suggest three tasks you could take on.", "Schlag mir drei Aufgaben vor, die du übernehmen könntest.")]];
    return `<div class="dempty">${avatar(a.look, 88)}<h3>${esc(a.name)}</h3><p>${esc(a.job)}</p><div class="dex">${ex.map(([i, t]) => `<button type="button" class="press" data-example="${esc(t)}">${ic(i)}<span>${esc(t)}</span>${ic("arrowUL")}</button>`).join("")}</div></div>`;
  }
  function drawTranscript(toEnd) {
    const a = cur(), old = curMore(), lines = a ? a.msgs : old ? old.msgs : [];
    const near = scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 90;
    let html = "", prev = null;
    for (const m of lines) {
      if (m.k === "day") { html += `<div class="notice" style="padding-top:${html ? 22 : 0}px;padding-bottom:4px">${esc(m.t)}</div>`; prev = null; continue; }
      const gap = prev === null ? 0 : prev === m.k ? 6 : 14;
      if (m.k === "post") html += `<div style="margin-top:${prev === "post" ? 2 : gap}px">${postLine(m)}</div>`;
      else if (m.k === "u") html += `<div class="dmsg me" style="margin-top:${gap}px"><div class="bubble">${md(m.t)}</div>${m.read ? `<span class="readl">${ic("check")}${tr("Read at ", "Gelesen um ") + time(m.read)}</span>` : ""}</div>`;
      else html += `<div class="dmsg" style="margin-top:${gap}px"><div class="says">${md(m.t)}</div>${(m.files || []).map(fileCard).join("")}${m.steps && m.steps.length ? stepsDone(m) : ""}</div>`;
      prev = m.k;
    }
    if (a && !lines.length) html = emptyChat(a);
    if (a && a.session === "working" && a.work) html += `<div style="margin-top:14px">${workBlock(a)}</div>`;
    // The helpers Mochi started, while they work: who does what, one click to look in.
    const busy = a && a.lead ? HELPERS.filter((h) => h.session === "working") : [];
    if (busy.length) html += `<div class="hstrip" style="margin-top:14px">${busy.map((h) => { const doing = h.work && h.work.steps.length ? h.work.steps[h.work.steps.length - 1].t : tr("is working …", "arbeitet …");
      return `<button type="button" class="hline press" data-sel="${h.id}" title="${esc(tr(`Open ${h.name}'s chat`, `Chat von ${h.name} öffnen`))}" aria-label="${esc(`${h.name}, ${h.job}: ${doing}`)}">${avatar(h.look, 24, { working: true })}<b>${esc(h.name)}</b><span class="hjob">${esc(h.job)}</span><span class="hdo">${esc(doing)}</span>${ic("right")}</button>`; }).join("")}</div>`;
    if (old) html += `<p class="readonly">${tr("This chat was held outside Mochi Squad and can only be read here.", "Dieser Chat wurde außerhalb von Mochi Squad geführt und lässt sich hier nur lesen.")}</p>`;
    redraw(tx, html);
    if (toEnd || near) requestAnimationFrame(() => (scroller.scrollTop = scroller.scrollHeight));
  }
  // The ready questions above the message field are the demo's own: a visitor has something to click. In the app the
  // field stands alone.
  function drawChips() {
    const a = cur();
    const list = a && a.lead ? SUGGEST.concat(storyDone && !storyBusy ? [MILLER] : []) : [];
    const html = list.map((s) => `<button type="button" class="dchip press" data-suggest="${esc(s)}">${ic("arrowUL")}${esc(s)}</button>`).join("");
    if (chips._drawn !== html) { redraw(chips, html); chips.classList.remove("at-end"); chips.scrollLeft = 0; }
    chips.hidden = !list.length;
  }
  function drawCompose() {
    const a = cur();
    form.hidden = !a;
    if (a) area.placeholder = tr(`Message ${a.name}`, `Nachricht an ${a.name}`);
    area.value = S.drafts[S.sel] || "";
    drawChips();
    sizeArea();
  }
  function sizeArea() {
    area.style.height = "auto";
    area.style.height = Math.min(150, area.scrollHeight) + "px";
    sendBtn.disabled = !area.value.trim();
  }

  // ---------- the right column: Activity and Library (UI/AgentPanel.swift) ----------
  const opt = (list, v) => list.map(([k, l]) => `<option value="${k}"${k === v ? " selected" : ""}>${esc(l)}</option>`).join("");
  function nowBox(a) {
    if (!live(a)) return "";
    const state = a.session === "waiting" ? [tr("waiting for you", "wartet auf dich"), "var(--d-warning)"] : a.session === "working" ? [tr("working", "arbeitet"), "var(--d-success)"] : [tr("ready", "bereit"), "var(--d-dim)"];
    return `<div class="pnow"><div class="h"><i style="background:${state[1]}"></i><b>${esc(tr(`${a.name} is ${state[0]}`, `${a.name} ${state[0]}`))}</b></div>${a.session === "working" && a.work ? a.work.steps.slice(-3).map((x) => `<p>${esc(x.t)}</p>`).join("") : ""}</div>`;
  }
  function settingsRows(a) {
    const models = a.provider === "claude" ? CLAUDE : CODEX, access = ACCESS.find((x) => x[0] === a.access);
    return `<div class="prows">
      <div class="prow"><span><b>${tr("Model", "Modell")}</b><small>${providerTitle(a.provider)}</small></span><select class="sel selbig" data-field="model" aria-label="${tr("Model", "Modell")}">${opt(models, a.model)}</select></div>
      <div class="prow"><span><b>${tr("Rights", "Rechte")}</b></span><select class="sel selbig" data-field="access" aria-label="${tr("Rights", "Rechte")}">${opt(ACCESS, a.access)}</select></div>
      <p class="dnote${a.access === "full" ? " warn" : ""}">${access[2]}</p>
      <div class="prow"><span><b>${tr("Use the screen", "Bildschirm bedienen")}</b>${a.computer ? `<small>${a.provider === "claude" ? tr("Apps, mouse, keyboard and Chrome", "Programme, Maus, Tastatur und Chrome") : tr("Apps and browser", "Programme und Browser")}</small>` : ""}</span><input type="checkbox" role="switch" class="switch" data-field="computer" aria-label="${tr("Use the screen", "Bildschirm bedienen")}"${a.computer ? " checked" : ""}></div>
      ${live(a) && S.restartNote[a.id] ? `<div class="prow last"><span class="dnote" style="font-size:12px">${tr("Applies after a restart.", "Gilt nach einem Neustart.")}</span><button type="button" class="pillb press" data-act="restart">${tr("Restart", "Neu starten")}</button></div>` : ""}
    </div>`;
  }
  const stripRun = (r) => ({ task: r.task, kind: r.kind, hour: r.hour, minute: r.minute, days: r.days, active: r.active, quiet: r.quiet, web: r.web, every: r.every, folder: r.folder });
  const shownRoutine = (a) => a.routines.find((r) => r.id === S.routineSel[a.id]) || a.routines[0];
  const TRIG = [["time", tr("At a time", "Zur Uhrzeit")], ["hours", tr("Every few hours", "Alle paar Stunden")], ["folder", tr("When a folder changes", "Wenn sich ein Ordner ändert")], ["keyword", tr("When I send a keyword", "Wenn ich ein Stichwort schicke")], ["link", tr("With a start link", "Über einen Start-Link")]];
  const STARTERS = [
    ["clock", tr("Every morning at 8", "Jeden Morgen um 8 Uhr"), tr("e.g. a news summary (needs web access)", "z. B. eine Nachrichten-Übersicht (braucht Webzugriff)"), "time", tr("Summarise the most important news of the day on … in five short points.", "Fasse die wichtigsten Nachrichten des Tages zu … in fünf kurzen Punkten zusammen.")],
    ["clock", tr("Every few hours", "Alle paar Stunden"), tr("e.g. sum up new files in the squad folder", "z. B. neue Dateien im Squad-Ordner zusammenfassen"), "hours", tr("Look at which files in the squad folder are new since the last run and sum them up briefly.", "Sieh nach, welche Dateien im Squad-Ordner seit dem letzten Lauf neu sind, und fasse sie kurz zusammen.")],
    ["folder", tr("When a folder changes", "Wenn sich ein Ordner ändert"), tr("e.g. sort new invoices (needs a folder and the right to change it)", "z. B. neue Rechnungen sortieren (braucht einen Ordner und das Recht, ihn zu ändern)"), "folder", tr("Sort the new invoices in the watched folder into subfolders by month.", "Sortiere die neuen Rechnungen im beobachteten Ordner nach Monat in Unterordner.")],
  ];
  function routinePanel(a) {
    const saved = a.routines, draft = S.routineDraft[a.id];
    const shown = draft || shownRoutine(a);
    let html = "";
    if (saved.length > 1) html += `<div class="rlist">${saved.map((r) => `<button type="button" class="rrow press${shown && shown.id === r.id ? " on" : ""}" data-routine="${r.id}">${ic(r.kind === "folder" ? "folder" : r.kind === "keyword" ? "hash" : r.kind === "link" ? "link" : "clock")}<span>${esc(cap(summary(r)))}</span><i class="d${r.active ? "" : " off"}"></i></button>`).join("")}</div>`;
    if (!shown) {
      return html + `<div><b style="font-size:15px;font-weight:600">${esc(tr(`Let ${a.name} work on their own`, `Lass ${a.name} von selbst arbeiten`))}</b><p class="dnote" style="font-size:12.5px;margin-top:4px">${tr("A routine repeats a task automatically. Pick when:", "Eine Routine erledigt eine Aufgabe automatisch immer wieder. Wähle, wann:")}</p></div>
        <div class="starters">${STARTERS.map((s, i) => `<button type="button" class="press" data-starter="${i}"><span class="si">${ic(s[0])}</span><span><b>${s[1]}</b><small>${s[2]}</small></span>${ic("plus")}</button>`).join("")}</div>
        <p class="tiny bellnote">${ic("bell")}<span>${tr("Runs even when Mochi Squad is closed. You get the result as a notification.", "Läuft auch, wenn Mochi Squad geschlossen ist. Das Ergebnis kommt als Mitteilung.")}</span></p>`;
    }
    const r = shown, isNew = !saved.includes(r) && !!draft;
    const edit = S.routineEdit && S.routineEdit.id === r.id ? S.routineEdit : null;
    const v = edit || r;
    const changed = !!edit && JSON.stringify(stripRun(edit)) !== JSON.stringify(stripRun(r));
    const ready = v.task.trim() && (v.kind !== "folder" || v.folder);
    const testing = S.testing === r.id;
    html += `<div class="rtop"><input type="checkbox" role="switch" class="switch" data-rf="active" aria-label="${tr("Active", "Aktiv")}"${v.active ? " checked" : ""}><span>${v.active ? tr("Active", "Aktiv") : tr("Paused", "Pausiert")}</span><span class="grow"></span>
      ${isNew ? "" : `<button type="button" class="pillb press" data-act="nid">${tr("Delete", "Löschen")}</button><button type="button" class="pillb press" data-act="r-test" title="${tr("Run once now", "Jetzt einmal ausführen")}"${testing ? " disabled" : ""}>${testing ? tr("Running …", "Läuft …") : tr("Test run", "Testlauf")}</button>`}</div>
      <div class="lbl">${tr("Task", "Auftrag")}</div><textarea class="ta" data-rf="task" placeholder="${esc(tr(`What should ${a.name} do each time?`, `Was soll ${a.name} jedes Mal tun?`))}" aria-label="${tr("Task", "Auftrag")}">${esc(v.task)}</textarea>
      <div class="lbl">${tr("When", "Wann")}</div><div class="when"><div><select class="sel selbig" data-rf="kind" aria-label="${tr("When", "Wann")}">${opt(TRIG, v.kind)}</select></div>`;
    if (v.kind === "time") {
      html += `<div class="t">${ic("clock")}<span>${esc(cap(rhythm(v)))}</span><span class="grow"></span>
        <select class="sel" data-rf="hour" aria-label="${tr("Hour", "Stunde")}">${Array.from({ length: 24 }, (_, h) => `<option value="${h}"${h === v.hour ? " selected" : ""}>${pad(h)}</option>`).join("")}</select>
        <select class="sel" data-rf="minute" aria-label="${tr("Minute", "Minute")}">${Array.from({ length: 12 }, (_, i) => i * 5).map((m) => `<option value="${m}"${m === v.minute ? " selected" : ""}>${pad(m)}</option>`).join("")}</select></div>
        <div class="days">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<button type="button" data-day="${d}" aria-pressed="${!v.days.length || v.days.includes(d)}">${dayNames[d]}</button>`).join("")}</div>`;
    } else if (v.kind === "hours") {
      html += `<div class="t">${ic("clock")}<span>${tr("Every", "Alle")}</span><select class="sel" data-rf="every" aria-label="${tr("Every", "Alle")}">${[1, 2, 3, 4, 6, 12].map((h) => `<option value="${h}"${h === (v.every || 4) ? " selected" : ""}>${h === 1 ? tr("hour", "Stunde") : tr(`${h} hours`, `${h} Stunden`)}</option>`).join("")}</select><span class="grow"></span></div>`;
    } else if (v.kind === "folder") {
      html += `<div class="t">${ic("folder")}<span style="font-weight:400;font-size:13px">${esc(v.folder ? "~/" + SQUAD + "/" + v.folder : tr("No folder chosen", "Kein Ordner gewählt"))}</span><span class="grow"></span><button type="button" class="pillb press" data-act="r-folder">${v.folder ? tr("Change", "Ändern") : tr("Choose …", "Wählen …")}</button></div>
        <p class="dnote">${tr("macOS starts the routine as soon as something in the folder changes, at most every two minutes.", "macOS startet die Routine, sobald sich im Ordner etwas ändert, höchstens alle zwei Minuten.")}</p>`;
    } else if (v.kind === "keyword") {
      html += `<div class="t">${ic("hash")}<span style="font-weight:400;font-size:13px">${tr("#report", "#bericht")}</span></div><p class="dnote">${tr("Write “#report …” to your Mochi from the paired iPhone app, Telegram or WhatsApp. The routine starts, and the rest of your message goes along as part of the task. Works while Mochi Squad is running on your Mac.", "Schreib „#bericht …“ in der gekoppelten iPhone-App, per Telegram oder WhatsApp an deinen Mochi. Die Routine startet, und der Rest deiner Nachricht geht als Teil des Auftrags mit. Mochi Squad muss dafür auf dem Mac laufen.")}</p>`;
    } else {
      html += `<div class="t">${ic("link")}<span style="font:11.5px var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">mochisquad://run?routine=…&amp;key=…</span><span class="grow"></span><button type="button" class="pillb press" data-act="nid">${tr("Copy", "Kopieren")}</button></div><p class="dnote">${tr("Open this link from Shortcuts, Raycast, a Stream Deck or a script to start the routine. Mochi Squad opens if it is closed. Anyone with the link can start the routine, so keep it to yourself.", "Öffne diesen Link aus Kurzbefehlen, Raycast, einem Stream Deck oder einem Skript, um die Routine zu starten. Mochi Squad öffnet sich, wenn es zu ist. Wer den Link hat, kann die Routine starten, also behalte ihn für dich.")}</p>`;
    }
    html += `</div>
      <label class="check"><input type="checkbox" data-rf="quiet"${v.quiet ? " checked" : ""}><span>${tr("Only tell me when there is something new", "Nur melden, wenn es etwas Neues gibt")}<small>${tr("The agent compares with its last run; quiet runs leave no message.", "Der Agent vergleicht mit seinem letzten Lauf; stille Läufe hinterlassen keine Nachricht.")}</small></span></label>
      <label class="check"><input type="checkbox" data-rf="web"${v.web ? " checked" : ""}><span>${tr("May search the web and read pages", "Darf im Internet suchen und Seiten lesen")}</span></label>
      <div class="pills"><button type="button" class="pillb primary press" data-act="r-save"${(isNew ? ready : changed && ready) ? "" : " disabled"}>${isNew ? tr("Create routine", "Routine anlegen") : tr("Save", "Speichern")}</button>${isNew ? `<button type="button" class="pillb press" data-act="r-discard">${tr("Discard", "Verwerfen")}</button>` : ""}</div>`;
    if (!isNew) {
      html += `<div class="runs"><h4>${tr("Run log", "Ablaufprotokoll")}</h4>` + (r.runs.length ? r.runs.map((run) => `<div class="run${run.fresh ? " fresh" : ""}"><div class="h"><span>${run.label || runDate(run[0], run[1])}</span><span>${run[2] === "quiet" ? tr("nothing new", "nichts Neues") : tr("done", "fertig")}</span></div>${run[3] ? `<p>${esc(run[3])}</p>` : ""}</div>`).join("")
        : `<p class="dnote" style="font-size:12.5px;margin-top:6px">${tr("No run yet. “Test run” starts the routine right away.", "Noch kein Lauf. „Testlauf“ startet die Routine sofort.")}</p>`) + "</div>";
    }
    if (!draft) html += `<button type="button" class="dashed press" data-act="r-new">${ic("plus")}${tr("New routine", "Neue Routine")}</button>`;
    return html;
  }
  function activityTab(a) {
    const sec = (title, body) => `<section class="psec"><h4>${title}</h4>${body}</section>`;
    return `<div class="pnow-slot">${nowBox(a)}</div>` + (a.helper
      ? `<p class="expl">${esc(tr(`${a.name} is a helper your Mochi started for this piece of work. It works with your Mochi's rights and is put away by itself afterwards.`, `${a.name} ist ein Helfer, den dein Mochi für diese Aufgabe gestartet hat. Er arbeitet mit den Rechten deines Mochi und wird danach von selbst abgelegt.`))}</p>`
      : sec(tr("Settings", "Einstellungen"), settingsRows(a)) + sec(tr("Routines", "Routinen"), routinePanel(a)));
  }
  function libraryTab(a) {
    if (!a.files || !a.files.length) return `<div class="libempty">${ic("books")}<p>${esc(tr(`Files ${a.name} creates or changes show up here.`, `Dateien, die ${a.name} anlegt oder ändert, erscheinen hier.`))}</p></div>`;
    return `<div class="lib">${a.files.map(([name, folder, when]) => `<button type="button" class="press" data-act="nid" aria-label="${esc(name)}"><i>${ic("doc")}</i><span><b>${esc(name)}</b><small>${esc(folder + " · " + (when || tr("just now", "gerade eben")))}</small></span></button>`).join("")}</div>
      <p class="tiny" style="padding:10px 8px 0">${tr("Files made by a command or script may be missing.", "Dateien, die ein Befehl oder Skript erzeugt hat, können fehlen.")}</p>`;
  }
  const panelShown = () => S.panel && !S.page && !!cur();
  function drawPanel(keepScroll) {
    const a = cur(), show = panelShown();
    panel.hidden = !show;
    setScrim();
    if (!show) return;
    const body = panel.querySelector(".pbody"), top = body ? body.scrollTop : 0;
    const tabs = [["activity", tr("Activity", "Aktivität")], ["library", tr("Library", "Bibliothek")]];
    redraw(panel, `<div class="sheet-grip" aria-hidden="true"></div><div class="ptabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" class="press" id="tab-${k}" data-tab="${k}" aria-selected="${S.tab === k}" aria-controls="pbody" tabindex="${S.tab === k ? 0 : -1}">${l}</button>`).join("")}
      <span class="grow"></span><button type="button" class="icon-28 press" data-act="panel" aria-label="${tr("Hide column", "Spalte ausblenden")}" title="${tr("Hide column", "Spalte ausblenden")}">${ic("x")}</button></div>
      <div class="pbody" id="pbody" role="tabpanel" aria-labelledby="tab-${S.tab}">${S.tab === "activity" ? activityTab(a) : libraryTab(a)}</div>`);
    if (keepScroll) panel.querySelector(".pbody").scrollTop = top;
  }
  // The line "… is working" with its latest steps follows along without redrawing a form someone is typing in.
  function drawNow() {
    const slot = panel.querySelector(".pnow-slot"), a = cur();
    if (slot && a && panelShown()) { slot.innerHTML = nowBox(a); panel._drawn = null; }
  }

  // ---------- pages of their own: marketplace, running tasks, memory, settings, documentation ----------
  const pageHead = (icon, title, o) => `<header class="phead">${o.back ? `<button type="button" class="pcirc press" data-act="${o.back}" aria-label="${esc(o.backLabel)}" title="${esc(o.backLabel)}">${ic("left")}</button>` : ""}<span class="psym">${ic(icon)}</span><h2>${esc(title)}</h2>${o.accessory || ""}<span class="grow"></span><div class="ptrail">${o.trailing || ""}</div><button type="button" class="pcirc press" data-act="page-close" aria-label="${esc(o.close)}" title="${esc(o.close)}">${ic("x")}</button></header>`;
  const searchField = (id, prompt, value, w) => `<label class="psearch" style="width:${w}px">${ic("search")}<input type="search" data-q="${id}" placeholder="${esc(prompt)}" aria-label="${esc(prompt)}" value="${esc(value)}"></label>`;
  const picker = (attr, options, value) => `<span class="ppick" role="group">${options.map(([k, l]) => `<button type="button" class="press" data-${attr}="${k}" aria-pressed="${k === value}">${esc(l)}</button>`).join("")}</span>`;

  // The marketplace (UI/MarketplaceView.swift): a featured skill, the grid, a page per skill.
  const art = (s, cls, inner, tag = "div") => `<${tag} class="art ${cls}" style="--a:#${s.colors[0]};--b:#${s.colors[1]}">${inner}</${tag}>`;
  const troupe = (s, size) => `<span class="troupe" aria-hidden="true">${s.members.map((m) => avatar(m[4], size, { bare: true })).join("")}</span>`;
  const learnBtn = (s, cls = "") => { const done = !!S.learned[s.id]; return `<button type="button" class="learn press ${cls}${done ? " done" : ""}" data-learn="${s.id}"${done ? " disabled" : ""}>${ic(done ? "check" : "cap")}${done ? tr("Learned", "Gelernt") : esc(tr(`Teach ${leadName()}`, `${leadName()} beibringen`))}</button>`; };
  const seal = (s) => (S.learned[s.id] ? `<span class="seal ok">${ic("check")}${tr("Learned", "Gelernt")}</span>` : `<span class="seal" title="${tr("Put together and checked by the Mochi Squad team", "Vom Mochi-Squad-Team zusammengestellt und geprüft")}">${ic("seal")}${tr("Checked", "Geprüft")}</span>`);
  function marketBody() {
    const lead = esc(leadName()), s = SKILLS.find((x) => x.id === S.market.shown);
    if (s) {
      const fact = (i, t) => `<p>${ic(i)}<span>${t}</span></p>`, rowf = (k, v) => `<div class="fr"><span>${k}</span><b>${v}</b></div>`;
      return `<div class="mk sk">
        <div class="sk-hero">${art(s, "shero", troupe(s, 118))}
          <div class="sk-id"><span class="sk-ico" style="--a:#${s.colors[0]};--b:#${s.colors[1]}">${ic(s.icon)}</span>
            <div class="sk-name"><h3>${esc(s.name)}${seal(s)}</h3><p>${esc(s.tagline)}</p><small>${tr("by Mochi Squad", "von Mochi Squad")}</small></div>
            <div class="sk-get">${learnBtn(s, "large")}<small>${S.learned[s.id] ? tr(`${lead} knows this. Just ask for it.`, `${lead} kann das schon. Frag einfach danach.`) : tr("Free · learned in one click", "Kostenlos · mit einem Klick gelernt")}</small></div></div></div>
        <div class="sk-cols"><div class="sk-main">
          <section><h5 style="color:#${s.colors[0]}">${tr("What you get", "Was du bekommst")}</h5><p class="sk-promise">${esc(s.promise)}</p>
            <div class="sk-out">${s.outcomes.map(([i, t, x]) => `<div><span>${ic(i)}</span><b>${t}</b><p>${x}</p></div>`).join("")}</div></section>
          <section><h4>${tr(`How ${lead} does it`, `So macht ${lead} das`)}</h4><p class="expl">${tr(`${lead} leads and talks to you. For each step it starts a helper, checks the result and passes it on.`, `${lead} führt und spricht mit dir. Für jeden Schritt startet er einen Helfer, prüft das Ergebnis und gibt es weiter.`)}</p>
            <div class="sk-team">${s.members.map((m, i) => `<div class="mcard" style="--c:#${m[4].hex}"><div class="mtop">${avatar(m[4], 92, { bare: true })}</div><div class="mtxt"><small>${tr("Step", "Schritt")} ${i + 1}</small><b>${m[1]}</b><p>${m[2]}</p><span>${ic("box")}${esc(m[3])}</span></div></div>`).join("")}</div></section>
        </div><aside class="sk-facts">
          <div class="fbox"><h6>${tr("What the helpers may do", "Was die Helfer dürfen")}</h6>${fact("folder", tr("Work only inside your project's folder", "Arbeiten nur im Ordner deines Projekts"))}${fact("hand", tr("Ask before anything goes online or costs money", "Fragen, bevor etwas online geht oder Geld kostet"))}${fact("lock", tr(`The same rights as ${lead}: full access only if you gave it to ${lead}`, `Dieselben Rechte wie ${lead}: Vollzugriff nur, wenn du ihn ${lead} gegeben hast`))}</div>
          <div class="fbox"><h6>${tr("What you need", "Was du brauchst")}</h6>${s.needs.map((n) => fact("checkc", n)).join("")}</div>
          <div class="fbox"><h6>Details</h6>${rowf(tr("Steps", "Schritte"), s.members.length)}${rowf(tr("Runs on", "Läuft mit"), tr("your own plan", "deinem eigenen Abo"))}${rowf(tr("Price", "Preis"), tr("Free", "Kostenlos"))}${rowf("Version", s.version)}${rowf(tr("Publisher", "Herausgeber"), "Mochi Squad")}</div>
        </aside></div></div>`;
    }
    const q = S.market.query.trim().toLowerCase();
    const found = SKILLS.filter((x) => !q || [x.name, x.tagline].concat(x.members.flatMap((m) => [m[0], m[1]])).some((t) => t.toLowerCase().includes(q)));
    const star = SKILLS[0];
    return `<div class="mk">
      ${q ? "" : art(star, "feat", `<div class="feat-txt"><span class="feat-k">${ic("star")}${tr("Featured skill", "Empfohlener Skill")}</span><h3>${esc(star.name)}</h3><p>${esc(star.tagline)}</p><div class="feat-btns">${learnBtn(star, "onart")}<button type="button" class="more-btn press" data-skill="${star.id}">${tr("Learn more", "Mehr erfahren")}</button></div></div>${troupe(star, 108)}`)}
      <div class="mk-cats"><button type="button" class="mk-chip on" aria-pressed="true" data-act="none">${ic("grid")}${tr("All", "Alle")}</button></div>
      <div><div class="mk-h"><h3>${tr("All skills", "Alle Skills")}</h3><span>${found.length}</span></div>
      ${found.length ? `<div class="mk-grid">${found.map((x) => `<button type="button" class="tile press" data-skill="${x.id}">${art(x, "tart", troupe(x, 58), "span")}<span class="tb"><span class="tn"><b>${esc(x.name)}</b>${seal(x)}</span><span class="tt">${esc(x.tagline)}</span><span class="tm"><span>${ic("list")}${tr(`${x.members.length} steps`, `${x.members.length} Schritte`)}</span><em>${tr("Free", "Kostenlos")}</em></span></span></button>`).join("")}</div>`
        : `<div class="mk-none">${avatar(byId("mochi").look, 56)}<p>${tr("No skill fits that search.", "Kein Skill passt zu dieser Suche.")}</p></div>`}</div>
      <div class="trust">${ic("seal")}<div><b>${tr("Every skill is checked by the Mochi Squad team", "Jeder Skill ist vom Mochi-Squad-Team geprüft")}</b><p>${tr(`We write the skills and test them before they appear here. A skill is a text ${lead} reads, nothing that runs by itself: helpers work with limited rights, and nothing is published or bought without your OK.`, `Wir schreiben die Skills und testen sie, bevor sie hier erscheinen. Ein Skill ist ein Text, den ${lead} liest, nichts, das von selbst läuft: Helfer arbeiten mit begrenzten Rechten, und ohne dein OK wird nichts veröffentlicht oder gekauft.`)}</p></div></div>
    </div>`;
  }

  // Running tasks (UI/ProcessesView.swift): every open session, who waits for you first.
  const RANK = { waiting: 0, working: 1, ready: 2, ended: 3 };
  const sessions = () => agents.filter((a) => a.session && !S.tasksGone[a.id]).sort((a, b) => RANK[a.session] - RANK[b.session] || b.began - a.began);
  function tasksBody() {
    const list = sessions();
    if (!list.length) return `<div class="tk"><div class="tk-none">${ic("clock")}<b>${tr("Everyone is free right now", "Gerade sind alle frei")}</b><p>${tr("As soon as a Mochi works on a task, you see it here.", "Sobald ein Mochi an etwas arbeitet, siehst du es hier.")}</p></div></div>`;
    const chip = { waiting: [tr("waits for you", "wartet auf dich"), "wait"], working: [tr("working", "arbeitet"), "busy"], ready: [tr("ready", "bereit"), ""], ended: [tr("ended", "beendet"), "off"] };
    return `<div class="tk">${list.map((a) => {
      const last = a.work && a.work.steps.length ? a.work.steps[a.work.steps.length - 1].t : a.lastStep;
      const doing = a.session === "ended" ? tr("Finished", "Fertig") : a.session === "waiting" ? tr("Waits for your answer to a question", "Wartet auf deine Antwort auf eine Frage")
        : a.session === "working" ? last || tr("Getting started …", "Legt los …") : last ? tr("Last: ", "Zuletzt: ") + last : tr("Ready for the next task", "Bereit für den nächsten Auftrag");
      const stop = a.session === "ended" ? tr("Remove from the list", "Aus der Liste nehmen") : tr(`Stop ${a.name}`, `${a.name} anhalten`);
      return `<div class="tkrow${a.session === "ended" ? " off" : ""}">${avatar(a.look, 44, { working: a.session === "working" })}
        <div class="tkm"><div class="tkh"><b>${esc(a.name)}</b>${a.job ? `<span>${esc(a.job)}</span>` : ""}<em class="tkchip ${chip[a.session][1]}"><i></i>${chip[a.session][0]}</em></div><p>${esc(doing)}</p>${a.task ? `<small>${tr("Task: ", "Auftrag: ") + esc(a.task.replace(/\x60/g, ""))}</small>` : ""}</div>
        <div class="tka">${a.session === "ended" ? `<span class="tkc">${tr("ended", "beendet")}</span>` : `<span class="tkc since" data-began="${a.began}">${clock((Date.now() - a.began) / 1000)}</span>`}
          <div><button type="button" class="pillb press" data-open="${a.id}">${tr("Open chat", "Chat öffnen")}</button><button type="button" class="pillb press" data-stop="${a.id}" aria-label="${esc(stop)}" title="${esc(stop)}">${ic(a.session === "ended" ? "x" : "stop")}</button></div></div></div>`;
    }).join("")}</div>`;
  }

  // Mochi Memory (UI/MemoryPage.swift): the vault's folders on the left, the open note beside them, or the net.
  const treeHTML = (node, depth, prefix) => Object.keys(node.kids).map((k) => {
    const path = prefix + k, open = !!S.mem.open[path];
    return `<button type="button" class="trow press" data-fold="${esc(path)}" aria-expanded="${open}" style="padding-left:${depth * 14 + 6}px"><span class="chev${open ? " open" : ""}">${ic("right")}</span><b>${esc(k)}</b></button>` + (open ? treeHTML(node.kids[k], depth + 1, path + "/") : "");
  }).join("") + node.notes.map((n) => `<button type="button" class="trow press${S.mem.note === n.path ? " on" : ""}" data-note="${esc(n.path)}" style="padding-left:${depth * 14 + 6}px">${ic("doc")}<span>${esc(noteName(n.path))}</span></button>`).join("");
  const noteInline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, name, label) => { const n = noteByName(name); return n ? `<button type="button" class="wl" data-note="${esc(n.path)}">${label || name}</button>` : `<button type="button" class="wl miss" data-act="nid" title="${tr("Not written yet", "Noch nicht geschrieben")}">${label || name}</button>`; })
    .replace(/(^|\s)#([\p{L}\d-]+)/gu, (_, sp, tag) => `${sp}<button type="button" class="tg" data-tag="${tag}">#${tag}</button>`);
  const noteBody = (text) => text.split("\n").filter((l) => l.trim()).map((line) => {
    if (line.startsWith("### ")) return `<h5>${noteInline(line.slice(4))}</h5>`;
    if (line.startsWith("## ")) return `<h4>${noteInline(line.slice(3))}</h4>`;
    const m = line.match(/^(?:- |(\d+)\. )(.*)$/);
    return m ? `<div class="li"><span>${m[1] ? m[1] + "." : "•"}</span><span>${noteInline(m[2])}</span></div>` : `<p>${noteInline(line)}</p>`;
  }).join("");
  function memoryBody() {
    const M = S.mem, q = M.query.trim().toLowerCase();
    if (M.mode === "net") return netView();
    const hits = q ? NOTES.filter((n) => q.split(/\s+/).every((w) => (n.path + " " + n.body).toLowerCase().includes(w))) : [];
    const side = q ? (hits.length ? hits.map((n) => { const line = n.body.split("\n").find((l) => l.toLowerCase().includes(q.split(/\s+/)[0])); return `<button type="button" class="hit press${M.note === n.path ? " on" : ""}" data-note="${esc(n.path)}"><b>${esc(noteName(n.path))}</b><small>${esc((line || n.path).replace(/[[\]\x60#]/g, "").slice(0, 90))}</small></button>`; }).join("")
      : `<p class="empty-note">${tr("Nothing found.", "Nichts gefunden.")}</p>`) : treeHTML(TREE, 0, "");
    const n = noteAt(M.note), tool = (icon, label, act) => `<button type="button" class="tool press" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}">${ic(icon)}</button>`;
    const linked = n ? NOTES.filter((x) => x !== n && linksOf(x).includes(noteName(n.path))) : [];
    return `<aside class="mem-side"><div class="mem-tools">${tool("pencil", tr("New note", "Neue Notiz"), "nid")}${tool("folder", tr("New folder", "Neuer Ordner"), "nid")}<span class="grow"></span>${tool("foldall", tr("Fold all", "Alles einklappen"), "mem-fold")}</div><div class="mem-tree">${side}</div></aside>
      <article class="mem-note">${n ? `<div class="note-top"><button type="button" class="tool press" data-act="mem-back" aria-label="${tr("Back", "Zurück")}" title="${tr("Back", "Zurück")}"${M.back.length ? "" : " disabled"}>${ic("left")}</button><button type="button" class="tool press" data-act="mem-fwd" aria-label="${tr("Forward", "Vorwärts")}" title="${tr("Forward", "Vorwärts")}"${M.fwd.length ? "" : " disabled"}>${ic("right")}</button>
          <span class="ncrumb">${esc(n.path.split("/").slice(0, -1).join(" › "))}</span><span class="grow"></span><button type="button" class="tool press" data-act="nid" aria-label="${tr("Earlier versions", "Frühere Versionen")}" title="${tr("Earlier versions", "Frühere Versionen")}">${ic("clock")}</button></div>
        <h3 class="note-title">${esc(noteName(n.path))}</h3>
        <div class="props">${n.props.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}<button type="button" class="press" data-act="nid">${ic("plus")}${tr("Add property", "Eigenschaft hinzufügen")}</button></div>
        <div class="note-body">${noteBody(n.body)}</div>
        ${linked.length ? `<div class="backl"><h5>${tr("Linked from", "Verlinkt von")}</h5>${linked.map((x) => `<button type="button" class="press" data-note="${esc(x.path)}">${ic("doc")}${esc(noteName(x.path))}</button>`).join("")}</div>` : ""}` : ""}</article>`;
  }
  // The net: every note a dot, every link a line; each top folder has its own colour.
  function netView() {
    const M = S.mem, name = (n) => noteName(n.path);
    let nodes = NOTES.filter((n) => !M.hide[topOf(n.path)]).map((n) => ({ n, id: n.path, label: name(n), top: topOf(n.path) }));
    if (M.missing) [...new Set(NOTES.flatMap(linksOf))].filter((l) => !noteByName(l)).forEach((l) => nodes.push({ id: "?" + l, label: l, top: "?", gone: true }));
    const edges = [];
    for (const a of nodes) if (a.n) for (const l of linksOf(a.n)) { const b = nodes.find((x) => x.label === l); if (b && b !== a) edges.push([a, b]); }
    if (M.near) {
      const keep = new Set([M.note]);
      for (let hop = 0; hop < 2; hop++) for (const [a, b] of edges) { if (keep.has(a.id)) keep.add(b.id); else if (keep.has(b.id)) keep.add(a.id); }
      nodes = nodes.filter((x) => keep.has(x.id));
    }
    const W = 900, H = 520, count = nodes.length || 1;
    nodes.forEach((x, i) => { const t = ((i + M.spin * 0.37) / count) * 2 * Math.PI - Math.PI / 2, r = i % 2 ? 0.72 : 1; x.x = W / 2 + Math.cos(t) * 300 * r; x.y = H / 2 + Math.sin(t) * 185 * r; x.deg = edges.filter((e) => e[0] === x || e[1] === x).length; });
    const lines = edges.filter(([a, b]) => nodes.includes(a) && nodes.includes(b)).map(([a, b]) => `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"/>`).join("");
    const dots = nodes.map((x) => `<g class="nd${x.id === M.note ? " on" : ""}${x.gone ? " gone" : ""}" ${x.gone ? "" : `data-note="${esc(x.id)}" tabindex="0" role="button"`} aria-label="${esc(x.label + (x.gone ? "" : ", " + (x.top || tr("top level", "oberste Ebene")) + ", " + x.deg + " " + tr("links", "Links")))}" transform="translate(${x.x.toFixed(1)} ${x.y.toFixed(1)})"><circle r="${6 + x.deg * 1.6}" fill="${x.gone ? "rgba(245,245,245,.3)" : VAULT_COLORS[x.top] || "#f5f5f5"}"/><text y="${22 + x.deg * 1.6}">${esc(x.label)}</text></g>`).join("");
    const tog = (key, label) => `<button type="button" class="pillb press" data-netopt="${key}" aria-pressed="${!!M[key]}">${label}</button>`;
    return `<div class="net"><div class="net-ctl">${tog("near", tr("Around this note", "Um diese Notiz"))}${tog("missing", tr("Missing notes", "Fehlende Notizen"))}<button type="button" class="pillb press" data-act="mem-spin">${tr("Arrange again", "Neu ordnen")}</button></div>
      <div class="net-leg">${["", ...VAULT.filter((f) => NOTES.some((n) => topOf(n.path) === f))].map((f) => `<button type="button" class="press" data-nethide="${esc(f)}" aria-pressed="${!M.hide[f]}"><i style="background:${VAULT_COLORS[f]}"></i>${esc(f || tr("Top level", "Oberste Ebene"))}</button>`).join("")}</div>
      <svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${tr("The net of your notes", "Das Netz deiner Notizen")}"><g class="ln">${lines}</g>${dots}</svg></div>`;
  }

  // Settings (UI/Onboarding.swift, SettingsView): five parts, chosen on the left.
  const SECTIONS = [["general", "person", tr("General", "Allgemein")], ["plans", "card", tr("Plans & programs", "Abos & Programme")], ["phone", "phone", tr("Phone & messengers", "Handy & Messenger")], ["mac", "display", tr("This Mac", "Dieser Mac")], ["data", "drive", tr("Data", "Daten")]];
  function settingsBody() {
    const st2 = S.settings;
    const group = (title, rows, foot) => `<section class="sgroup">${title ? `<h4>${title}</h4>` : ""}<div class="sbox">${rows}</div>${foot ? `<p class="sfoot">${foot}</p>` : ""}</section>`;
    const srow = (title, control, detail, more, key) => `<div class="srow"><div class="stx"><span>${title}</span>${detail ? `<small>${detail}${more ? ` <button type="button" class="infob press" data-info="${key}" aria-expanded="${!!S.info[key]}" aria-label="${tr("More about this", "Mehr dazu")}" title="${tr("More about this", "Mehr dazu")}">${ic("info")}</button>` : ""}</small>` : ""}${more && S.info[key] ? `<p class="smore">${more}</p>` : ""}</div>${control}</div>`;
    const text = (key, ph) => `<input type="text" class="sfield" data-set="${key}" value="${esc(st2[key])}" placeholder="${esc(ph)}" aria-label="${esc(ph)}">`;
    const sw = (key, label) => `<input type="checkbox" role="switch" class="switch" data-set="${key}" aria-label="${esc(label)}"${st2[key] ? " checked" : ""}>`;
    const btn = (label, more = "") => `<button type="button" class="pillb press" data-act="nid"${more}>${label}</button>`;
    const prog = (letter, name, state) => `<div class="srow"><span class="plogo">${letter}</span><div class="stx"><span>${name}</span><small>${state}</small></div><em class="okdot">${tr("signed in", "angemeldet")}</em></div>`;
    const plan = (name, key) => `<div class="splan"><h5>${name}</h5><div><input type="text" class="sfield" placeholder="${tr("Name, e.g. Work", "Name, z. B. Arbeit")}" aria-label="${name}: ${tr("Name, e.g. Work", "Name, z. B. Arbeit")}" data-plan="${key}">${btn(tr("Add plan", "Abo hinzufügen"))}</div></div>`;
    let body = "";
    if (S.set === "general") body =
      group(tr("You", "Du"), srow(tr("Your name", "Dein Name"), text("name", tr("First name", "Vorname"))) + srow(tr("Your Mochi", "Dein Mochi"), text("coord", "Mochi"), tr("The one you talk to about everything. Call it what you like.", "Mit ihm besprichst du alles. Nenn ihn, wie du magst."))) +
      group(tr("Language", "Sprache"), srow("App", picker("setp", [["lang:en", "English"], ["lang:de", "Deutsch"]], "lang:" + st2.lang)) + srow(tr("Dictation", "Diktat"), picker("setp", [["dictation:", tr("Like the app", "Wie die App")], ["dictation:de", "Deutsch"], ["dictation:en", "English"]], "dictation:" + st2.dictation)) +
        srow(tr("Allow Apple's servers", "Apples Server erlauben"), sw("apple", tr("Allow Apple's servers", "Apples Server erlauben")), tr("Only when this Mac cannot recognise the language itself.", "Nur wenn dieser Mac die Sprache nicht selbst erkennt."), tr("Then the recording and the names of your Mochi, its helpers and your squads go to Apple's speech recognition. Off, dictation stays on the Mac or tells you why it cannot start.", "Dann gehen die Aufnahme und die Namen deines Mochi, seiner Helfer und deiner Squads an Apples Spracherkennung. Aus bleibt das Diktat auf dem Mac oder sagt dir, warum es nicht startet."), "apple")) +
      group(tr("Help", "Hilfe"), srow("Tour", `<button type="button" class="pillb press" data-act="tour">${tr("Show again", "Noch einmal zeigen")}</button>`, tr("Shows you the most important places in the app.", "Zeigt dir die wichtigsten Stellen der App.")));
    else if (S.set === "plans") body =
      group(tr("Agent programs", "Agent-Programme"), prog("C", "Claude Code", tr("signed in with your Claude plan · 2.1.332", "mit deinem Claude-Abo angemeldet · 2.1.332")) + prog("X", "Codex", tr("signed in with your ChatGPT plan", "mit deinem ChatGPT-Abo angemeldet")), tr("You sign in inside the program with your plan. Mochi Squad stores no passwords.", "Angemeldet wird im Programm mit deinem Abo. Mochi Squad speichert keine Passwörter.")) +
      group(tr("More plans", "Weitere Abos"), plan("Claude", "claude") + plan("ChatGPT", "codex"), tr("Choose per agent which plan it works with, to spread the usage.", "Beim Agenten wählst du, mit welchem Abo er arbeitet; so verteilt sich die Nutzung.")) +
      group(tr("When a plan reaches its limit", "Wenn ein Abo am Limit ist"), srow(tr("Then", "Dann"), picker("setp", [["fallback:ask", tr("Ask me", "Fragen")], ["fallback:auto", tr("Switch on its own", "Selbst wechseln")], ["fallback:off", tr("Wait", "Warten")]], "fallback:" + st2.fallback), tr("The agent goes on with another plan of yours and comes back later.", "Der Agent macht mit einem anderen Abo von dir weiter und kommt später zurück."),
        tr("An agent whose plan is used up can go on with another plan of yours: first another plan of the same program, then the other program. A switch to the other program, and thus to another company, is always asked first.", "Ein Agent, dessen Abo aufgebraucht ist, kann mit einem anderen Abo von dir weitermachen: zuerst mit einem weiteren Abo desselben Programms, dann mit dem anderen Programm. Ein Wechsel zum anderen Programm und damit zu einer anderen Firma wird immer vorher gefragt."), "fallback"));
    else if (S.set === "phone") body = `<p class="expl">${tr("Write to your Mochi from your phone; the answers come back there.", "Schreib deinem Mochi vom Handy; die Antworten kommen dorthin zurück.")}</p>` +
      group("", ["Telegram", "WhatsApp"].reduce((rows, name) => rows + srow(name, btn(tr("Set up", "Einrichten")), tr("not set up", "nicht eingerichtet")), srow(tr("Mochi app for iPhone", "Mochi-App fürs iPhone"), btn(tr("Set up", "Einrichten")), tr("not set up", "nicht eingerichtet"))));
    else if (S.set === "mac") body = group("",
      srow(tr("Keep this Mac awake while Mochi Squad is open", "Diesen Mac wach halten, solange Mochi Squad offen ist"), sw("awake", tr("Keep this Mac awake", "Diesen Mac wach halten")), tr("For a Mac that runs your Mochi and its helpers around the clock.", "Für einen Mac, der rund um die Uhr für dich arbeitet."), tr("While an agent works, the Mac stays awake anyway; the screen may turn off. A MacBook still sleeps when its lid is closed on battery.", "Solange ein Agent arbeitet, bleibt der Mac ohnehin wach; der Bildschirm darf ausgehen. Ein zugeklapptes MacBook im Akkubetrieb schläft trotzdem."), "awake") +
      srow(tr("Wake this Mac for routines", "Diesen Mac für Routinen aufwecken"), sw("wake", tr("Wake this Mac for routines", "Diesen Mac für Routinen aufwecken")), tr("Wakes a minute before each routine, then sleeps again.", "Wacht kurz vor jeder Routine auf und schläft danach weiter."), tr("The first time, macOS asks for your admin password: only the system may wake the Mac.", "Beim ersten Mal fragt macOS nach deinem Admin-Passwort: Nur das System darf den Mac wecken."), "wake") +
      srow(tr("Mochi looks after the squad on its own", "Mochi schaut von selbst nach dem Squad"), sw("pulse", tr("Mochi looks after the squad on its own", "Mochi schaut von selbst nach dem Squad")), tr("Checks every 15 minutes and only suggests; nothing happens without you.", "Prüft alle 15 Minuten und schlägt nur vor; ohne dich passiert nichts."), tr("Quiet from 10 pm to 7 am, at most 3 suggestions a day, paused from 80 % usage of your plan.", "Ruhe von 22 bis 7 Uhr, höchstens 3 Vorschläge am Tag, Pause ab 80 % Abo-Verbrauch."), "pulse"));
    else body = group("", srow(tr("Keep in the Dock", "Im Dock behalten"), btn(tr("Keep", "Behalten"), " disabled"), tr("Mochi Squad is in the Dock.", "Mochi Squad ist im Dock.")) + srow(tr("Your data", "Deine Daten"), btn(tr("Show in Finder", "Im Finder zeigen")), "~/Library/Application Support/Mochi Squad"));
    return `<nav class="set-side" aria-label="${tr("Settings", "Einstellungen")}">${SECTIONS.map(([k, i, l]) => `<button type="button" class="press${S.set === k ? " on" : ""}" data-sec="${k}" aria-current="${S.set === k}">${ic(i)}<span>${l}</span></button>`).join("")}</nav>
      <div class="set-main"><div class="set-in"><h3>${SECTIONS.find((x) => x[0] === S.set)[2]}</h3>${body}<p class="tiny">${tr("Sample settings: changes here stay in this page.", "Beispiel-Einstellungen: Änderungen bleiben in dieser Seite.")}</p></div></div>`;
  }

  // The documentation (UI/Glossary.swift): topics on the left, an overview with cards, a search.
  const docHref = (e) => DOCS + e.slug + (e.slug.includes("#") ? "" : "/");
  function docsBody() {
    const D = S.docs, q = D.query.trim().toLowerCase(), entry = GLOSS_ALL.find((e) => e.key === D.page);
    const item = (key, icon, label) => `<button type="button" class="grow2 press${D.page === key && !q ? " on" : ""}" data-doc="${key}" aria-current="${D.page === key && !q}">${ic(icon)}<span>${esc(label)}</span></button>`;
    const side = item("", "grid", tr("Overview", "Übersicht")) + GLOSS.map(([title, entries]) => { const open = !!D.open[title]; return `<button type="button" class="ggroup press" data-dgroup="${esc(title)}" aria-expanded="${open}"><span>${esc(title)}</span><span class="chev${open ? " open" : ""}">${ic("right")}</span></button>` + (open ? entries.map((e) => item(e.key, e.icon, e.word)).join("") : ""); }).join("");
    const cards = (entries) => `<div class="gcards">${entries.map((e) => `<button type="button" class="press" data-doc="${e.key}"><span class="gsym">${ic(e.icon)}</span><b>${esc(e.word)}</b><p>${esc(e.text)}</p></button>`).join("")}</div>`;
    let main;
    if (q) { const hits = GLOSS_ALL.filter((e) => (e.word + " " + e.text + " " + e.pts.join(" ")).toLowerCase().includes(q)); main = `<div class="gl-in"><h3>${tr("Search", "Suche")}</h3>${hits.length ? cards(hits) : `<p class="expl">${tr("Nothing found.", "Nichts gefunden.")}</p>`}</div>`; }
    else if (entry) main = `<div class="gl-in gart"><button type="button" class="gback press" data-doc="">${ic("left")}${tr("Overview", "Übersicht")}</button><span class="gsym gbig">${ic(entry.icon)}</span><h3>${esc(entry.word)}</h3><p class="glead">${esc(entry.text)}</p>
      ${entry.pts.length ? `<h4>${tr("How it works", "So geht's")}</h4><ul>${entry.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      <a class="glink" href="${docHref(entry)}" target="_blank" rel="noopener">${tr("Read the whole page in the docs", "Die ganze Seite in der Doku lesen")} →</a></div>`;
    else main = `<div class="gl-in"><h3 class="gtitle">${tr("Documentation", "Dokumentation")}</h3><p class="glead">${tr("Everything about Mochi Squad, explained step by step.", "Alles über Mochi Squad, Schritt für Schritt erklärt.")}</p>${GLOSS.map(([title, entries]) => `<h4>${esc(title)}</h4>${cards(entries)}`).join("")}</div>`;
    return `<nav class="gl-side" aria-label="${tr("Topics", "Themen")}">${side}</nav><div class="gl-main">${main}</div>`;
  }

  const PAGES = {
    skills: { label: "Skills", split: false, body: marketBody, head: () => pageHead("store", "Skills", { close: tr("Close the skills", "Skills schließen"), back: S.market.shown ? "skill-back" : null, backLabel: tr("Back to all skills", "Zurück zu allen Skills"), trailing: S.market.shown ? "" : searchField("market", tr("Search skills", "Skills suchen"), S.market.query, 260) }) },
    tasks: { label: tr("Running tasks", "Laufende Aufgaben"), split: false, body: tasksBody, head: () => pageHead("wave", tr("Running tasks", "Laufende Aufgaben"), { close: tr("Back to the chat", "Zurück zum Chat"), trailing: `<span class="pcount"></span>` }) },
    memory: { label: tr("Memory", "Gedächtnis"), split: true, body: memoryBody, head: () => pageHead("brain", tr("Memory", "Gedächtnis"), { close: tr("Close the memory", "Gedächtnis schließen"), accessory: picker("memmode", [["files", tr("Files", "Dateien")], ["net", tr("Net", "Netz")]], S.mem.mode),
      trailing: `<button type="button" class="ptoday press" data-act="mem-today" title="${tr("Today's daily note: what you, your Mochi and its helpers did today", "Die Tagesnotiz von heute: was du, dein Mochi und seine Helfer heute gemacht habt")}">${ic("cal")}${tr("Today", "Heute")}</button>` + searchField("mem", tr("Search notes", "Notizen durchsuchen"), S.mem.query, 230) + `<button type="button" class="pcirc press" data-act="mem-more" aria-haspopup="menu" aria-label="${tr("More", "Mehr")}" title="${tr("More", "Mehr")}">${ic("dots")}</button>` }) },
    settings: { label: tr("Settings", "Einstellungen"), split: true, body: settingsBody, head: () => pageHead("gear", tr("Settings", "Einstellungen"), { close: tr("Close the settings", "Einstellungen schließen") }) },
    docs: { label: tr("Documentation", "Dokumentation"), split: true, body: docsBody, head: () => pageHead("book", tr("Documentation", "Dokumentation"), { close: tr("Back to the chat", "Zurück zum Chat"), trailing: searchField("docs", tr("Search", "Suchen"), S.docs.query, 240) }) },
  };
  function drawPageBody() {
    const el = page.querySelector(".pg"), def = PAGES[S.page];
    if (!el || !def) return;
    redraw(el, def.body());
    const count = page.querySelector(".pcount");
    if (count) count.textContent = working() ? tr(`${working()} working`, `${working()} arbeiten`) : "";
  }
  function drawPage() {
    const def = PAGES[S.page], key = page.contains(document.activeElement) ? keyOf(document.activeElement) : null;
    page.hidden = !def; chatEl.hidden = !!def;
    if (!def) return;
    page.setAttribute("aria-label", def.label);
    page.innerHTML = def.head() + `<div class="pg ${S.page}${def.split ? " split" : ""}"></div>`;
    drawPageBody();
    if (key) page.querySelector(key)?.focus({ preventScroll: true });
  }

  // ---------- popovers, menus, sheets, toast ----------
  let toastTimer = 0;
  function toast(html, ms = 4200) {
    toastEl.innerHTML = html; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (toastEl.hidden = true), ms);
  }
  // "Not in this demo" takes the place of the label above the window for a few seconds; another click starts over.
  const label = document.querySelector(".demo-label");
  let noteTimer = 0;
  if (label) label.innerHTML = `<span class="lbl-a">${label.innerHTML}</span><span class="lbl-b" role="status" aria-live="polite"></span>`;
  const notInDemo = () => {
    if (!label) return;
    const note = label.querySelector(".lbl-b");
    note.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5L22 20.5H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.6v.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>` +
      tr(`Not in this demo. <a href="${DMG}">Download Mochi Squad</a> to try it.`, `Gibt's in dieser Demo nicht. <a href="${DMG}">Lade Mochi Squad herunter</a>, um es auszuprobieren.`) + "</span>";
    label.classList.add("warn");
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { label.classList.remove("warn"); setTimeout(() => { if (!label.classList.contains("warn")) note.textContent = ""; }, 400); }, 4000);
  };
  let opener = null;
  const anyOpen = () => !usagePop.hidden || !railMenu.hidden || !menu.hidden || !sheetWrap.hidden;
  function setScrim() { scrim.hidden = !(phone() && (panelShown() || !usagePop.hidden || !railMenu.hidden)); }
  function closeAll(refocus) {
    const wasOpen = anyOpen();
    usagePop.hidden = railMenu.hidden = menu.hidden = sheetWrap.hidden = true;
    railMenu.dataset.kind = "";
    setScrim(); drawRail();
    if (wasOpen && refocus && opener) {
      // The part the opener stood in may have been drawn again: give the focus to the same button in its new copy.
      const key = keyOf(opener), again = document.contains(opener) ? opener : key ? [...root.querySelectorAll(key)].find((el) => el.offsetParent) : null;
      again && again.focus();
    }
  }
  // Keeps a menu inside the window.
  function clamp(el) {
    const maxLeft = root.clientWidth - el.offsetWidth - 8, maxTop = root.clientHeight - el.offsetHeight - 8;
    if (parseFloat(el.style.left) > maxLeft) el.style.left = Math.max(8, maxLeft) + "px";
    if (el.style.top && parseFloat(el.style.top) > maxTop) el.style.top = Math.max(8, maxTop) + "px";
  }
  function place(el, anchor, side) {
    // Measured on screen, placed in the window's own (unscaled) points.
    const w = root.getBoundingClientRect(), b = anchor.getBoundingClientRect(), k = scale();
    if (side === "right") { el.style.left = (b.right - w.left) / k + 10 + "px"; el.style.top = ""; el.style.bottom = Math.max(10, (w.bottom - b.bottom) / k - 10) + "px"; }
    else if (side === "right-top") { el.style.left = (b.right - w.left) / k + 10 + "px"; el.style.bottom = ""; el.style.top = Math.max(10, (b.top - w.top) / k - 12) + "px"; }
    else { el.style.left = Math.max(8, (b.left - w.left) / k) + "px"; el.style.top = (b.bottom - w.top) / k + 6 + "px"; el.style.bottom = ""; }
    clamp(el);
  }
  function openUsage(anchor) {
    const open = usagePop.hidden;
    closeAll(false);
    if (!open) return;
    const bar = (title, v, resets) => `<div class="w"><div class="r">${title}<b>${v} %</b></div><div class="bar5"><i style="width:${v}%"></i></div><small>${resets}</small></div>`;
    usagePop.innerHTML = `<div><h3>${tr("Plan usage", "Abo-Verbrauch")}</h3><p class="dnote" style="font-size:12px">${tr("What your Mochi and its helpers used of your subscriptions. You get a warning at 80 % and 95 %.", "Was dein Mochi und seine Helfer von deinen Abos verbraucht haben. Bei 80 % und 95 % bekommst du eine Warnung.")}</p></div>
      <div class="plan"><div class="h"><b>Claude · Max</b><small>${tr("as of 2 minutes ago", "Stand vor 2 Minuten")}</small></div>${bar(tr("5 hours", "5 Stunden"), 34, tr("Starts over in 2 hours", "Beginnt neu in 2 Stunden"))}${bar(tr("Week", "Woche"), 21, tr("Starts over on Thursday", "Beginnt neu am Donnerstag"))}</div>
      <div class="plan"><div class="h"><b>ChatGPT · Plus</b><small>${tr("as of 6 minutes ago", "Stand vor 6 Minuten")}</small></div>${bar(tr("5 hours", "5 Stunden"), 12, tr("Starts over in 4 hours", "Beginnt neu in 4 Stunden"))}${bar(tr("Week", "Woche"), 9, tr("Starts over on Monday", "Beginnt neu am Montag"))}</div>
      <p class="tiny">${tr("Claude plans report their numbers during chats and routine runs. A plan that has not reported yet shows none here.", "Claude-Abos melden ihre Zahlen in Chats und bei Routinen. Ein Abo, das noch nichts gemeldet hat, erscheint hier nicht.")}</p>`;
    usagePop.hidden = false;
    drawRail();
    // The icon bar was drawn again: measure the gauge's new copy.
    opener = rail.querySelector('[data-act="usage"]') || anchor;
    if (!phone()) place(usagePop, opener, "right");
    setScrim();
    usagePop.focus();
  }
  // The two small menus beside the icon bar: each entry with its icon, a title and one line on what it is for.
  let railItems = [];
  function openRailMenu(kind, anchor) {
    const open = railMenu.hidden || railMenu.dataset.kind !== kind, lead = leadName();
    closeAll(false);
    if (!open) return;
    railItems = kind === "tools" ? [
      ["brain", "Mochi Memory", tr(`What ${lead} knows and remembers about you`, `Was ${lead} über dich weiß und sich merkt`), () => openPage("memory", "tools")],
      ["puzzle", tr("Connected services", "Verbundene Dienste"), tr(`Calendar, e-mail and more that ${lead} may use`, `Kalender, E-Mail und mehr, was ${lead} nutzen darf`), () => openSheet("services")],
      ["cap", tr("Learned skills", "Gelernte Skills"), tr(`What ${lead} knows how to do`, `Was ${lead} schon kann`), () => openSheet("skills")],
      ["eye", tr("Watchers", "Beobachter"), tr(`What ${lead} keeps an eye on for you`, `Worauf ${lead} für dich aufpasst`), () => openSheet("watchers")],
      ["people", tr("Helpers and chats", "Helfer und Chats"), tr(`Who works for ${lead}, earlier chats, your folders`, `Wer für ${lead} arbeitet, frühere Chats, deine Ordner`), openDrawer],
    ] : [
      ["sparkles", tr("What's new?", "Was ist neu?"), tr("The latest changes in Mochi Squad", "Die neuesten Änderungen in Mochi Squad"), () => openSheet("news")],
      ["book", tr("Documentation", "Dokumentation"), tr("Everything about Mochi Squad, step by step", "Alles über Mochi Squad, Schritt für Schritt"), () => openPage("docs", "help")],
      ["route", tr("Show the tour again", "Tour noch einmal zeigen"), tr("A short walk through the window", "Ein kurzer Rundgang durchs Fenster"), startTour],
      ["bulb", tr("Suggest a feature", "Funktion vorschlagen"), tr("Every idea is read", "Jede Idee wird gelesen"), notInDemo],
      ["bug", tr("Report a bug", "Fehler melden"), tr("Opens a short form on GitHub", "Öffnet ein kurzes Formular auf GitHub"), notInDemo],
    ];
    railMenu.dataset.kind = kind;
    railMenu.setAttribute("aria-label", kind === "tools" ? tr("Tools", "Werkzeuge") : tr("Help and feedback", "Hilfe und Feedback"));
    railMenu.innerHTML = railItems.map((it, i) => `<button type="button" role="menuitem" class="press" data-rm="${i}"><span class="ri">${ic(it[0])}</span><span><b>${esc(it[1])}</b><small>${esc(it[2])}</small></span></button>`).join("");
    railMenu.hidden = false;
    drawRail();
    opener = rail.querySelector(`[data-act="${kind}"]`) || anchor;
    if (!phone()) place(railMenu, opener, kind === "tools" ? "right-top" : "right");
    setScrim();
    railMenu.querySelector("button").focus();
  }
  // A menu as macOS shows it: on a click (the folder, an archived agent, "…") or on a right click.
  let menuItems = [];
  function openMenu(items, anchor, point) {
    closeAll(false);
    opener = anchor; menuItems = items;
    menu.innerHTML = items.map((it, i) => (it === "-" ? "<hr>" : `<button type="button" role="menuitem" data-mi="${i}"${it.danger ? ' class="danger"' : ""}>${it.check ? ic("check") : ""}${esc(it.label)}</button>`)).join("");
    menu.hidden = false;
    if (point) { const w = root.getBoundingClientRect(), k = scale(); menu.style.left = (point.x - w.left) / k + "px"; menu.style.top = (point.y - w.top) / k + "px"; menu.style.bottom = ""; clamp(menu); }
    else place(menu, anchor);
    menu.querySelector("button").focus();
  }

  // The windows that open over the main window: connected services, learned skills, watchers, what's new.
  const SERVICES = { claude: [["Google Calendar", "ok", true], ["Gmail", "login", true], ["Notion", "ok", false]], codex: [] };
  const LIBRARY = [{ name: "meeting-notes", text: tr("Turns the transcript of a call into decisions and to-dos.", "Macht aus dem Protokoll eines Gesprächs Beschlüsse und Aufgaben."), kind: "claude" },
    { name: "brand-voice", text: tr("How Nordlicht writes: tone, words to avoid, examples.", "So schreibt Nordlicht: Ton, Wörter, die wir meiden, Beispiele."), kind: "own" }];
  const library = () => SKILLS.filter((s) => S.learned[s.id]).map((s) => ({ name: s.name, text: s.tagline, kind: "own" })).concat(LIBRARY);
  const skillRows = () => {
    const words = S.skq.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = library().filter((s) => (S.skf === "all" || s.kind === S.skf) && words.every((w) => (s.name + " " + s.text).toLowerCase().includes(w))).sort((a, b) => a.name.localeCompare(b.name));
    return shown.length ? shown.map((s) => `<div class="skrow"><span class="skb ${s.kind}">${ic("cap")}</span><div class="stx"><span>${esc(s.name)} <small>${s.kind === "claude" ? "Claude Code" : YOU}</small></span><small>${esc(s.text)}</small></div><button type="button" class="pillb press" data-act="nid">${tr("All agents", "Alle Agenten")}${ic("down")}</button><button type="button" class="tool press" data-act="nid" aria-label="${esc(tr(`More for ${s.name}`, `Mehr zu ${s.name}`))}">${ic("dots")}</button></div>`).join("")
      : `<p class="expl" style="text-align:center;padding:40px 0">${esc(tr(`No skill matches “${S.skq}”.`, `Kein Skill passt zu „${S.skq}“.`))}</p>`;
  };
  const done = `<button type="button" class="pillb primary press" data-act="sheet-done" data-first>${tr("Done", "Fertig")}</button>`;
  const SHEETS = {
    services: () => `<div class="hd"><h3>${tr("Connected services", "Verbundene Dienste")}</h3>${done}</div>
      <p class="expl">${tr("Connectors link your Mochi and its helpers to other services, for example Google Drive, Notion or your database.", "Verbundene Dienste geben deinem Mochi Zugang zu anderen Angeboten, zum Beispiel Google Drive, Notion oder deiner Datenbank.")}</p>
      <p class="tiny handn">${ic("hand")}<span>${S.svc === "claude" ? tr("Claude agents ask you before they use one.", "Claude-Agenten fragen dich, bevor sie einen nutzen.") : tr("Codex agents use them only with full access.", "Codex-Agenten nutzen sie nur mit Vollzugriff.")}</span></p>
      <div>${picker("svc", [["claude", "Claude Code"], ["codex", "Codex"]], S.svc)}</div>
      <div class="svlist">${SERVICES[S.svc].length ? SERVICES[S.svc].map(([name, state, web]) => `<div class="svrow"><span class="plogo">${name.charAt(0)}</span><div class="stx"><span>${name}</span><small><i class="dotc ${state}"></i>${state === "ok" ? tr("connected", "verbunden") : tr("sign-in needed", "Anmeldung nötig")}${web ? " · " + tr("from claude.ai", "aus claude.ai") : ""}</small></div>${state === "login" ? `<button type="button" class="pillb press" data-act="nid">${tr("Sign in", "Anmelden")}</button>` : ""}</div>`).join("")
        : `<p class="expl" style="padding:12px 0">${tr("No services connected yet.", "Noch keine Dienste verbunden.")}</p>`}</div>
      <details class="addsvc"><summary>${tr("Add your own service (for experts)", "Eigenen Dienst hinzufügen (für Profis)")}</summary><div><input type="text" class="sfield" placeholder="Name" aria-label="Name"><input type="text" class="sfield" placeholder="${tr("Address (https://…)", "Adresse (https://…)")}" aria-label="${tr("Address (https://…)", "Adresse (https://…)")}"><button type="button" class="pillb press" data-act="nid">${tr("Add", "Hinzufügen")}</button></div></details>`,
    skills: () => `<div class="hd"><h3>Skills<span class="cnt">${library().length}</span></h3><button type="button" class="pillb press" data-act="nid">${ic("plus")}${tr("Add skill …", "Skill hinzufügen …")}</button>${done}</div>
      <p class="expl">${tr("Your Mochi and its helpers use a skill on their own when a task fits it.\n\nSkills you have in Claude Code or Codex are linked automatically and stay up to date, for Claude and Codex agents alike.", "Dein Mochi und seine Helfer nutzen einen Skill von selbst, wenn eine Aufgabe dazu passt.\n\nSkills, die du in Claude Code oder Codex hast, werden automatisch verknüpft und bleiben aktuell, für Claude- und Codex-Agenten gleichermaßen.")}</p>
      <div class="skfilter">${searchField("skills", tr("Search skills", "Skills suchen"), S.skq, 220)}${picker("skf", [["all", tr("All", "Alle")], ["claude", "Claude Code"], ["own", tr("Added by you", "Von dir")]], S.skf)}</div>
      <div class="sklist">${skillRows()}</div>`,
    watchers: () => `<div class="hd"><span class="wsym">${ic("eye")}</span><div><h3>${tr("Watchers", "Beobachter")}</h3><p class="dnote" style="font-size:12.5px">${tr("They check something for you and report only when it happens.", "Sie prüfen etwas für dich und melden sich nur, wenn es eintritt.")}</p></div>${done}</div>
      <div class="wempty"><b>${tr("No watchers yet", "Noch keine Beobachter")}</b><p class="dnote" style="font-size:12.5px">${tr("Pick an idea; it lands in your Mochi's message field.", "Wähl eine Idee; sie landet im Nachrichtenfeld deines Mochi.")}</p>
        ${[["tag", tr("Tell me when the price of … falls below 200 €.", "Sag mir, wenn der Preis von … unter 200 € fällt.")], ["search", tr("Tell me when the page … shows something new.", "Sag mir, wenn auf der Seite … etwas Neues steht.")], ["cal", tr("Tell me when appointments at … become free.", "Sag mir, wenn bei … Termine frei werden.")]].map(([i, t]) => `<button type="button" class="press" data-idea="${esc(t)}">${ic(i)}<span>${esc(t)}</span>${ic("arrowUR")}</button>`).join("")}</div>`,
    news: () => {
      const item = (title, text) => `<li><b>${title}</b> ${text}</li>`;
      return `<div class="hd"><h3>${tr("What's new?", "Was ist neu?")}</h3>${done}</div>
      <h4>Version 0.7.0</h4><p class="dnote" style="font-size:12.5px">${tr("The apps of the Mochi Store are not part of this demo.", "Die Apps aus dem Mochi Store sind nicht Teil dieser Demo.")}</p><ul class="newsl">${item(tr("Job applications: sending only after your click.", "Bewerbungen: Versand erst nach deinem Klick."), tr("At most 30 a day, no double applications, and a new plan sends Monday to Friday from 8:00 to 18:00.", "Höchstens 30 am Tag, keine doppelten Bewerbungen, und ein neuer Plan sendet montags bis freitags von 8 bis 18 Uhr."))}
        ${item(tr("Results reach you while the app is closed.", "Ergebnisse kommen auch bei geschlossener App an."), tr("Mochi Squad opens in the background, tells you on the Mac and on your phone, and closes again.", "Mochi Squad öffnet sich im Hintergrund, sagt es dir auf dem Mac und auf dem Handy und schließt sich wieder."))}
        ${item(tr("Messages from your phone in Mochi's chat.", "Nachrichten vom Handy in Mochis Chat."), tr("What you write from Telegram, WhatsApp or the iPhone app shows in Mochi's chat on your Mac.", "Was du über Telegram, WhatsApp oder die iPhone-App schreibst, steht in Mochis Chat auf deinem Mac."))}
        ${item(tr("Honest store pages.", "Ehrliche Store-Seiten."), tr("Each app says where its data is stored and who gets any of it. Shopping: Mochi is told never to buy; you buy yourself.", "Jede App sagt, wo ihre Daten liegen und wer etwas davon bekommt. Shopping: Mochi ist angewiesen, nie zu kaufen; du kaufst selbst."))}
        ${item(tr("Helpers never get more rights than your Mochi.", "Helfer bekommen nie mehr Rechte als dein Mochi."), tr("If your Mochi may only look, its helpers only look too.", "Darf dein Mochi nur anschauen, schauen seine Helfer auch nur an."))}</ul>
      <h4>Version 0.4.1</h4><ul class="newsl">${item(tr("Website Studio, new.", "Website-Studio, neu."), tr("The skill builds a website around one idea: facts and copy, then two or three directions for you to choose from.", "Der Skill baut eine Webseite um eine Idee: Fakten und Texte, dann zwei oder drei Richtungen zur Auswahl."))}
        ${item(tr("Website preview.", "Webseiten-Vorschau."), tr("Mochi and its helpers see a website they build the way you would: at phone, tablet and desktop width.", "Mochi und seine Helfer sehen eine Webseite, die sie bauen, wie du sie sehen würdest: bei Handy, Tablet und Desktop."))}
        ${item(tr("For now one skill in the store:", "Vorerst ein Skill im Store:"), tr("the Website Studio. More follow once they reach its level.", "das Website-Studio. Weitere folgen, sobald sie sein Niveau erreichen."))}</ul>
      <h4>Version 0.4.0</h4><ul class="newsl">${item(tr("One Mochi.", "Ein Mochi."), tr("You talk to one assistant about everything. It does small things itself and starts helpers for the bigger ones.", "Du besprichst alles mit einem Assistenten. Kleines erledigt er selbst, für Größeres startet er Helfer."))}
        ${item(tr("One chat.", "Ein Chat."), tr("The chat list is gone. The bar on the left is all the navigation there is.", "Die Chatliste ist weg. Die Leiste links ist die ganze Navigation."))}
        ${item(tr("Skills instead of squads.", "Skills statt Squads."), tr("The Mochi Store teaches your Mochi a skill with one click.", "Im Mochi Store bringst du deinem Mochi mit einem Klick einen Skill bei."))}
        ${item(tr("Getting to know you.", "Kennenlernen."), tr("After the tour, Mochi asks what you work on and keeps what you confirmed in Mochi Memory.", "Nach der Tour fragt Mochi, woran du arbeitest, und merkt sich im Mochi Memory, was du bestätigt hast."))}
        ${item(tr("Helpers in view.", "Helfer im Blick."), tr("While helpers work, each shows as a line under the chat. Their reports are folded lines you can open.", "Solange Helfer arbeiten, steht jeder als Zeile unter dem Chat. Ihre Berichte sind eingeklappte Zeilen zum Aufklappen."))}
        ${item(tr("Fewer questions.", "Weniger Fragen."), tr("Helpers have the rights of your Mochi. A question from a helper appears in Mochi's chat.", "Helfer haben die Rechte deines Mochi. Eine Frage eines Helfers erscheint in Mochis Chat."))}
        ${item(tr("A chat that never fills up.", "Ein Chat, der nie voll wird."), tr("Your Mochi's chat sums itself up when it gets long.", "Der Chat deines Mochi fasst sich selbst zusammen, wenn er lang wird."))}</ul>
      <a class="glink" href="${DOCS}changelog/" target="_blank" rel="noopener">${tr("The full list in the docs", "Die ganze Liste in der Doku")} →</a>`;
    },
    // The little moment after learning: the helpers of the skill stand beside Mochi.
    learned: () => { const s = SKILLS.find((x) => x.id === S.sheetSkill) || SKILLS[0], lead = esc(leadName()), half = Math.ceil(s.members.length / 2), small = (m) => avatar(m[4], 56);
      return art(s, "arrive", `<span class="troupe">${s.members.slice(0, half).map(small).join("")}${avatar(byId("mochi").look, 92, { working: true })}${s.members.slice(half).map(small).join("")}</span>`) +
        `<h3>${tr(`${lead} learned “${esc(s.name)}”`, `${lead} hat „${esc(s.name)}“ gelernt`)}</h3><p class="expl">${tr(`${lead} is telling you in the chat what it can do now and what it needs from you to start.`, `${lead} schreibt dir gerade im Chat, was er jetzt kann und was er von dir braucht, um loszulegen.`)}</p>
        <div class="pills"><button type="button" class="pillb press" data-act="sheet-done">${tr("More skills", "Weitere Skills")}</button><button type="button" class="pillb primary press" data-act="learned-chat" data-first>${tr("To the chat", "Zum Chat")}</button></div>`; },
  };
  const SHEET_NAMES = { services: tr("Connected services", "Verbundene Dienste"), skills: tr("Learned skills", "Gelernte Skills"), watchers: tr("Watchers", "Beobachter"), news: tr("What's new?", "Was ist neu?"), learned: tr("Skill learned", "Skill gelernt") };
  function drawSheet() {
    sheet.className = "sheet s-" + S.sheet;
    sheet.setAttribute("aria-label", SHEET_NAMES[S.sheet]);
    sheet.innerHTML = SHEETS[S.sheet]();
  }
  function openSheet(kind) {
    const from = opener;
    closeAll(false);
    opener = from; S.sheet = kind;
    drawSheet();
    sheetWrap.hidden = false;
    sheet.scrollTop = 0;
    sheet.querySelector("[data-first]").focus();
  }
  // A Mac notification, as a routine's result arrives.
  let notifTimer = 0;
  function showNotification(title, text) {
    notif.innerHTML = `<img src="/app-icon.png" alt=""><div><b>${esc(title)}</b><span>${esc(text)}</span></div><small>${tr("now", "jetzt")}</small>`;
    notif.setAttribute("aria-label", tr(`Notification from ${title}: the result of a routine. Open its routines.`, `Mitteilung von ${title}: Ergebnis einer Routine. Die Routinen öffnen.`));
    notif.hidden = false;
    clearTimeout(notifTimer); notifTimer = setTimeout(() => (notif.hidden = true), 9000);
  }

  // The tour: a card that points at Mochi, the skills, the tools and the settings (UI/Tour.swift).
  const TOUR = [
    ["home", (n) => tr(`This is ${n}`, `Das ist ${n}`), (n) => tr(`Tell ${n} what you need. ${n} does it, and gets helpers for the bigger things by itself.`, `Sag ${n} einfach, was du brauchst. ${n} erledigt es und holt sich für Größeres selbst Helfer.`)],
    ["market", () => "Skills", (n) => tr(`Teach ${n} something new with one click: building websites, making videos, research.`, `Bring ${n} mit einem Klick etwas Neues bei: Webseiten bauen, Videos machen, Recherche.`)],
    ["tools", () => tr("Tools", "Werkzeuge"), (n) => tr(`Memory, calendar, e-mail, and a look at ${n}'s helpers: for when you want more.`, `Gedächtnis, Kalender, E-Mail und ein Blick auf die Helfer von ${n}: für später, wenn du mehr willst.`)],
    ["settings", () => tr("Settings", "Einstellungen"), () => tr("Your iPhone, messengers, more plans and this tour, any time.", "Dein iPhone, Messenger, weitere Abos und diese Tour, jederzeit.")],
    [null, () => tr("Let's get to know each other", "Lernen wir uns kennen"), (n) => tr(`${n} asks who you are and what you are working on, and remembers it from now on.`, `${n} fragt, wer du bist und woran du arbeitest, und merkt es sich von jetzt an.`)],
  ];
  function drawTour() {
    tour.hidden = S.tour === null;
    if (S.tour === null) return;
    const [act, title, text] = TOUR[S.tour], n = leadName(), last = S.tour === TOUR.length - 1;
    const anchor = act && rail.querySelector(`[data-act="${act}"]`);
    tour.classList.toggle("dim", !anchor);
    tourRing.hidden = !anchor;
    tourCard.className = "tour-card" + (anchor ? "" : " center");
    tourCard.innerHTML = `${anchor ? "" : avatar(byId("mochi").look, 72, { working: true })}<h3>${esc(title(n))}</h3><p>${esc(text(n))}</p><div class="tfoot">${last ? "" : `<span class="tdots" role="img" aria-label="${tr(`Step ${S.tour + 1} of ${TOUR.length - 1}`, `Schritt ${S.tour + 1} von ${TOUR.length - 1}`)}">${TOUR.slice(0, -1).map((_, i) => `<i class="${i === S.tour ? "on" : ""}"></i>`).join("")}</span>`}<span class="grow"></span>${last ? "" : `<button type="button" class="tskip press" data-act="tour-skip">${tr("Skip tour", "Tour überspringen")}</button>`}<button type="button" class="pillb primary press" data-act="tour-next">${last ? tr("Let's go", "Los geht's") : tr("Next", "Weiter")}</button></div>`;
    tourCard.style.left = tourCard.style.top = "";
    if (anchor) {
      const w = root.getBoundingClientRect(), b = anchor.getBoundingClientRect(), k = scale();
      const x = (b.left - w.left) / k, y = (b.top - w.top) / k, bw = b.width / k, bh = b.height / k;
      Object.assign(tourRing.style, { left: x - 6 + "px", top: y - 6 + "px", width: bw + 12 + "px", height: bh + 12 + "px" });
      if (!phone()) { tourCard.style.left = x + bw + 24 + "px"; tourCard.style.top = Math.max(12, Math.min(y - 14, root.clientHeight - tourCard.offsetHeight - 12)) + "px"; }
    }
    tourCard.querySelector('[data-act="tour-next"]').focus({ preventScroll: true });
  }
  // However the tour starts: first Mochi's chat, every page and menu closed, so the first card's subject is in sight.
  function startTour() {
    closeAll(false);
    S.sel = "mochi"; S.page = null; S.drawer = false; if (phone()) S.panel = false;
    S.tour = 0;
    drawAll();
    drawTour();
  }
  function endTour() { S.tour = null; drawTour(); area.focus({ preventScroll: true }); }

  // ---------- actions ----------
  function drawAll() { drawRail(); drawDrawer(); drawHead(); drawTranscript(true); drawCompose(); drawPanel(); drawPage(); setScrim(); }
  // What changes while Mochi and its helpers work is drawn again wherever it is on screen.
  function sync() {
    drawRail(); drawHead(); drawTranscript(); drawChips(); drawNow();
    if (S.drawer) drawDrawer();
    if (S.page === "tasks") drawPageBody();
    if (panelShown() && S.tab === "library") drawPanel(true);
  }
  function select(id) {
    S.drafts[S.sel] = area.value;
    closeAll(false);
    S.sel = id; S.page = null; S.drawer = false; S.routineEdit = null;
    if (phone()) S.panel = false;
    drawAll();
    if (cur() && !phone()) area.focus({ preventScroll: true });
  }
  function openPage(name, from) {
    S.drafts[S.sel] = area.value;
    closeAll(false);
    S.page = name; S.pageFrom = from; S.drawer = false;
    drawAll();
    page.focus({ preventScroll: true });
  }
  function closePage(refocus) {
    S.page = null;
    drawAll();
    if (refocus) (rail.querySelector(`[data-act="${S.pageFrom}"]`) || area).focus({ preventScroll: true });
  }
  function openDrawer() { S.drawer = true; S.archive = false; drawDrawer(); drawRail(); drawer.focus({ preventScroll: true }); }
  function closeDrawer(refocus) { S.drawer = false; drawDrawer(); drawRail(); if (refocus) rail.querySelector('[data-act="tools"]')?.focus({ preventScroll: true }); }
  function openNote(path, keepTrail) {
    const M = S.mem;
    if (!noteAt(path)) return;
    if (!keepTrail && M.note && M.note !== path) { M.back.push(M.note); M.fwd = []; }
    M.note = path;
    path.split("/").slice(0, -1).reduce((at, p) => { at = at ? at + "/" + p : p; M.open[at] = true; return at; }, "");
    if (M.mode !== "files") { M.mode = "files"; drawPage(); } else drawPageBody();
    const pane = page.querySelector(".mem-note");
    if (pane) pane.scrollTop = 0;
  }
  function stopSession(a) {
    if (!a) return;
    if (a.session === "ended") { S.tasksGone[a.id] = true; return sync(); }
    // The sample task runs to its end: the story on this page needs all three helpers.
    if (a.session === "working") return toast(esc(tr(`In the app this stops ${a.name} at once, and its chat history is kept. The demo lets the sample task run to its end.`, `In der App hält das ${a.name} sofort an, und der Verlauf bleibt erhalten. Die Demo lässt die Beispielaufgabe zu Ende laufen.`)), 6000);
    a.session = "ended"; a.work = null;
    sync();
  }
  function wake(a) { if (!live(a)) { a.session = "ready"; a.began = Date.now(); } delete S.tasksGone[a.id]; }
  function archiveAgent(a) {
    agents.splice(agents.indexOf(a), 1); archived.push(a);
    a.session = null;
    if (S.sel === a.id) { S.sel = "mochi"; drawAll(); } else sync();
    toast(esc(tr(`${a.name} is put away. Nothing is deleted: “Put away” at the end of the list brings it back.`, `${a.name} ist abgelegt. Gelöscht wird nichts: „Abgelegte Agenten“ am Ende der Liste holt ihn zurück.`)));
  }
  function restoreAgent(id) {
    const i = archived.findIndex((x) => x.id === id);
    if (i < 0) return;
    const a = Object.assign({ provider: "claude", model: "claude-sonnet-5-5", access: "read", time: "", msgs: [], routines: [], files: [] }, archived.splice(i, 1)[0]);
    agents.push(a); S.archive = false;
    drawDrawer();
    toast(esc(tr(`${a.name} is back, with its chats and settings.`, `${a.name} ist wieder da, mit Chats und Einstellungen.`)));
  }
  function newRoutine(a, from) {
    S.routineDraft[a.id] = Object.assign({ id: "new-" + uid(), task: "", kind: "time", hour: 8, minute: 0, days: [], active: true, quiet: false, web: false, runs: [] }, from || {});
    S.routineEdit = S.routineDraft[a.id];
    drawPanel(true);
    panel.querySelector(".ta")?.focus();
  }
  function scheduleFor(a) {
    select(a.id);
    S.panel = true; S.tab = "activity";
    drawHead(); drawPanel();
    newRoutine(a);
  }
  function learn(id) {
    const s = SKILLS.find((x) => x.id === id), lead = byId("mochi");
    if (!s || S.learned[id]) return;
    S.learned[id] = true; S.sheetSkill = id;
    drawPage();
    opener = page.querySelector(`[data-skill="${id}"]`) || page.querySelector('[data-act="page-close"]');
    openSheet("learned");
    respond(lead, s.learnedSay, [st("doc", `reads ${id}/SKILL.md`, `liest ${id}/SKILL.md`), st("brain", "reads Mochi Memory", "liest Mochi Memory")]);
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, still ? Math.min(ms, 300) : ms));
  // With "reduce motion" the sample task takes its time: fewer changes on screen, and none of them animated.
  const later = (sec, fn) => setTimeout(fn, sec * 1000 * (still ? 1.5 : 1));
  async function respond(a, text, plan) {
    wake(a);
    // A helper in the middle of Mochi's task keeps its own steps.
    const own = !a.work;
    if (own) { a.session = "working"; a.work = { steps: [] }; }
    sync();
    for (const x of own ? plan : []) { await wait(650 + Math.random() * 300); if (a.work) a.work.steps.push(x); sync(); }
    await wait(600 + Math.random() * 300);
    if (own) { a.lastStep = plan[plan.length - 1].t; a.work = null; a.session = "ready"; }
    a.msgs.push({ k: "a", t: text, steps: own ? plan : null, id: uid() });
    a.time = nowHM();
    sync();
  }
  async function send(text) {
    text = text.trim();
    const a = cur();
    if (!text || !a) return;
    area.value = ""; S.drafts[S.sel] = ""; sizeArea();
    a.msgs.push({ k: "u", t: text.replace(/`/g, "'"), read: nowHM() });
    wake(a);
    drawTranscript(true); drawRail(); drawHead();
    if (a.lead && isStory(text) && !storyBusy) {
      storyBusy = true; drawChips();
      await wait(700);
      a.msgs.push({ k: "a", t: ONIT }); a.task = text; a.time = nowHM();
      runStory(time(nowHM()));
      return sync();
    }
    await respond(a, (a.lead && canned(text)) || reply(a, text), stepsFor(a, text));
  }
  // The sample task of this page, the same as on the home page: three helpers work side by side, each reports to
  // Mochi, and Mochi tells the result. It runs once when the page opens and again when the visitor sends the task.
  function runStory(at, clock) {
    const run = ++storyRun, lead = byId("mochi"), stamp = () => clock || nowHM();
    storyBusy = true;
    for (const h of HELPERS) {
      h.session = "working"; h.began = Date.now(); h.work = { steps: [] }; delete S.tasksGone[h.id];
      h.msgs.push({ k: "day", t: TODAY + " " + at }, { k: "post", kind: "task", from: "mochi", t: h.task, id: uid() });
      for (const [sec, step] of h.plan) {
        if (!sec) h.work.steps.push(step);
        else later(sec, () => { if (run === storyRun && h.work) { h.work.steps.push(step); sync(); } });
      }
      later(h.done, () => {
        if (run !== storyRun) return;
        const steps = h.work ? h.work.steps : [];
        h.lastStep = steps.length ? steps[steps.length - 1].t : ""; h.work = null; h.session = "ready"; h.time = stamp();
        h.files = h.made.map(([name, folder]) => [name, folder, ""]);
        h.msgs.push({ k: "a", t: h.report, steps, id: uid() });
        lead.msgs.push({ k: "post", kind: "report", from: h.id, t: h.report, id: uid() });
        sync();
      });
    }
    // Mochi checks the three reports and tells the result in its own words.
    const finish = () => {
      if (run !== storyRun) return;
      if (lead.work) return later(0.5, finish);
      wake(lead);
      lead.session = "working"; lead.work = { steps: [] };
      sync();
      MOCHI_STEPS.forEach((x, i) => later(0.3 + i * 1.3, () => { if (lead.work) { lead.work.steps.push(x); sync(); } }));
      later(0.3 + MOCHI_STEPS.length * 1.3 + 0.5, () => {
        lead.lastStep = MOCHI_STEPS[MOCHI_STEPS.length - 1].t; lead.work = null; lead.session = "ready"; lead.time = stamp();
        lead.msgs.push({ k: "a", t: DONE, files: [F.quote], steps: MOCHI_STEPS, id: uid() });
        lead.files = [[F.quote, F.M, ""]].concat(lead.files.filter((f) => f[0] !== F.quote));
        storyBusy = false; storyDone = true;
        sync();
      });
    };
    later(Math.max(...HELPERS.map((h) => h.done)) + 0.7, finish);
  }

  // ---------- events ----------
  const editing = (a) => {
    const draft = S.routineDraft[a.id];
    if (draft) return (S.routineEdit = draft);
    const r = shownRoutine(a);
    if (!r) return null;
    if (!S.routineEdit || S.routineEdit.id !== r.id) S.routineEdit = { ...stripRun(r), id: r.id, days: [...r.days] };
    return S.routineEdit;
  };
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, a, [data-note], .notif");
    if (!t || !root.contains(t)) {
      if (e.target === sheetWrap) closeAll(true);
      else if (e.target.closest(".drawer-dim")) closeDrawer(false);
      else if (!e.target.closest(".pop, .menu, .rmenu, .sheet, .tour")) closeAll(false);
      return;
    }
    if (t.matches("a")) return;
    if (t === notif) { notif.hidden = true; select("mochi"); S.panel = true; S.tab = "activity"; drawHead(); drawPanel(); return; }
    const d = t.dataset, act = d.act, a = cur();
    // A second click on the button of an open menu only closes it, as on the Mac.
    const again = !menu.hidden && opener === t;
    if (!t.closest(".pop, .menu, .rmenu, .sheet, .tour") && !["usage", "tools", "help"].includes(act)) closeAll(false);
    if (again) return;
    if (d.rm !== undefined) { const it = railItems[+d.rm], from = opener; closeAll(false); opener = from; return it[3](); }
    if (d.mi !== undefined) { const it = menuItems[+d.mi]; closeAll(true); return it.run ? it.run() : notInDemo(); }
    if (d.sel) return select(d.sel);
    if (d.suggest) return send(d.suggest);
    if (d.example) { area.value = d.example; S.drafts[S.sel] = d.example; sizeArea(); area.focus(); return; }
    if (d.post) { S.openPosts[d.post] = !S.openPosts[d.post]; return drawTranscript(); }
    if (d.steps) { S.openSteps[d.steps] = !S.openSteps[d.steps]; return drawTranscript(); }
    if (d.tab) { S.tab = d.tab; drawPanel(); panel.querySelector(`[data-tab="${S.tab}"]`).focus(); return; }
    if (d.routine && a) { S.routineSel[a.id] = d.routine; S.routineEdit = null; return drawPanel(true); }
    if (d.starter && a) { const s = STARTERS[+d.starter]; return newRoutine(a, { task: s[4], kind: s[3], every: 3, folder: null }); }
    if (d.day && a) {
      const r = editing(a);
      if (!r) return;
      const day = +d.day, set = new Set(r.days.length ? r.days : [1, 2, 3, 4, 5, 6, 7]);
      set.has(day) ? set.delete(day) : set.add(day);
      if (!set.size) return;
      r.days = set.size === 7 ? [] : [...set].sort();
      return drawPanel(true);
    }
    if (d.arch) return openMenu([{ label: tr("Bring back", "Zurückholen"), run: () => restoreAgent(d.arch) }, "-", { label: tr("Delete chats …", "Chats löschen …") }, { label: tr("Delete agent …", "Agent löschen …"), danger: true }], t);
    if (d.skill) { S.market.shown = d.skill; drawPage(); page.querySelector(".pg").scrollTop = 0; page.querySelector('[data-act="skill-back"]').focus({ preventScroll: true }); return; }
    if (d.learn) return learn(d.learn);
    if (d.open) return select(d.open);
    if (d.stop) return stopSession(byId(d.stop));
    if (d.fold) { S.mem.open[d.fold] = !S.mem.open[d.fold]; return drawPageBody(); }
    if (d.note) return openNote(d.note);
    if (d.tag) { S.mem.query = "#" + d.tag; S.mem.mode = "files"; return drawPage(); }
    if (d.memmode) { S.mem.mode = d.memmode; return drawPage(); }
    if (d.netopt) { S.mem[d.netopt] = !S.mem[d.netopt]; return drawPageBody(); }
    if (d.nethide !== undefined) { S.mem.hide[d.nethide] = !S.mem.hide[d.nethide]; return drawPageBody(); }
    if (d.sec) { S.set = d.sec; drawPageBody(); page.querySelector(".set-main").scrollTop = 0; return; }
    if (d.setp) {
      const [key, value] = d.setp.split(":");
      S.settings[key] = value; drawPageBody();
      if (key === "lang" && value !== (DE ? "de" : "en")) toast(tr(`The app would now speak German. <a href="/de/demo/">Open the German demo</a>`, `Die App spräche jetzt Englisch. <a href="/demo/">Englische Demo öffnen</a>`), 6000);
      return;
    }
    if (d.info) { S.info[d.info] = !S.info[d.info]; return drawPageBody(); }
    if (d.doc !== undefined) {
      const group = GLOSS.find((x) => x[1].some((y) => y.key === d.doc)), field = page.querySelector('[data-q="docs"]');
      S.docs.page = d.doc; S.docs.query = "";
      if (field) field.value = "";
      if (group) S.docs.open = { [group[0]]: true };
      drawPageBody(); page.querySelector(".gl-main").scrollTop = 0;
      return;
    }
    if (d.dgroup) { S.docs.open[d.dgroup] = !S.docs.open[d.dgroup]; return drawPageBody(); }
    if (d.svc) { S.svc = d.svc; drawSheet(); sheet.querySelector(`[data-svc="${S.svc}"]`).focus(); return; }
    if (d.skf) { S.skf = d.skf; drawSheet(); sheet.querySelector(`[data-skf="${S.skf}"]`).focus(); return; }
    if (d.idea) { closeAll(false); select("mochi"); area.value = d.idea; S.drafts.mochi = d.idea; sizeArea(); area.focus({ preventScroll: true }); return; }
    switch (act) {
      case "home": return select("mochi");
      case "market": return S.page === "skills" ? closePage(true) : openPage("skills", "market");
      case "tasks": return openPage("tasks", "tasks");
      case "settings": return openPage("settings", "settings");
      case "tools": case "help": return openRailMenu(act, t);
      case "usage": return openUsage(t);
      case "panel": S.panel = !S.panel; drawHead(); drawPanel(); if (S.panel) panel.querySelector('[role="tab"][aria-selected="true"]').focus(); else chead.querySelector('[data-act="panel"]')?.focus(); return;
      case "steps-all": if (a) { S.allSteps[a.id] = !S.allSteps[a.id]; drawTranscript(); } return;
      case "drawer-close": return closeDrawer(true);
      case "squads": return openMenu([{ label: SQUAD, check: true, run: () => {} }, { label: tr("Website relaunch", "Website-Relaunch") }, "-", { label: tr("Add squad …", "Squad hinzufügen …") }, { label: tr("Show in Finder", "Im Finder öffnen") }, { label: tr("Remove squad from Mochi Squad …", "Squad aus Mochi Squad entfernen …"), danger: true }], t);
      case "arch-open": S.archive = true; drawDrawer(); drawer.querySelector('[data-act="arch-back"]').focus(); return;
      case "arch-back": S.archive = false; drawDrawer(); drawer.querySelector('[data-act="arch-open"]')?.focus(); return;
      case "more-chats": S.more = !S.more; return drawDrawer();
      case "page-close": return closePage(true);
      case "skill-back": { const id = S.market.shown; S.market.shown = null; drawPage(); page.querySelector(`.tile[data-skill="${id}"]`)?.focus({ preventScroll: true }); return; }
      case "mem-today": return openNote(`01 Tagesnotizen/${YM}/${YMD}`);
      case "mem-back": if (S.mem.back.length) { S.mem.fwd.push(S.mem.note); openNote(S.mem.back.pop(), true); } return;
      case "mem-fwd": if (S.mem.fwd.length) { S.mem.back.push(S.mem.note); openNote(S.mem.fwd.pop(), true); } return;
      case "mem-fold": S.mem.open = {}; return drawPageBody();
      case "mem-spin": S.mem.spin++; return drawPageBody();
      case "mem-more": return openMenu([{ label: tr("Show in Finder", "Im Finder zeigen") }, { label: tr("Open in Obsidian", "In Obsidian öffnen") }, "-", { label: tr("Folder & Obsidian …", "Ordner & Obsidian …") }], t);
      case "restart": if (a) { S.restartNote[a.id] = false; drawPanel(true); toast(tr("Session restarted with the new settings.", "Sitzung mit den neuen Einstellungen neu gestartet.")); } return;
      case "sheet-done": return closeAll(true);
      case "learned-chat": closeAll(false); return select("mochi");
      case "tour": return startTour();
      case "tour-next": if (S.tour < TOUR.length - 1) { S.tour++; drawTour(); } else endTour(); return;
      case "tour-skip": return endTour();
      case "r-new": if (a) newRoutine(a); return;
      case "r-discard": delete S.routineDraft[S.sel]; S.routineEdit = null; return drawPanel(true);
      case "r-save": {
        const draft = S.routineDraft[a.id];
        if (draft) { a.routines.push(draft); S.routineSel[a.id] = draft.id; delete S.routineDraft[a.id]; }
        else Object.assign(shownRoutine(a), stripRun(S.routineEdit));
        S.routineEdit = null; drawPanel(true);
        return toast(tr("Saved. In the app, macOS now runs it on schedule.", "Gespeichert. In der App führt macOS sie jetzt nach Plan aus."));
      }
      case "r-test": {
        const r = shownRoutine(a), text = tr("Test run in the demo: in the app the agent would do the task now and report here.", "Testlauf in der Demo: In der App würde der Agent den Auftrag jetzt erledigen und hier berichten.");
        S.testing = r.id; drawPanel(true);
        setTimeout(() => {
          S.testing = null;
          r.runs.unshift(Object.assign([0, nowHM(), "done", text], { label: tr("Just now", "Gerade eben"), fresh: true }));
          if (cur() === a && S.tab === "activity") drawPanel(true);
          showNotification(a.name, text);
        }, still ? 300 : 2400);
        return;
      }
      case "r-folder": {
        // In the app a folder dialog opens here; the demo takes a sample folder.
        const r = a && editing(a);
        if (r) { r.folder = tr("Invoices", "Rechnungen"); drawPanel(true); panel.querySelector('[data-act="r-folder"]')?.focus(); }
        return;
      }
      case "none": return;
      default: if (act) notInDemo();
    }
  });
  // A right click on someone in "Helpers and chats": a helper can be stopped or put away, a permanent agent has more.
  root.addEventListener("contextmenu", (e) => {
    const line = e.target.closest(".drawer .row[data-sel]"), a = line && byId(line.dataset.sel);
    if (!a) return;
    e.preventDefault();
    const items = a.helper ? (a.session === "working" ? [{ label: tr("Stop", "Stoppen"), run: () => stopSession(a) }] : []).concat([{ label: tr("Put away …", "Ablegen …") }])
      : [{ label: tr("New chat …", "Neuer Chat …") }, { label: tr("Edit …", "Bearbeiten …") }, { label: tr("Schedule as routine …", "Als Routine einplanen …"), run: () => scheduleFor(a) }].concat(a.lead ? [] : ["-", { label: tr("Archive …", "Archivieren …"), run: () => archiveAgent(a) }]);
    openMenu(items, line, e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : null);
  });
  scrim.addEventListener("click", () => { closeAll(false); if (S.panel) { S.panel = false; drawHead(); drawPanel(); } });
  notif.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); notif.click(); } });

  root.addEventListener("input", (e) => {
    const t = e.target, d = t.dataset, a = cur();
    if (t === area) { S.drafts[S.sel] = area.value; sizeArea(); return; }
    if (d.q === "market") { S.market.query = t.value; return drawPageBody(); }
    if (d.q === "docs") { S.docs.query = t.value; return drawPageBody(); }
    if (d.q === "mem") {
      S.mem.query = t.value;
      if (S.mem.mode !== "files") { S.mem.mode = "files"; page.querySelectorAll("[data-memmode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.memmode === "files")); }
      return drawPageBody();
    }
    if (d.q === "skills") { S.skq = t.value; sheet.querySelector(".sklist").innerHTML = skillRows(); return; }
    if (d.set && t.type === "text") { S.settings[d.set] = t.value; drawRail(); return; }
    if (d.rf === "task" && a) {
      const r = editing(a); r.task = t.value;
      const save = panel.querySelector('[data-act="r-save"]'), isNew = !!S.routineDraft[a.id];
      save.disabled = !(t.value.trim() && (isNew || JSON.stringify(stripRun(r)) !== JSON.stringify(stripRun(shownRoutine(a)))));
    }
  });
  root.addEventListener("change", (e) => {
    const t = e.target, d = t.dataset, a = cur();
    if (d.field && a) {
      if (d.field === "computer") a.computer = t.checked; else a[d.field] = t.value;
      if (live(a)) S.restartNote[a.id] = true;
      drawPanel(true); panel.querySelector(`[data-field="${d.field}"]`)?.focus(); return;
    }
    if (d.rf && d.rf !== "task" && a) {
      const r = editing(a), k = d.rf;
      r[k] = t.type === "checkbox" ? t.checked : k === "kind" ? t.value : +t.value;
      if (k === "kind" && t.value === "folder" && !r.folder) r.folder = null;
      drawPanel(true); panel.querySelector(`[data-rf="${k}"]`)?.focus(); return;
    }
    if (d.set && t.type === "checkbox") S.settings[d.set] = t.checked;
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); send(area.value); });
  area.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(area.value); }
  });
  const cycle = (stops, e) => { const i = stops.indexOf(document.activeElement); e.preventDefault(); stops[(i + (e.shiftKey ? stops.length - 1 : 1) + stops.length) % stops.length].focus(); };
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      // One layer at a time, the topmost first; from a page, esc leads back to the chat as in the app.
      if (S.tour !== null) return endTour();
      if (anyOpen()) return closeAll(true);
      if (S.drawer) return closeDrawer(true);
      if (S.panel && phone() && !S.page) { S.panel = false; drawHead(); drawPanel(); chead.querySelector('[data-act="panel"]')?.focus(); return; }
      if (S.page === "skills" && S.market.shown) { S.market.shown = null; drawPage(); return page.focus({ preventScroll: true }); }
      if (S.page) return closePage(true);
      if (!toastEl.hidden) toastEl.hidden = true;
      return;
    }
    // A dot of the net opens its note with Return or the space bar.
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("g[data-note]")) { e.preventDefault(); return openNote(e.target.dataset.note); }
    // Tabs: the arrow keys move between Activity and Library.
    if (e.target.matches('[role="tab"]') && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      S.tab = S.tab === "activity" ? "library" : "activity"; drawPanel(); panel.querySelector(`[data-tab="${S.tab}"]`).focus(); e.preventDefault();
    }
    // Menus: the arrow keys walk the items.
    const list = e.target.closest(".menu, .rmenu");
    if (list && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      const items = [...list.querySelectorAll("button")], i = items.indexOf(e.target);
      items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus(); e.preventDefault();
    }
    // A sheet and the tour keep Tab inside.
    if (e.key === "Tab" && S.tour !== null) cycle([...tourCard.querySelectorAll("button")], e);
    else if (e.key === "Tab" && !sheetWrap.hidden) cycle([...sheet.querySelectorAll("button:not(:disabled), input, select, summary, a")], e);
  });

  // Live bits: the clocks of the running tasks.
  setInterval(() => {
    root.querySelectorAll(".since").forEach((el) => (el.textContent = clock((Date.now() - +el.dataset.began) / 1000)));
  }, 1000);

  // The window keeps the app's native 1480 × 936 points and is scaled to the page as a whole.
  const stage = root.parentElement;
  // It fits the width and the height of the screen, so the whole window is visible without scrolling. Where that would
  // make it smaller than 0.55 (or the screen is narrower than 900 px), the stacked phone layout takes over.
  const MIN = 0.55;
  let fitted = 1;
  function scale() { return phone() ? 1 : fitted; }
  function fit() {
    const html = document.documentElement, was = phone();
    const top = stage.getBoundingClientRect().top + scrollY;
    const byWidth = stage.clientWidth / 1480, byHeight = (innerHeight - top - 16) / 936;
    fitted = Math.min(1, byWidth, byHeight);
    const stacked = innerWidth < 900 || fitted < MIN;
    html.classList.toggle("stacked", stacked);
    stage.style.setProperty("--s", scale().toFixed(4));
    if (was !== stacked) { S.panel = false; closeAll(false); drawAll(); }
    if (S.tour !== null) drawTour();
  }
  chips.addEventListener("scroll", () => chips.classList.toggle("at-end", chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 4), { passive: true });
  addEventListener("resize", fit);

  runStory(time("09:41"), "09:42");
  drawAll();
  fit();
})();
