// Mochi Squad demo: a clickable copy of the Mac app's main window with sample data.
// Everything happens in this page: nothing is sent anywhere, no request leaves the browser.
(() => {
  const root = document.getElementById("demo");
  if (!root || !window.Mochi) return;
  const DE = document.documentElement.lang === "de";
  const tr = (en, de) => (DE ? de : en);
  const DMG = "https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = () => document.documentElement.classList.contains("stacked");

  // ---------- icons (drawn after the SF Symbols the app uses) ----------
  const P = {
    plus: "M12 5v14M5 12h14", wave: "M3 12h4l2.2-6 4 12 2.3-6H21",
    puzzle: "M10 3.6a2 2 0 0 1 4 0V5h4v4h-1.4a2 2 0 0 0 0 4H18v5h-4v-1.4a2 2 0 0 0-4 0V18H6v-5h1.4a2 2 0 0 0 0-4H6V5h4z",
    cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2.2 9 2.2 12 0v-5M22 9v5",
    brain: "M9.5 4.5A2.7 2.7 0 0 0 6.6 7 3 3 0 0 0 4.5 12a3 3 0 0 0 2 4.8A3 3 0 0 0 12 18V6a2.6 2.6 0 0 0-2.5-1.5zM14.5 4.5A2.7 2.7 0 0 1 17.4 7a3 3 0 0 1 2.1 5 3 3 0 0 1-2 4.8A3 3 0 0 1 12 18",
    rocket: "M9.5 14.5l-3-3M10 9.5c3-4.6 6.5-6 10-6 0 3.5-1.4 7-6 10l-2 1-3-3zM7.5 10.5H4.5l2.6-3h3.4M13.5 16.5v3l3-2.6v-3.4M5.5 18.5c.3-1.6 1-2.6 2.2-2.8.5 1 .2 2.4-2.2 2.8z",
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
    bug: "M8 10.5a4 4 0 0 1 8 0V15a4 4 0 0 1-8 0zM12 10v9M9.5 6.5l1 1.5M14.5 6.5l-1 1.5M3.5 12.5H8M16 12.5h4.5M4.5 18.5l3.5-2M19.5 18.5l-3.5-2M4.5 7.5l3.5 2M19.5 7.5l-3.5 2",
    search: "M11 4.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM16 16l4.5 4.5",
    archive: "M3.5 5h17v4h-17zM5 9v10h14V9M10 13h4", sidebar: "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5zM9.5 5v14",
    display: "M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 20h6M12 16v4", x: "M6.5 6.5l11 11M17.5 6.5l-11 11",
    clip: "M19.5 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.7-7.6",
    mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21", up: "M12 19V5M6 11l6-6 6 6",
    down: "M7 10l5 5 5-5", right: "M10 7l5 5-5 5", left: "M15 6l-6 6 6 6", check: "M5 12l5 5 9-10",
    hand: "M8 13V6.5a1.5 1.5 0 0 1 3 0V12M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L4 14.5a1.5 1.5 0 0 1 2.5-1.6L8 15",
    moon: "M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10zM15 3h3l-3 3h3", folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
    list: "M4 5h16v14H4zM8 9h8M8 12h8M8 15h5", clock: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM12 7.5V12l3 2",
    at: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1", term: "M4.5 6.5l5 5.5-5 5.5M12.5 18h7",
    doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", sparkles: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z",
    thermo: "M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 17.5V11", arrowUL: "M17 17L7 7M7 15V7h8", hash: "M5 9h14M5 15h14M10 4l-2 16M16 4l-2 16",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  };
  P.globe = "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5z";
  P.pencil = "M15.5 4.5l4 4L9 19H5v-4zM13.5 6.5l4 4";
  const ic = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name]}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------- the squad (fictional agency, sample data) ----------
  const CLAUDE = [["claude-fable-5-2", "Fable 5.2"], ["claude-opus-5-5", "Opus 5.5"], ["claude-sonnet-5-5", "Sonnet 5.5"], ["claude-haiku-5-5", "Haiku 5.5"],
    ["opus", tr("Opus · always the newest", "Opus · immer das neueste")], ["sonnet", tr("Sonnet · always the newest", "Sonnet · immer das neueste")], ["haiku", tr("Haiku · always the newest", "Haiku · immer das neueste")]];
  const CODEX = [["gpt-5.5", "GPT-5.5"]];
  const ACCESS = [["read", tr("Read only", "Nur lesen")], ["edit", tr("Edit in the folder", "Im Ordner ändern")], ["full", tr("Full access", "Vollzugriff")]];
  const SQUAD = tr("Nordlicht Agency", "Agentur Nordlicht");
  const time = (hm) => { if (DE) return hm; const [h, m] = hm.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  const TODAY = tr("Today", "Heute"), YESTERDAY = tr("Yesterday", "Gestern");

  const agents = [
    { id: "mochi", name: "Mochi", job: tr("Coordinator", "Koordinator"), look: { hex: "FFFFFF", top: "cat", eyes: "oval", extra: "none" }, coord: true,
      provider: "claude", model: "claude-opus-5-5", access: "edit", state: "asleep", time: "11:20",
      ctx: { parts: [9800, 21400, 1900], cache: 88, skills: 6, tools: 31, five: 34, week: 21 },
      msgs: [
        { k: "day", t: TODAY + " " + time("08:02") },
        { k: "u", t: tr("Good morning! What's on today?", "Guten Morgen! Was steht heute an?") },
        { k: "a", t: tr("Morning! Here's where the squad stands:\n- Mira finished the Monday competitor check: two agencies raised their prices.\n- Juna is writing the December newsletter.\n- Otto is preparing Thursday's call with Müller GmbH.\n- Kiko has three LinkedIn posts ready.",
                         "Guten Morgen! So steht der Squad:\n- Mira hat den Montags-Check Konkurrenz fertig: Zwei Agenturen haben ihre Preise erhöht.\n- Juna schreibt den Dezember-Newsletter.\n- Otto bereitet das Gespräch mit der Müller GmbH am Donnerstag vor.\n- Kiko hat drei LinkedIn-Posts fertig.") },
        { k: "a", t: tr("Shall I ask Theo to proofread Kiko's posts before they go out?", "Soll Theo Kikos Posts gegenlesen, bevor sie rausgehen?") },
        { k: "u", t: tr("Yes please, and Juna's newsletter too once it's done.", "Ja, bitte, und Junas Newsletter auch, sobald er fertig ist.") },
        { k: "a", t: tr("Good. Theo starts with the LinkedIn posts; you can follow along in the squad chat.", "Gut. Theo fängt mit den LinkedIn-Posts an; im Squad-Chat kannst du mitlesen.") },
      ],
      routines: [{ id: "r-mo", task: tr("Daily report: what did the squad finish today, what is open, and who is waiting for me? Five lines at most.", "Tagesbericht: Was hat der Squad heute erledigt, was ist offen, und wer wartet auf mich? Höchstens fünf Zeilen."),
        kind: "time", hour: 18, minute: 0, days: [1, 2, 3, 4, 5], active: true, quiet: false, web: false,
        runs: [[-3, "18:00", "done", tr("Done: price comparison, two LinkedIn drafts. Open: Müller call notes. Juna waits for feedback on the newsletter outline.", "Erledigt: Preisvergleich, zwei LinkedIn-Entwürfe. Offen: Gesprächsnotizen Müller. Juna wartet auf Rückmeldung zur Newsletter-Gliederung.")],
          [-4, "18:00", "done", tr("Done: case study proofread, lead list sorted. Nobody is waiting for you.", "Erledigt: Fallstudie lektoriert, Lead-Liste sortiert. Niemand wartet auf dich.")]] }] },
    { id: "mira", name: "Mira", job: tr("Research", "Recherche"), look: { hex: "A97EFE", top: "none", eyes: "shiny", extra: "glasses" },
      provider: "claude", model: "claude-opus-5-5", access: "edit", state: "online", time: "09:48", since: 640,
      ctx: { parts: [11200, 38600, 2700], cache: 81, skills: 4, tools: 24, five: 34, week: 21 },
      activity: [tr("Read Research/competitors.md", "Recherche/konkurrenz.md gelesen"),
        tr("Searched the web: agency newsletter package price", "Im Web gesucht: Agentur Newsletter Paket Preis"),
        tr("Read 5 websites (agencies A to E)", "5 Websites gelesen (Agenturen A bis E)"),
        tr("Wrote Research/price-comparison-2026-11.xlsx", "Recherche/preisvergleich-2026-11.xlsx geschrieben"),
        tr("Added column: minimum contract length", "Spalte ergänzt: Mindestlaufzeit")],
      files: [tr("price-comparison-2026-11.xlsx", "preisvergleich-2026-11.xlsx"), tr("competitors.md", "konkurrenz.md"), tr("mueller-market.md", "mueller-markt.md")],
      msgs: [
        { k: "day", t: TODAY + " " + time("09:05") },
        { k: "u", t: tr("Can you compare our prices with the five agencies in `Research/competitors.md`? Packages, hourly rates and what's included.", "Kannst du unsere Preise mit den fünf Agenturen aus `Recherche/konkurrenz.md` vergleichen? Pakete, Stundensätze und was jeweils drin ist.") },
        { k: "a", t: tr("On it. I'll check their websites and the price lists in the folder.", "Mach ich. Ich sehe mir ihre Websites und die Preislisten im Ordner an.") },
        { k: "a", id: "mira-1", steps: [{ i: "doc", t: tr("reads Research/competitors.md", "liest Recherche/konkurrenz.md") }, { i: "globe", t: tr("searches the web: agency newsletter package price", "sucht im Web: Agentur Newsletter Paket Preis") },
            { i: "globe", t: tr("opens a web page: agency-a.example", "öffnet Webseite: agentur-a.example") }, { i: "globe", t: tr("opens a web page: agency-b.example", "öffnet Webseite: agentur-b.example") },
            { i: "pencil", t: tr("writes Research/price-comparison-2026-11.xlsx", "schreibt Recherche/preisvergleich-2026-11.xlsx") }],
          files: [tr("price-comparison-2026-11.xlsx", "preisvergleich-2026-11.xlsx")], t: tr("Done. The table is in `Research/price-comparison-2026-11.xlsx`.\n\nWhat stands out:\n1. Our hourly rate (€95) sits in the middle; the range is €80 to €120.\n2. Two agencies now include a monthly report in their base package.\n3. Nobody else offers a fixed-price newsletter package.",
          "Fertig. Die Tabelle liegt in `Recherche/preisvergleich-2026-11.xlsx`.\n\nWas auffällt:\n1. Unser Stundensatz (95 €) liegt in der Mitte; die Spanne reicht von 80 bis 120 €.\n2. Zwei Agenturen haben jetzt einen Monatsbericht im Grundpaket.\n3. Ein Newsletter-Paket zum Festpreis bietet sonst niemand an.") },
        { k: "u", t: tr("Great. Can you add a column for the minimum contract length?", "Super. Kannst du eine Spalte für die Mindestlaufzeit ergänzen?") },
        { k: "a", t: tr("Added. Three of the five require at least six months; agencies B and D work month to month.", "Ist drin. Drei der fünf verlangen mindestens sechs Monate; die Agenturen B und D arbeiten monatlich kündbar.") },
      ],
      routines: [
        { id: "r-mira-1", task: tr("Monday competitor check: look at the websites and price lists of the five agencies in Research/competitors.md, compare them with last week's table and tell me what changed.", "Montags-Check Konkurrenz: Sieh dir die Websites und Preislisten der fünf Agenturen aus Recherche/konkurrenz.md an, vergleiche mit der Tabelle der Vorwoche und sag mir, was sich geändert hat."),
          kind: "time", hour: 8, minute: 0, days: [1], active: true, quiet: true, web: true,
          runs: [[0, "08:00", "done", tr("Monday competitor check: two agencies raised their hourly rates (+€5 and +€10). Agency C now includes a monthly report.", "Montags-Check Konkurrenz: Zwei Agenturen haben ihre Stundensätze erhöht (+5 und +10 €). Agentur C hat jetzt einen Monatsbericht im Paket.")],
            [-7, "08:00", "quiet", ""], [-14, "08:00", "done", tr("Agency E has a new website with a price calculator.", "Agentur E hat eine neue Website mit Preisrechner.")]] },
        { id: "r-mira-2", task: tr("Collect the three most important marketing news items of the day, two sentences each.", "Sammle die drei wichtigsten Marketing-Nachrichten des Tages, je zwei Sätze."),
          kind: "time", hour: 7, minute: 30, days: [1, 2, 3, 4, 5], active: true, quiet: false, web: true,
          runs: [[0, "07:30", "done", tr("1. A large retailer moves its newsletter to weekly. 2. New rules for cookie banners are being discussed. 3. Short video keeps growing on LinkedIn.", "1. Ein großer Händler stellt seinen Newsletter auf wöchentlich um. 2. Neue Regeln für Cookie-Banner werden diskutiert. 3. Kurzvideo wächst auf LinkedIn weiter.")]] },
      ] },
    { id: "otto", name: "Otto", job: tr("Sales", "Vertrieb"), look: { hex: "FF781C", top: "cap", eyes: "focused", extra: "none" },
      provider: "codex", model: "gpt-5.5", access: "edit", state: "working", time: "11:14", since: 196,
      ctx: { parts: [8400, 26900, 1500], cache: 74, skills: 3, tools: 18, five: 12, week: 9 },
      activity: [tr("Read Clients/mueller-gmbh/orders.csv", "Kunden/mueller-gmbh/auftraege.csv gelesen"), tr("Read Research/mueller-market.md", "Recherche/mueller-markt.md gelesen"),
        tr("Read the squad chat: Mira's market notes", "Squad-Chat gelesen: Miras Marktnotizen"), tr("Writing Sales/call-mueller.md …", "Schreibt Vertrieb/gespraech-mueller.md …")],
      steps: [{ i: "doc", t: tr("reads Clients/mueller-gmbh/orders.csv", "liest Kunden/mueller-gmbh/auftraege.csv") }, { i: "doc", t: tr("reads Research/mueller-market.md", "liest Recherche/mueller-markt.md") },
        { i: "search", t: tr("searches the files: Müller", "sucht in den Dateien: Müller") }, { i: "pencil", t: tr("writes Sales/call-mueller.md", "schreibt Vertrieb/gespraech-mueller.md") }],
      liveSteps: [{ i: "pencil", t: tr("edits Sales/call-mueller.md", "bearbeitet Vertrieb/gespraech-mueller.md") }, { i: "doc", t: tr("reads Research/price-comparison-2026-11.xlsx", "liest Recherche/preisvergleich-2026-11.xlsx") }, { i: "pencil", t: tr("edits Sales/call-mueller.md", "bearbeitet Vertrieb/gespraech-mueller.md") }],
      live: [tr("Added: three questions for the call", "Ergänzt: drei Fragen fürs Gespräch"), tr("Added: offer ideas with prices from Mira's table", "Ergänzt: Angebotsideen mit Preisen aus Miras Tabelle"), tr("Checking the length: one page", "Prüft die Länge: eine Seite")],
      files: [tr("call-mueller.md", "gespraech-mueller.md"), tr("orders.csv", "auftraege.csv")],
      msgs: [
        { k: "day", t: TODAY + " " + time("10:40") },
        { k: "u", t: tr("Prepare my call with Müller GmbH on Thursday: who they are, what they bought from us so far, and three questions I should ask.", "Bereite mein Gespräch mit der Müller GmbH am Donnerstag vor: wer sie sind, was sie bisher bei uns gekauft haben und drei Fragen, die ich stellen sollte.") },
        { k: "a", t: tr("I'll look at the client folder and Mira's notes from the squad chat.", "Ich schaue in den Kundenordner und in Miras Notizen aus dem Squad-Chat.") },
        { k: "a", t: tr("First results:\n- Müller GmbH makes garden furniture, family-run, about 120 people\n- Client since 2024: website relaunch, two trade fair campaigns\n- Last order: spring catalogue 2026\n- Mira: the market is under price pressure, competitors push Instagram",
                         "Erste Ergebnisse:\n- Müller GmbH stellt Gartenmöbel her, familiengeführt, rund 120 Leute\n- Kunde seit 2024: Website-Relaunch, zwei Messekampagnen\n- Letzter Auftrag: Frühjahrskatalog 2026\n- Mira: Der Markt steht unter Preisdruck, Wettbewerber setzen auf Instagram") },
        { k: "u", t: tr("Good. Put it on one page in `Sales/call-mueller.md`, please.", "Gut. Fass es bitte auf einer Seite in `Vertrieb/gespraech-mueller.md` zusammen.") },
      ],
      routines: [{ id: "r-otto", task: tr("A new lead list arrived: sort it by fit, and draft a short first reply for the top three.", "Eine neue Lead-Liste ist da: Sortiere sie nach Passung und entwirf für die besten drei eine kurze erste Antwort."),
        kind: "folder", folder: "Leads", hour: 9, minute: 0, days: [], active: true, quiet: false, web: false,
        runs: [[-2, "14:12", "done", tr("12 leads sorted. Top three: a bakery chain, a bike shop, a law firm. Replies are in Leads/replies.md.", "12 Leads sortiert. Die besten drei: eine Bäckereikette, ein Fahrradladen, eine Kanzlei. Antworten liegen in Leads/antworten.md.")]] }] },
    { id: "theo", name: "Theo", job: tr("Review", "Lektorat"), look: { hex: "2A92FE", top: "headphones", eyes: "oval", extra: "moustache" },
      provider: "claude", model: "claude-opus-5-5", access: "read", state: "asleep", time: "Yesterday",
      ctx: { parts: [7600, 14300, 2100], cache: 79, skills: 2, tools: 16, five: 34, week: 21 },
      msgs: [
        { k: "day", t: YESTERDAY + " " + time("16:20") },
        { k: "u", t: tr("Please proofread the case study in `Texts/case-study-bakery.md`.", "Bitte lies die Fallstudie in `Texte/fallstudie-baeckerei.md` Korrektur.") },
        { k: "a", t: tr("Read it through. 14 corrections, mostly commas and one inconsistent spelling (e-mail / email). Three suggestions:\n- The headline promises “twice as many orders”, the text says 80 % more.\n- Paragraph 3 repeats the opening.\n- The quote needs a name and a role.",
                         "Gelesen. 14 Korrekturen, vor allem Kommas und eine uneinheitliche Schreibweise (E-Mail / Email). Drei Vorschläge:\n- Die Überschrift verspricht „doppelt so viele Bestellungen“, im Text stehen 80 % mehr.\n- Absatz 3 wiederholt den Einstieg.\n- Das Zitat braucht Name und Funktion.") },
        { k: "u", t: tr("Thanks, I'll fix the headline. Please check Kiko's LinkedIn posts next.", "Danke, die Überschrift ändere ich. Schau dir als Nächstes bitte Kikos LinkedIn-Posts an.") },
        { k: "a", t: tr("Will do as soon as they're final.", "Mach ich, sobald sie fertig sind.") },
      ], routines: [] },
    { id: "juna", name: "Juna", job: tr("Writing", "Texte"), group: "Social", look: { hex: "00C972", top: "sprout", eyes: "happy", extra: "blush" },
      provider: "claude", model: "claude-sonnet-5-5", access: "read", state: "waiting", time: "10:31", since: 1270,
      ctx: { parts: [8900, 19800, 3400], cache: 85, skills: 3, tools: 19, five: 34, week: 21 },
      activity: [tr("Read Texts/notes-december.md", "Texte/notizen-dezember.md gelesen"), tr("Read Texts/newsletter-november.md (tone)", "Texte/newsletter-november.md gelesen (Ton)"),
        tr("Draft written: 380 words", "Entwurf geschrieben: 380 Wörter"), tr("Wants to edit Texts/newsletter-december.md", "Möchte Texte/newsletter-dezember.md ändern")],
      files: [tr("notes-december.md", "notizen-dezember.md"), "newsletter-november.md"],
      msgs: [
        { k: "day", t: TODAY + " " + time("10:12") },
        { k: "u", t: tr("Please write the December newsletter: a look back at the year, three short sections, friendly tone. The notes are in `Texts/notes-december.md`.", "Schreib bitte den Dezember-Newsletter: Jahresrückblick, drei kurze Abschnitte, freundlicher Ton. Die Notizen liegen in `Texte/notizen-dezember.md`.") },
        { k: "a", t: tr("I read the notes. My plan:\n1. A thank-you to our clients\n2. Three projects of the year\n3. What's coming in January", "Ich habe die Notizen gelesen. Mein Plan:\n1. Ein Dankeschön an unsere Kunden\n2. Drei Projekte des Jahres\n3. Was im Januar kommt") },
        { k: "a", t: tr("The draft is ready, about 380 words. I'd like to save it to `Texts/newsletter-december.md` now.", "Der Entwurf steht, etwa 380 Wörter. Ich würde ihn jetzt in `Texte/newsletter-dezember.md` speichern.") },
        { k: "prompt" },
      ], routines: [] },
    { id: "kiko", name: "Kiko", job: "Social Media", group: "Social", look: { hex: "FF5EB1", top: "bear", eyes: "wink", extra: "none" },
      provider: "codex", model: "gpt-5.5", access: "edit", state: "asleep", time: "09:52",
      ctx: { parts: [6100, 12800, 2600], cache: 70, skills: 2, tools: 14, five: 12, week: 9 },
      msgs: [
        { k: "day", t: TODAY + " " + time("09:30") },
        { k: "u", t: tr("Write three LinkedIn posts about our newsletter package. Short, no hashtag spam, one with a question at the end.", "Schreib drei LinkedIn-Posts über unser Newsletter-Paket. Kurz, kein Hashtag-Spam, einer mit einer Frage am Ende.") },
        { k: "a", t: tr("Here are three drafts:\n1. “Your clients read their emails. The question is whether they read yours.”\n2. “One newsletter a month, written, designed and sent: our new fixed-price package.”\n3. “Which newsletter did you last enjoy reading? We're collecting good examples.”",
                         "Hier sind drei Entwürfe:\n1. „Deine Kunden lesen ihre E-Mails. Die Frage ist, ob sie deine lesen.“\n2. „Ein Newsletter im Monat, geschrieben, gestaltet und verschickt: unser neues Festpreis-Paket.“\n3. „Welchen Newsletter hast du zuletzt gern gelesen? Wir sammeln gute Beispiele.“") },
        { k: "a", files: [tr("linkedin-december.md", "linkedin-dezember.md")], t: tr("They're in `Social/linkedin-december.md`. Shall I plan them for Tuesday, Wednesday and Thursday at 9:00?", "Sie liegen in `Social/linkedin-dezember.md`. Soll ich sie für Dienstag, Mittwoch und Donnerstag um 9:00 einplanen?") },
        { k: "u", t: tr("Let Theo look first, then yes.", "Erst soll Theo drüberschauen, dann ja.") },
      ],
      routines: [{ id: "r-kiko", task: tr("Plan next week's posts: three ideas for LinkedIn and Instagram, each with a first line and a picture idea.", "Plane die Posts der nächsten Woche: drei Ideen für LinkedIn und Instagram, je mit erster Zeile und Bildidee."),
        kind: "time", hour: 10, minute: 0, days: [5], active: false, quiet: false, web: false, runs: [] }] },
  ];
  const archived = [{ id: "pia", name: "Pia", job: "Events", look: { hex: "1CC3B0", top: "beanie", eyes: "oval", extra: "scarf" } }];
  const byId = (id) => agents.find((a) => a.id === id);

  const squad = {
    lines: [
      { k: "notice", t: TODAY },
      { k: "u", t: tr("@Mira @Otto Our call with Müller GmbH is on Thursday. Mira, what do we know about their market? Otto, please prepare the call.", "@Mira @Otto Unser Gespräch mit der Müller GmbH ist am Donnerstag. Mira, was wissen wir über ihren Markt? Otto, bereite bitte das Gespräch vor.") },
      { k: "a", from: "mira", t: tr("Short overview: garden furniture is under price pressure this year, and two of their competitors advertise heavily on Instagram. The sources are in `Research/mueller-market.md`.", "Kurz zusammengefasst: Gartenmöbel stehen dieses Jahr unter Preisdruck, und zwei ihrer Wettbewerber werben stark auf Instagram. Die Quellen liegen in `Recherche/mueller-markt.md`.") },
      { k: "a", from: "otto", t: tr("Thanks @Mira. I'll build the call notes from that and their order history.", "Danke @Mira. Daraus und aus ihrer Auftragshistorie baue ich die Gesprächsnotizen.") },
      { k: "u", t: tr("@Theo please proofread Kiko's LinkedIn posts before they go out.", "@Theo lies bitte Kikos LinkedIn-Posts gegen, bevor sie rausgehen.") },
      { k: "a", from: "theo", t: tr("On it. @Kiko I'll leave my notes in the file.", "Mach ich. @Kiko ich schreibe meine Anmerkungen direkt in die Datei.") },
    ],
    typing: ["Otto"],
  };

  // Sample replies to what a visitor types: in the visitor's language, saying plainly that this is a demo.
  const LEAD = {
    mochi: tr("I'd love to coordinate that for you.", "Das würde ich gern für dich koordinieren."), mira: tr("I'd dig into that right away.", "Da würde ich sofort losrecherchieren."),
    juna: tr("I'd love to write that.", "Das würde ich gern schreiben."), otto: tr("That would go straight onto my sales list.", "Das käme direkt auf meine Vertriebsliste."),
    theo: tr("I'd check that carefully.", "Das würde ich sorgfältig prüfen."), kiko: tr("That sounds like a good post.", "Das klingt nach einem guten Post."),
  };
  const reply = (id, text) => {
    const snip = text.length > 60 ? text.slice(0, 57).trim() + "…" : text;
    return LEAD[id] + " " + tr(
      `But this is an interactive demo with sample data, so I can't really start on “${snip}” here.\n\nIn Mochi Squad on your Mac I would, on your own Claude or ChatGPT plan. [Download it for free](${DMG}): it is set up in two minutes.`,
      `Aber das hier ist eine interaktive Demo mit Beispieldaten, darum kann ich mit „${snip}“ nicht wirklich loslegen.\n\nIn Mochi Squad auf deinem Mac schon, mit deinem eigenen Claude- oder ChatGPT-Abo. [Lade es kostenlos herunter](${DMG}), das dauert zwei Minuten.`);
  };
  // What an agent seems to do before a demo reply, in the app's plain words (Sessions/History.swift).
  const FIRST = { mochi: tr("reads the squad chat", "liest den Squad-Chat"), mira: tr("reads Research/competitors.md", "liest Recherche/konkurrenz.md"), otto: tr("reads Clients/mueller-gmbh/orders.csv", "liest Kunden/mueller-gmbh/auftraege.csv"),
    juna: tr("reads Texts/notes-december.md", "liest Texte/notizen-dezember.md"), theo: tr("reads Texts/case-study-bakery.md", "liest Texte/fallstudie-baeckerei.md"), kiko: tr("reads Social/linkedin-december.md", "liest Social/linkedin-dezember.md") };
  const stepsFor = (id, text) => {
    const q = text.replace(/[`@]/g, "").trim(), snip = q.length > 32 ? q.slice(0, 30).trim() + "…" : q;
    const web = id === "mira" || id === "kiko";
    return [{ i: "doc", t: FIRST[id] }, web ? { i: "globe", t: tr("searches the web: ", "sucht im Web: ") + snip } : { i: "search", t: tr("searches the files: ", "sucht in den Dateien: ") + snip },
      { i: "list", t: tr("plans the next steps", "plant die nächsten Schritte") }];
  };
  const SUGGEST = [tr("What can you do for me?", "Was kannst du für mich tun?"), tr("Summarise this week in three points.", "Fass diese Woche in drei Punkten zusammen."), tr("Turn this into a routine every Monday.", "Mach daraus eine Routine für jeden Montag.")];

  // ---------- state ----------
  const S = { sel: "mira", panel: false, tab: "computer", folded: {}, archive: false, searching: false, query: "",
    listHidden: false, inChat: false, allSteps: false, openSteps: {}, drafts: {}, routineSel: {}, routineDraft: {}, restartNote: {}, settings: { name: "Alex", coord: "Mochi", awake: true, wake: true, pulse: true, lang: DE ? "de" : "en" } };
  const started = Date.now();

  // ---------- small helpers ----------
  // Every avatar gets its own SVG: gradients defined in a hidden copy would not paint in a visible one.
  const avatar = (look, size, opts = {}) =>
    `<span class="av${opts.round ? " round" : ""}${opts.working ? " working" : ""}" style="width:${size}px;height:${size}px">${Mochi.render(look)}${opts.dot ? '<i class="dot"></i>' : ""}</span>`;
  const groupAvatar = (size, round) => {
    const keys = agents.slice(0, 3), tile = size * 0.48, shift = size * 0.26;
    const spots = [[0, -shift], [-shift, shift], [shift, shift]];
    return `<span class="grp-av" style="width:${size}px;height:${size}px">${keys.map((a, i) => `<span style="position:absolute;left:${size / 2 - tile / 2 + spots[i][0]}px;top:${size / 2 - tile / 2 + spots[i][1]}px">${avatar(a.look, tile, { round })}</span>`).join("")}</span>`;
  };
  const colorOf = (hex) => (hex === "FFFFFF" ? "#f5f5f5" : "#" + hex);
  const providerTitle = (p) => (p === "claude" ? "Claude Code" : "Codex");
  const modelLabel = (a) => ((a.provider === "claude" ? CLAUDE : CODEX).find((m) => m[0] === a.model) || [0, a.model])[1];
  const shortTime = (a) => (a.time === "Yesterday" ? YESTERDAY : time(a.time));
  const fmtTokens = (n) => (n >= 1000 ? (n / 1000).toLocaleString(DE ? "de-DE" : "en-US", { maximumFractionDigits: 1 }) + "k" : String(n));
  const dayNames = DE ? ["", "Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] : ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rhythm = (r) => (!r.days.length ? tr("daily", "täglich") : r.days.join() === "1,2,3,4,5" ? tr("Mon–Fri", "Mo–Fr") : r.days.map((d) => dayNames[d]).join(", "));
  const pad = (n) => String(n).padStart(2, "0");
  const summary = (r) => {
    if (r.kind === "folder") return tr(`when “${r.folder}” changes`, `wenn sich „${r.folder}“ ändert`);
    if (r.kind === "hours") return tr(`every ${r.every || 4} hours`, `alle ${r.every || 4} Stunden`);
    if (r.kind === "keyword") return tr(`when you write “${r.keyword || "#"}”`, `wenn du „${r.keyword || "#"}“ schreibst`);
    if (r.kind === "link") return tr("with its start link", "über den Start-Link");
    return rhythm(r) + tr(" at ", " um ") + pad(r.hour) + ":" + pad(r.minute);
  };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // Run dates relative to the last Monday, so the sample never looks stale.
  const monday = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; })();
  const runDate = (offset, hm) => {
    const d = new Date(monday); d.setDate(d.getDate() + offset);
    return d.toLocaleDateString(DE ? "de-DE" : "en-US", { day: "numeric", month: "short" }) + ", " + time(hm);
  };

  // Markdown as the app's bubbles show it: paragraphs, bullet and numbered rows, `code`, links and @mentions.
  const inline = (s, mentions) => {
    let out = esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^)\s]*)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
    if (mentions) out = out.replace(/@(Mochi|Mira|Juna|Otto|Theo|Kiko|Social|all|alle)\b/g, '<span class="mention">@$1</span>');
    return out;
  };
  const md = (text, mentions) => text.split("\n").filter((l) => l.trim()).map((line) => {
    const m = line.match(/^(?:- |(\d+)\. )(.*)$/);
    if (m) return `<div class="li"><span>${m[1] ? m[1] + "." : "•"}</span><span>${inline(m[2], mentions)}</span></div>`;
    return `<p>${inline(line, mentions)}</p>`;
  }).join("");
  const plain = (text) => esc(text).replace(/\n/g, "<br>");

  // ---------- the window ----------
  root.innerHTML = `
    <div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>
    <nav class="rail-d" aria-label="${tr("Functions", "Funktionen")}"></nav>
    <div class="strip" hidden></div>
    <aside class="side-d" aria-label="${tr("Chat list", "Chatliste")}"></aside>
    <section class="chat" aria-label="Chat">
      <header class="chead"></header>
      <div class="scroll" tabindex="-1"><div class="tx" aria-live="polite"></div></div>
      <form class="compose" autocomplete="off">
        <div class="dchips"></div>
        <div class="capsule">
          <button type="button" class="round-g press" data-act="attach" aria-label="${tr("Attach images or files", "Bilder oder Dateien anhängen")}" title="${tr("Attach images or files", "Bilder oder Dateien anhängen")}">${ic("clip")}</button>
          <textarea rows="1" aria-label="${tr("Message", "Nachricht")}"></textarea>
          <button type="button" class="round-g press" data-act="mic" aria-label="${tr("Dictate", "Diktieren")}" title="${tr("Dictate", "Diktieren")}">${ic("mic")}</button>
          <button type="submit" class="send press" aria-label="${tr("Send", "Senden")}" disabled>${ic("up")}</button>
        </div>
      </form>
    </section>
    <aside class="panel" aria-label="${tr("Agent panel", "Agenten-Spalte")}"></aside>
    <div class="pop usage-pop" role="dialog" aria-label="${tr("Plan usage", "Abo-Verbrauch")}" hidden></div>
    <div class="menu squad-menu" role="menu" hidden></div>
    <div class="menu arch-menu" role="menu" hidden></div>
    <div class="sheet-wrap" hidden><div class="sheet" role="dialog" aria-modal="true" aria-label="${tr("Settings", "Einstellungen")}"></div></div>
    <div class="notif" hidden role="button" tabindex="0"></div>
    <div class="toast" role="status" hidden></div>`;
  const $ = (s) => root.querySelector(s);
  const rail = $(".rail-d"), strip = $(".strip"), side = $(".side-d"), chead = $(".chead"), tx = $(".tx"), scroller = $(".scroll");
  const form = $(".compose"), chips = $(".dchips"), area = $("textarea"), sendBtn = $(".send"), panel = $(".panel");
  const usagePop = $(".usage-pop"), squadMenu = $(".squad-menu"), archMenu = $(".arch-menu"), sheetWrap = $(".sheet-wrap"), sheet = $(".sheet"), notif = $(".notif"), toastEl = $(".toast");
  const scrim = document.createElement("div"); scrim.className = "scrim"; scrim.hidden = true; root.appendChild(scrim);

  // ---------- rail ----------
  const RAIL = [
    ["new", "plus", tr("New agent", "Neuer Agent")], ["proc", "wave", tr("Processes", "Prozesse")],
    ["conn", "puzzle", tr("Connectors: services your agents may use", "Konnektoren: Dienste, die deine Agenten nutzen dürfen")],
    ["skills", "cap", tr("Skills: what your agents know how to do", "Skills: was deine Agenten können")],
    ["memory", "brain", tr("Mochi Memory: what your agents remember", "Mochi Memory: was deine Agenten wissen")],
  ];
  const RAIL_BOTTOM = [["news", "rocket", tr("What's new?", "Was ist neu?")], ["idea", "bulb", tr("Suggest a feature", "Funktion vorschlagen")], ["bug", "bug", tr("Report a bug", "Fehler melden")]];
  const highest = 34;
  const gaugeSvg = `<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13.5" fill="none" stroke="rgba(245,245,245,.1)" stroke-width="3"/><circle cx="15" cy="15" r="13.5" fill="none" stroke="#4d9bff" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(2 * Math.PI * 13.5 * highest / 100).toFixed(1)} 200" transform="rotate(-90 15 15)"/></svg><span>${highest}</span>`;
  const running = () => agents.filter((a) => a.state === "working").length;
  function drawRail() {
    const b = ([act, icon, label]) => `<button type="button" class="rb press" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}">${ic(icon)}${act === "proc" && running() ? `<span class="badge">${running()}</span>` : ""}</button>`;
    rail.innerHTML = RAIL.map(b).join("") + '<span class="sp"></span>' +
      `<button type="button" class="rb gauge press${usagePop.hidden ? "" : " on"}" data-act="usage" aria-label="${tr("Plan usage", "Abo-Verbrauch")}: ${highest} %" title="${tr("Plan usage", "Abo-Verbrauch")}" aria-expanded="${!usagePop.hidden}">${gaugeSvg}</button>` +
      RAIL_BOTTOM.map(b).join("") + `<button type="button" class="rb press" data-act="settings" aria-label="${tr("Settings", "Einstellungen")}" title="${tr("Settings", "Einstellungen")}"><b>${esc((S.settings.name || "A").charAt(0).toUpperCase())}</b></button>`;
  }

  // ---------- chat list ----------
  const previewOf = (a) => {
    if (a.state === "waiting") return [tr("✋ needs your answer", "✋ braucht deine Antwort"), "warn"];
    if (a.state === "working" || a.typing) return [tr("typing …", "schreibt …"), "busy"];
    const last = [...a.msgs].reverse().find((m) => m.k === "a" || m.k === "u");
    const text = last ? last.t.replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\n+/g, " ") : (a.coord ? tr("Keeps an eye on your whole squad", "Behält den Überblick über deinen Squad") : tr("No messages yet", "Noch kein Verlauf"));
    return [last && last.files && !last.t ? "📎 " + tr("attachment", "Anhang") : text, ""];
  };
  const matches = (s) => !S.query || s.toLowerCase().includes(S.query.toLowerCase());
  function row(a, extraClass = "") {
    const [prev, cls] = previewOf(a);
    const live = a.state !== "asleep";
    return `<button type="button" class="row press ${extraClass}${S.sel === a.id ? " on" : ""}" data-sel="${a.id}" aria-current="${S.sel === a.id}">
      ${avatar(a.look, 38, { working: a.state === "working" || a.typing, dot: live })}
      <span class="meta"><span class="top"><span class="name">${esc(a.name)}<small>${esc(a.job)}</small></span><span class="time">${shortTime(a)}</span></span>
      <span class="prev ${cls}">${esc(prev)}</span></span></button>`;
  }
  function squadPreview() {
    if (squad.typing.length) return [squad.typing.join(", ") + (squad.typing.length === 1 ? tr(" is typing …", " schreibt …") : tr(" are typing …", " schreiben …")), "busy"];
    const last = [...squad.lines].reverse().find((l) => l.k !== "notice");
    return [(last.k === "a" ? byId(last.from).name + ": " : "") + last.t.replace(/`/g, ""), ""];
  }
  function drawSide() {
    const head = `<div class="side-head">
        <button type="button" class="squad-btn press" data-act="squads" aria-haspopup="menu" aria-expanded="${!squadMenu.hidden}" aria-label="Squad: ${esc(SQUAD)}"><span>${esc(SQUAD)}</span>${ic("down")}</button>
        <span class="grow"></span>
        <button type="button" class="tool press${S.searching ? " on" : ""}" data-act="search" aria-label="${tr("Search", "Suchen")}" title="${tr("Search", "Suchen")}" aria-pressed="${S.searching}">${ic("search")}</button>
        <button type="button" class="tool press${S.archive ? " on" : ""}" data-act="archive" aria-label="${tr("Archive", "Archiv")}" title="${tr("Archive", "Archiv")}" aria-pressed="${S.archive}">${ic("archive")}</button>
        <button type="button" class="tool press" data-act="hide" aria-label="${tr("Hide chat list", "Chatliste ausblenden")}" title="${tr("Hide chat list", "Chatliste ausblenden")}">${ic("sidebar")}</button>
        <button type="button" class="tool gauge-t phone-only press" data-act="usage" aria-label="${tr("Plan usage", "Abo-Verbrauch")}: ${highest} %"><span class="gauge" style="position:relative;display:block">${gaugeSvg.replace('viewBox="0 0 30 30"', 'viewBox="0 0 30 30" width="24" height="24"')}</span></button>
        <button type="button" class="tool phone-only press" data-act="settings" aria-label="${tr("Settings", "Einstellungen")}"><b style="font-size:13px">${esc((S.settings.name || "A").charAt(0).toUpperCase())}</b></button>
      </div>` +
      (S.searching ? `<label class="side-search">${ic("search")}<input type="search" placeholder="${tr("Search", "Suchen")}" value="${esc(S.query)}" aria-label="${tr("Search", "Suchen")}"></label>` : "");
    let list = "";
    if (S.archive) {
      const stored = archived.filter((a) => matches(a.name + " " + a.job));
      list = `<div class="arch-title">${tr("Archive", "Archiv")}</div>` + (stored.length
        ? stored.map((a) => `<button type="button" class="arch-row press" data-arch="${a.id}" aria-haspopup="menu">${avatar(a.look, 26)}<span>${esc(a.name)}</span></button>`).join("") +
          `<p class="arch-note">${tr("Click an agent to bring it back or delete it.", "Klick auf einen Agenten, um ihn zurückzuholen oder zu löschen.")}</p>`
        : `<p class="empty-note">${S.query ? tr(`No archived agent matches “${esc(S.query)}”.`, `Kein archivierter Agent passt zu „${esc(S.query)}“.`) : tr("Nothing archived. Right-click an agent and choose “Archive” to put it here without deleting it.", "Noch nichts archiviert. Rechtsklick auf einen Agenten › „Archivieren“ legt ihn hier ab, ohne ihn zu löschen.")}</p>`);
    } else {
      if (matches("Squad")) {
        const [prev, cls] = squadPreview();
        list += `<button type="button" class="row press${S.sel === "squad" ? " on" : ""}" data-sel="squad" aria-current="${S.sel === "squad"}">${groupAvatar(38)}
          <span class="meta"><span class="top"><span class="name">Squad</span><span class="time">${time("11:05")}</span></span><span class="prev ${cls}">${esc(prev)}</span></span></button>`;
      }
      agents.filter((a) => !a.group && matches(a.name + " " + a.job)).forEach((a) => (list += row(a)));
      const groups = [...new Set(agents.filter((a) => a.group).map((a) => a.group))];
      for (const g of groups) {
        const inside = agents.filter((a) => a.group === g && matches(a.name + " " + a.job + " " + g));
        if (!inside.length) continue;
        const open = !S.folded[g] || S.query;
        list += `<button type="button" class="ghead press" data-group="${esc(g)}" aria-expanded="${!!open}" ${S.query ? "disabled" : ""} aria-label="${tr(`Group ${g}, ${inside.length} members`, `Gruppe ${g}, ${inside.length} Mitglieder`)}">${esc(g)} · ${inside.length}${ic(open ? "down" : "right")}</button>`;
        if (open) inside.forEach((a) => (list += `<div class="indent">${row(a)}</div>`));
      }
      if (!list) list = `<p class="empty-note">${tr("Nothing found.", "Nichts gefunden.")}</p>`;
    }
    const focusSearch = document.activeElement && document.activeElement.matches(".side-search input");
    side.innerHTML = head + `<div class="list">${list}</div>`;
    const inp = focusSearch && side.querySelector(".side-search input");
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    side.hidden = S.listHidden;
    strip.hidden = !S.listHidden;
    if (S.listHidden) {
      strip.innerHTML = `<button type="button" class="s-av press${S.sel === "squad" ? " on" : ""}" data-sel="squad" aria-label="Squad" title="Squad"><span style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--d-card);overflow:hidden">${groupAvatar(30, true)}</span></button><hr>` +
        agents.map((a) => `<button type="button" class="s-av press${S.sel === a.id ? " on" : ""}" data-sel="${a.id}" aria-label="${esc(a.name)}" title="${esc(a.name + " · " + a.job)}">${avatar(a.look, 40, { round: true })}</button>`).join("");
    }
  }

  // ---------- chat ----------
  const current = () => (S.sel === "squad" ? null : byId(S.sel));
  function statusOf(a) {
    if (a.state === "waiting") return `<span class="dstat wait"><i></i>${tr("waiting for you", "wartet auf dich")}</span>`;
    if (a.state === "working" || a.typing) return `<span class="dstat busy"><i></i>${tr("typing …", "schreibt …")}</span>`;
    if (a.state === "online") return `<span class="dstat"><i></i>online</span>`;
    return "";
  }
  function drawHead() {
    const a = current();
    const back = `<button type="button" class="glass-btn back-btn press" data-act="back" aria-label="${tr("Back to the chat list", "Zurück zur Chatliste")}">${ic("left")}</button>`;
    const showList = S.listHidden ? `<button type="button" class="icon-28 press" data-act="show" aria-label="${tr("Show chat list", "Chatliste einblenden")}" title="${tr("Show chat list", "Chatliste einblenden")}" style="font-size:16px">${ic("sidebar")}</button>` : "";
    if (!a) {
      const typing = squad.typing.length ? `<span class="dstat busy">${esc(squad.typing.join(", ") + (squad.typing.length === 1 ? tr(" is typing …", " schreibt …") : tr(" are typing …", " schreiben …")))}</span>` : "";
      chead.innerHTML = `<div class="left">${back}${showList}</div><span class="pill-title">${groupAvatar(30, true)}<b>Squad ${esc(SQUAD)}</b>${typing}</span><div class="right"></div>`;
      return;
    }
    const session = a.state !== "asleep";
    chead.innerHTML = `<div class="left">${back}${showList}</div>
      <button type="button" class="pill-title press" data-act="edit" title="${tr("Edit agent", "Agent bearbeiten")}">${avatar(a.look, 30, { round: true })}<b>${esc(a.name)}</b>${statusOf(a)}</button>
      <div class="right">${session ? `<button type="button" class="icon-28 x-session press" data-act="end" aria-label="${tr("End session", "Sitzung beenden")}" title="${tr("End session", "Sitzung beenden")}">${ic("x")}</button>` : ""}
        <button type="button" class="glass-btn press${S.panel ? " on" : ""}" data-act="panel" aria-label="${tr("The agent's computer", "Computer des Agenten")}" title="${tr("The agent's computer", "Computer des Agenten")}" aria-expanded="${S.panel}">${ic("display")}</button></div>`;
  }
  function promptCard(a) {
    return `<div class="card-q" role="group" aria-label="${tr(`${a.name} asks before going on`, `${a.name} fragt, bevor es weitergeht`)}">
      <div class="hd"><span class="sym">${ic("hand")}</span><div><h3>${tr(`${a.name} asks before going on`, `${a.name} fragt, bevor es weitergeht`)}</h3>
      <p>${tr(`This is what ${a.name} wants to do. Allow it if it looks right to you.`, `Das möchte ${a.name} als Nächstes tun. Erlaube es, wenn es für dich passt.`)}</p></div></div>
      <pre>${tr("Edit file  Texts/newsletter-december.md\n\nDo you want to make this edit to newsletter-december.md?", "Edit file  Texte/newsletter-dezember.md\n\nDo you want to make this edit to newsletter-dezember.md?")}</pre>
      <div class="ch"><button type="button" class="press" data-answer="deny">${tr("Deny", "Ablehnen")}</button><button type="button" class="primary press" data-answer="allow">${tr("Allow", "Erlauben")}</button></div>
      </div>`;
  }
  function drawTranscript(keepScroll) {
    const a = current();
    const lines = a ? a.msgs : squad.lines;
    let html = "", prevSide = null;
    for (const m of lines) {
      if (m.k === "day" || m.k === "notice") { html += `<div class="notice" style="padding-top:${html ? 22 : 0}px;padding-bottom:4px">${esc(m.t)}</div>`; prevSide = null; continue; }
      if (m.k === "prompt") { html += `<div style="margin-top:14px">${promptCard(a)}</div>`; continue; }
      if (m.k === "answered") { html += `<div class="answered" style="margin-top:10px">${ic(m.allow ? "check" : "x")}${esc(m.t)}</div>`; prevSide = null; continue; }
      if (m.k === "typing") { html += `<div style="margin-top:12px"><span class="dtyping" role="img" aria-label="${esc(m.name + tr(" is typing", " schreibt"))}"><i></i><i></i><i></i></span></div>`; continue; }
      const me = m.k === "u";
      const sideKey = me ? "me" : (m.from || "a");
      const gap = prevSide === null ? 0 : prevSide === sideKey ? 6 : 14;
      let from = "";
      if (!a && !me && prevSide !== sideKey) {
        const ag = byId(m.from);
        from = `<div class="from">${avatar(ag.look, 20)}<b style="color:${colorOf(ag.look.hex)}">${esc(ag.name)}</b><small>${esc(ag.job)}</small></div>`;
      }
      const files = (m.files || []).map((f) => `<span class="file">${ic("doc")}<span>${esc(f)}</span></span>`).join("");
      const body = m.t ? `<div class="bubble">${me && !a ? md(m.t, true) : me ? md(m.t, false) : md(m.t, !a)}</div>` : "";
      const done = m.steps ? stepsDone(m) : "";
      html += `<div class="dmsg${me ? " me" : ""}" style="margin-top:${!a && from ? 14 : gap}px">${from}${files}${body}${done}</div>`;
      prevSide = sideKey;
    }
    if (a) { if ((a.state === "working" || a.typing) && a.state !== "waiting") html += `<div style="margin-top:12px">${workBlock(a)}</div>`; }
    else if (squad.typing[0]) html += `<div style="margin-top:12px"><span class="dtyping" role="img" aria-label="${esc(squad.typing[0] + tr(" is typing", " schreibt"))}"><i></i><i></i><i></i></span></div>`;
    tx.innerHTML = html;
    if (!keepScroll) requestAnimationFrame(() => (scroller.scrollTop = scroller.scrollHeight));
  }
  // "… is working …" with the last three steps, as in the app (UI/WorkSteps.swift).
  function workBlock(a) {
    const steps = a.steps || [], shown = S.allSteps ? steps : steps.slice(-3);
    const more = steps.length > 3 ? `<button type="button" class="wmore press" data-act="steps-all" aria-expanded="${S.allSteps}">${S.allSteps ? tr("Fewer", "Weniger") : tr(`All steps (${steps.length})`, `Alle Schritte (${steps.length})`)}</button>` : "";
    return `<div class="dwork" role="status" aria-label="${esc(tr(a.name + " is working", a.name + " arbeitet"))}"><div class="wh"><span class="wpulse" aria-hidden="true"></span><span>${esc(tr(`${a.name} is working …`, `${a.name} arbeitet …`))}</span>${more}</div>${shown.length ? `<ul>${shown.map((x) => `<li>${ic(x.i)}<span>${esc(x.t)}</span></li>`).join("")}</ul>` : ""}</div>`;
  }
  // The folded "N steps" under a finished answer.
  function stepsDone(m) {
    const open = !!S.openSteps[m.id], n = m.steps.length;
    return `<div class="dsteps"><button type="button" class="press" data-steps="${m.id}" aria-expanded="${open}">${ic(open ? "down" : "right")}${n === 1 ? tr("1 step", "1 Schritt") : tr(`${n} steps`, `${n} Schritte`)}</button>${open ? `<ul>${m.steps.map((x) => `<li>${ic(x.i)}<span>${esc(x.t)}</span></li>`).join("")}</ul>` : ""}</div>`;
  }
  function drawCompose() {
    const a = current();
    area.placeholder = a ? tr(`Message ${a.name}`, `Nachricht an ${a.name}`) : phone() ? tr("Message the squad", "Nachricht an den Squad") : tr("Message the squad, @name brings in an agent", "Nachricht an den Squad, @Name holt einen Agenten dazu");
    area.value = S.drafts[S.sel] || "";
    const att = form.querySelector('[data-act="attach"]');
    att.innerHTML = ic(a ? "clip" : "at");
    if (a) {
      chips.innerHTML = SUGGEST.map((s) => `<button type="button" class="dchip press" data-suggest="${esc(s)}">${ic("arrowUL")}${esc(s)}</button>`).join("");
    } else {
      const groups = [...new Set(agents.filter((x) => x.group).map((x) => x.group))];
      chips.innerHTML = agents.map((x) => `<button type="button" class="dchip av-chip press" data-mention="${x.name}">${avatar(x.look, 18, { round: true })}@${esc(x.name)}<small>${esc(x.job)}</small></button>`).join("") +
        groups.map((g) => `<button type="button" class="dchip press" data-mention="${esc(g)}">@${esc(g)}<small>${tr("Group", "Gruppe")}</small></button>`).join("") +
        `<button type="button" class="dchip press" data-mention="${tr("all", "alle")}">@${tr("all", "alle")}</button>`;
    }
    chips.classList.remove("at-end"); chips.scrollLeft = 0;
    sizeArea();
  }
  function sizeArea() {
    area.style.height = "auto";
    area.style.height = Math.min(150, area.scrollHeight) + "px";
    sendBtn.disabled = !area.value.trim();
  }

  // ---------- right panel ----------
  function screen(a) {
    const title = tr(`${a.name}'s computer`, `Computer von ${a.name}`);
    const st = a.state === "waiting" ? [tr("waiting for you", "wartet auf dich"), "var(--d-warning)"] : a.state === "working" || a.typing ? [tr("working", "arbeitet"), "var(--d-success)"]
      : a.state === "online" ? [tr("ready", "bereit"), "var(--d-dim)"] : [tr("asleep", "schläft"), "var(--d-dim)"];
    const view = a.state === "asleep"
      ? `<div class="asleep">${ic("moon")}<b>${tr("Asleep", "Schläft")}</b><span>${tr(`Wakes up as soon as ${a.name} gets a task.`, `Wacht auf, sobald ${a.name} einen Auftrag bekommt.`)}</span></div>`
      : `<div class="live"><span class="path">~/${esc(SQUAD)} · ${providerTitle(a.provider)}</span>${(a.activity || []).slice(-7).map((l, i, all) => `<div class="${a.fresh && i === all.length - 1 ? "new" : ""}">› ${esc(l)}</div>`).join("")}</div>`;
    return `<div class="screen"><div class="bar"><i></i><i></i><i></i><b>${esc(title)}</b><span class="st" style="color:${st[1]}">${st[0]}</span></div><div class="view">${view}</div></div>`;
  }
  const clock = (s) => (s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` : `${pad(Math.floor(s / 60))}:${pad(s % 60)}`);
  function facts(a) {
    const models = a.provider === "claude" ? CLAUDE : CODEX;
    const opt = (list, v) => list.map(([k, l]) => `<option value="${k}"${k === v ? " selected" : ""}>${esc(l)}</option>`).join("");
    const live = a.state !== "asleep";
    return `<div class="facts">
      <div class="fact"><span>${tr("Working folder", "Arbeitsordner")}</span><span>${esc(SQUAD)}</span></div>
      <div class="fact"><span>${tr("Provider", "Anbieter")}</span><span>${providerTitle(a.provider)}</span></div>
      <div class="fact"><span>${tr("Model", "Modell")}</span><select class="sel" data-field="model" aria-label="${tr("Model", "Modell")}">${opt(models, a.model)}</select></div>
      <div class="fact"><span>${tr("Access", "Zugriff")}</span><select class="sel" data-field="access" aria-label="${tr("Access", "Zugriff")}">${opt(ACCESS, a.access)}</select></div>
      ${a.access === "full" ? `<p class="dnote warn">${tr("No sandbox and no confirmations: the agent can read, change and delete every file and app on this Mac. Only for agents you trust completely.", "Ohne Sandbox und ohne Rückfragen: Der Agent kann alle Dateien und Programme dieses Macs lesen, ändern und löschen. Nur für Agenten, denen du voll vertraust.")}</p>` : ""}
      <div class="fact"><span>${tr("Operate computer", "Computer bedienen")}</span><input type="checkbox" role="switch" class="switch" data-field="computer" aria-label="${tr("Operate computer", "Computer bedienen")}"${a.computer ? " checked" : ""}></div>
      ${a.computer ? `<p class="dnote">${a.provider === "claude" ? tr("Takes over screen, mouse and keyboard in any app, and controls Chrome through the Claude extension.", "Übernimmt Bildschirm, Maus und Tastatur in jedem Programm und steuert Chrome über die Claude-Erweiterung.") : tr("Takes over screen, apps and browser through Codex's computer control.", "Übernimmt Bildschirm, Programme und Browser über die Computersteuerung von Codex.")}</p>` : ""}
      ${live && S.restartNote[a.id] ? `<p class="dnote">${tr("The running session still works with the old settings.", "Die laufende Sitzung arbeitet noch mit den alten Einstellungen.")}${a.provider === "codex" ? tr(" Codex starts a new chat on restart.", " Codex beginnt beim Neustart einen neuen Chat.") : ""}</p><div><button type="button" class="pillb press" data-act="restart">${tr("Restart session", "Sitzung neu starten")}</button></div>` : ""}
      ${live ? `<div class="fact"><span>${tr("Running for", "Läuft seit")}</span><span class="since" data-since="${a.since}">${clock(a.since + Math.floor((Date.now() - started) / 1000))}</span></div>` : ""}
    </div>`;
  }
  let cpu = Array.from({ length: 40 }, (_, i) => 0.14 + 0.08 * Math.sin(i / 3) + Math.random() * 0.06);
  const sparkPath = () => {
    const w = 260, h = 46, pts = cpu.map((v, i) => `${(i / (cpu.length - 1)) * w},${(h - v * h).toFixed(1)}`);
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="M0,${h} L${pts.join(" L")} L${w},${h} Z" fill="rgba(77,155,255,.18)"/><path d="M${pts.join(" L")}" fill="none" stroke="#4d9bff" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`;
  };
  function macMonitor() {
    return `<div class="mac"><div class="hd"><h4>${tr("This Mac", "Dieser Mac")}</h4><span class="thermal">${ic("thermo")}${tr("Cool", "Kühl")}</span></div>
      <div class="meter"><div class="row2">${tr("Processor", "Prozessor")}<b class="cpu-val">${Math.round(cpu[cpu.length - 1] * 100)} %</b></div><div class="spark-box">${sparkPath()}</div></div>
      <div class="meter"><div class="row2">${tr("Memory", "Arbeitsspeicher")}<b>${DE ? "11,4 GB / 24,0 GB" : "11.4 GB / 24.0 GB"}</b></div><div class="bar5"><i style="width:47.5%"></i></div></div></div>`;
  }
  function computerTab(a) {
    const live = a.state !== "asleep";
    return screen(a) + (live ? `<div class="pills"><button type="button" class="pillb press" data-act="finder">${ic("folder")}${tr("In Finder", "Im Finder")}</button><button type="button" class="pillb press" data-act="proc">${ic("list")}${tr("Processes", "Prozesse")}</button></div>` : "") +
      facts(a) + macMonitor() +
      (live && a.files ? `<h4 class="sub-h">${tr("Recently edited", "Zuletzt bearbeitet")}</h4><div class="recent">${a.files.map((f) => `<div class="f"><i>${ic("doc")}</i><span>${esc(f)}</span></div>`).join("")}</div>` : "");
  }
  function routineTab(a) {
    const saved = a.routines;
    const draft = S.routineDraft[a.id];
    const shown = draft || saved.find((r) => r.id === S.routineSel[a.id]) || saved[0];
    let html = "";
    if (saved.length > 1) {
      html += `<div class="rlist">${saved.map((r) => `<button type="button" class="rrow press${shown && shown.id === r.id ? " on" : ""}" data-routine="${r.id}">${ic(r.kind === "folder" ? "folder" : "clock")}<span>${esc(cap(summary(r)))}</span><i class="d${r.active ? "" : " off"}"></i></button>`).join("")}</div>`;
    }
    if (!shown) {
      html += `<div style="font-size:15px;font-weight:600">${tr("No routine", "Keine Routine")}</div><p class="expl">${tr(`So far ${a.name} only works when asked.\n\nA routine runs at a fixed time, every few hours or when a folder changes, through macOS, even when Mochi Squad is closed.\n\nYou get the result as a notification and on Telegram or WhatsApp.`, `${a.name} arbeitet bisher nur auf Zuruf.\n\nEine Routine läuft zur festen Zeit, alle paar Stunden oder wenn sich ein Ordner ändert, über macOS, auch wenn Mochi Squad geschlossen ist.\n\nDas Ergebnis bekommst du als Mitteilung und per Telegram oder WhatsApp.`)}</p>`;
    } else {
      const r = shown, isNew = !saved.includes(r) && !!draft;
      const edit = S.routineEdit && S.routineEdit.id === r.id ? S.routineEdit : null;
      const v = edit || r;
      const changed = !!edit && JSON.stringify(stripRun(edit)) !== JSON.stringify(stripRun(r));
      const ready = v.task.trim() && (v.kind !== "folder" || v.folder);
      const TRIG = [["time", tr("At a time", "Zur Uhrzeit")], ["hours", tr("Every few hours", "Alle paar Stunden")], ["folder", tr("When a folder changes", "Wenn sich ein Ordner ändert")], ["keyword", tr("When I send a keyword", "Wenn ich ein Stichwort schicke")], ["link", tr("With a start link", "Über einen Start-Link")]];
      const testing = S.testing === r.id;
      html += `<div class="rtop"><input type="checkbox" role="switch" class="switch" data-rf="active" aria-label="${tr("Active", "Aktiv")}"${v.active ? " checked" : ""}><span>${v.active ? tr("Active", "Aktiv") : tr("Paused", "Pausiert")}</span><span class="grow"></span>
        ${isNew ? "" : `<button type="button" class="pillb press" data-act="r-delete">${tr("Delete", "Löschen")}</button><button type="button" class="pillb press" data-act="r-test" title="${tr("Run once now", "Jetzt einmal ausführen")}"${testing ? " disabled" : ""}>${testing ? tr("Running …", "Läuft …") : tr("Test run", "Testlauf")}</button>`}</div>
        <div class="lbl">${tr("Task", "Auftrag")}</div><textarea class="ta" data-rf="task" placeholder="${esc(tr(`What should ${a.name} do each time?`, `Was soll ${a.name} jedes Mal tun?`))}" aria-label="${tr("Task", "Auftrag")}">${esc(v.task)}</textarea>
        <div class="lbl">${tr("When", "Wann")}</div><div class="when"><div><select class="sel selbig" data-rf="kind" aria-label="${tr("When", "Wann")}">${TRIG.map(([k, l]) => `<option value="${k}"${k === v.kind ? " selected" : ""}>${l}</option>`).join("")}</select></div>`;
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
        html += `<div class="t">${ic("hash")}<span style="font-weight:400;font-size:13px">${tr("#report", "#bericht")}</span></div><p class="dnote">${tr("Write “#report …” to your coordinator on Telegram or WhatsApp. The routine starts, and the rest of your message goes along as part of the task. Works while Mochi Squad is open.", "Schreib „#bericht …“ per Telegram oder WhatsApp an deinen Koordinator. Die Routine startet, und der Rest deiner Nachricht geht als Teil des Auftrags mit. Funktioniert, solange Mochi Squad offen ist.")}</p>`;
      } else {
        html += `<div class="t">${ic("link")}<span style="font:11.5px var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">mochisquad://run?routine=${r.id}&amp;key=…</span></div><p class="dnote">${tr("Open this link from Shortcuts, Raycast, a Stream Deck or a script to start the routine. Mochi Squad opens if it is closed.", "Öffne diesen Link aus Kurzbefehlen, Raycast, einem Stream Deck oder einem Skript, um die Routine zu starten. Mochi Squad öffnet sich, wenn es zu ist.")}</p>`;
      }
      html += `</div>
        <label class="check"><input type="checkbox" data-rf="quiet"${v.quiet ? " checked" : ""}><span>${tr("Only tell me when there is something new", "Nur melden, wenn es etwas Neues gibt")}<small>${tr("The agent compares with its last run; quiet runs leave no message.", "Der Agent vergleicht mit seinem letzten Lauf; stille Läufe hinterlassen keine Nachricht.")}</small></span></label>
        <label class="check"><input type="checkbox" data-rf="web"${v.web ? " checked" : ""}><span>${tr("May search the web and read pages", "Darf im Internet suchen und Seiten lesen")}</span></label>
        <div class="pills"><button type="button" class="pillb primary press" data-act="r-save"${(isNew ? ready : changed && ready) ? "" : " disabled"}>${isNew ? tr("Create routine", "Routine anlegen") : tr("Save", "Speichern")}</button>${isNew ? `<button type="button" class="pillb press" data-act="r-discard">${tr("Discard", "Verwerfen")}</button>` : ""}</div>`;
      if (!isNew) {
        html += `<div class="runs"><h4>${tr("Run log", "Ablaufprotokoll")}</h4>` + (r.runs.length ? r.runs.map((run) => `<div class="run${run.fresh ? " fresh" : ""}"><div class="h"><span>${run.label || runDate(run[0], run[1])}</span><span>${run[2] === "quiet" ? tr("nothing new", "nichts Neues") : tr("done", "fertig")}</span></div>${run[3] ? `<p>${esc(run[3])}</p>` : ""}</div>`).join("")
          : `<p class="dnote" style="font-size:12.5px;margin-top:6px">${tr("No run yet. “Test run” starts the routine right away.", "Noch kein Lauf. „Testlauf“ startet die Routine sofort.")}</p>`) + "</div>";
      }
    }
    if (!draft) html += `<button type="button" class="dashed press" data-act="r-new">${ic("plus")}${tr("New routine", "Neue Routine")}</button>`;
    return html;
  }
  const stripRun = (r) => ({ task: r.task, kind: r.kind, hour: r.hour, minute: r.minute, days: r.days, active: r.active, quiet: r.quiet, web: r.web, every: r.every, folder: r.folder });
  const PART_COLORS = ["#9e7aff", "#4d9bff", "#00ba69"];
  function contextTab(a) {
    const parts = a.ctx.parts, total = parts.reduce((x, y) => x + y, 0);
    const names = [tr("Instructions, tools and skills", "Anweisungen, Werkzeuge und Skills"), tr("Conversation", "Gesprächsverlauf"), tr("Last answer", "Letzte Antwort")];
    const C = 2 * Math.PI * 52;
    let start = 0;
    const segs = parts.map((p, i) => { const len = (p / total) * C, gap = 0.006 * C; const s = `<circle cx="59" cy="59" r="52" fill="none" stroke="${PART_COLORS[i]}" stroke-width="14" stroke-dasharray="${Math.max(0, len - 2 * gap).toFixed(1)} ${C}" stroke-dashoffset="${(-(start + gap)).toFixed(1)}"/>`; start += len; return s; }).join("");
    const line = (k, v) => `<div class="fact mono"><span>${k}</span><span>${v}</span></div>`;
    return `<h4 class="sub-h" style="font-size:13px">${tr(`${a.name}'s context`, `Kontext von ${a.name}`)}</h4>
      <div class="ctx"><div class="donut-row"><div class="donut"><svg viewBox="0 0 118 118" aria-hidden="true"><circle cx="59" cy="59" r="52" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="14"/>${segs}</svg>
        <div class="c"><b>${fmtTokens(total)}</b><span>${tr("tokens", "Token")}</span></div></div>
        <div class="legend">${parts.map((p, i) => `<div><i style="background:${PART_COLORS[i]}"></i><span>${names[i]}<small>${Math.round((100 * p) / total)} % · ${fmtTokens(p)}</small></span></div>`).join("")}</div></div><hr>
        <div style="display:flex;flex-direction:column;gap:9px;font-size:12.5px">${line(tr("Model", "Modell"), esc(modelLabel(a)))}${line(tr("From the cache", "Aus dem Zwischenspeicher"), a.ctx.cache + " %")}${line("Skills", a.ctx.skills)}${line(tr("Tools", "Werkzeuge"), a.ctx.tools)}${line(tr("5-hour limit", "5-Stunden-Limit"), a.ctx.five + " %")}${line(tr("Weekly limit", "Wochenlimit"), a.ctx.week + " %")}</div></div>
      <div style="display:flex;flex-direction:column;gap:8px"><div><button type="button" class="pillb press" data-act="tidy">${ic("sparkles")}${tr("Summarise and start fresh", "Zusammenfassen und frisch weitermachen")}</button></div>
        <p class="expl" style="font-size:12px">${tr("Long chats get slower and use more of your plan.\n\nThis writes a short summary and continues in a fresh chat; the old one stays under “More chats”.", "Lange Chats werden langsamer und verbrauchen mehr vom Abo.\n\nDas schreibt eine kurze Zusammenfassung und macht in einem frischen Chat weiter; der alte bleibt unter „Weitere Chats“.")}</p></div>
      <div><button type="button" class="pillb press" data-act="conn">${ic("puzzle")}${tr("Manage connectors", "Konnektoren verwalten")}</button></div>
      <p class="expl" style="font-size:12px">${tr("Connectors are services (MCP servers) your agents may use. They are set up in the respective client.", "Konnektoren sind Dienste (MCP-Server), die deine Agenten nutzen dürfen. Sie werden im jeweiligen Client eingerichtet.")}</p>`;
  }
  function drawPanel(keepScroll) {
    const a = current();
    const show = S.panel && !!a;
    panel.hidden = !show;
    scrim.hidden = !(show && phone());
    if (!show) return;
    const body = panel.querySelector(".pbody"), top = body ? body.scrollTop : 0;
    const tabs = [["computer", "Computer"], ["routines", tr("Routines", "Routinen")], ["context", tr("Context", "Kontext")]];
    panel.innerHTML = `<div class="sheet-grip" aria-hidden="true"></div><div class="ptabs" role="tablist">${tabs.map(([k, l]) => `<button type="button" role="tab" class="press" id="tab-${k}" data-tab="${k}" aria-selected="${S.tab === k}" aria-controls="pbody" tabindex="${S.tab === k ? 0 : -1}">${l}</button>`).join("")}
      <span class="grow"></span><button type="button" class="icon-28 press" data-act="panel" aria-label="${tr("Hide column", "Spalte ausblenden")}" title="${tr("Hide column", "Spalte ausblenden")}">${ic("x")}</button></div>
      <div class="pbody" id="pbody" role="tabpanel" aria-labelledby="tab-${S.tab}">${S.tab === "computer" ? computerTab(a) : S.tab === "routines" ? routineTab(a) : contextTab(a)}</div>`;
    if (keepScroll) panel.querySelector(".pbody").scrollTop = top;
    a.fresh = false;
  }

  // ---------- popovers, menus, sheet, toast ----------
  let toastTimer = 0;
  function toast(html, ms = 4200) {
    toastEl.innerHTML = html; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (toastEl.hidden = true), ms);
  }
  // "Not in this demo" takes the place of the label above the window for a few seconds; another click starts over.
  const label = document.querySelector(".demo-label");
  let noteTimer = 0;
  if (label) {
    label.innerHTML = `<span class="lbl-a">${label.innerHTML}</span><span class="lbl-b" role="status" aria-live="polite"></span>`;
  }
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
  function closeAll(refocus) {
    const wasOpen = !usagePop.hidden || !squadMenu.hidden || !archMenu.hidden || !sheetWrap.hidden;
    usagePop.hidden = squadMenu.hidden = archMenu.hidden = sheetWrap.hidden = true;
    if (!(S.panel && phone() && current())) scrim.hidden = true;
    drawRail();
    side.querySelector('[data-act="squads"]')?.setAttribute("aria-expanded", "false");
    if (wasOpen && refocus && opener) {
      // The rail is redrawn on close: give the focus to the same button in its new copy.
      const again = document.contains(opener) ? opener : [...root.querySelectorAll(`[data-act="${opener.dataset.act}"]`)].find((el) => el.offsetParent);
      again && again.focus();
    }
  }
  function place(el, anchor, side) {
    // Measured on screen, placed in the window's own (unscaled) points.
    const w = root.getBoundingClientRect(), b = anchor.getBoundingClientRect(), k = scale();
    if (side === "right") { el.style.left = (b.right - w.left) / k + 10 + "px"; el.style.top = ""; el.style.bottom = Math.max(10, (w.bottom - b.bottom) / k - 10) + "px"; }
    else { el.style.left = Math.max(8, (b.left - w.left) / k) + "px"; el.style.top = (b.bottom - w.top) / k + 6 + "px"; el.style.bottom = ""; }
  }
  function openUsage(anchor) {
    const open = usagePop.hidden;
    closeAll(false);
    if (!open) return;
    // closeAll redraws the rail: measure the gauge's new copy.
    if (!document.contains(anchor)) anchor = [...root.querySelectorAll('[data-act="usage"]')].find((el) => el.offsetParent) || anchor;
    opener = anchor;
    const bar = (label, v, resets) => `<div class="w"><div class="r">${label}<b>${v} %</b></div><div class="bar5"><i style="width:${v}%"></i></div><small>${resets}</small></div>`;
    usagePop.innerHTML = `<div><h3>${tr("Plan usage", "Abo-Verbrauch")}</h3><p class="dnote" style="font-size:12px">${tr("What your agents used of your subscriptions. You get a warning at 80 % and 95 %.", "Was deine Agenten von deinen Abos verbraucht haben. Bei 80 % und 95 % bekommst du eine Warnung.")}</p></div>
      <div class="plan"><div class="h"><b>Claude · Max</b><small>${tr("as of 2 minutes ago", "Stand vor 2 Minuten")}</small></div>${bar(tr("5 hours", "5 Stunden"), 34, tr("Starts over in 2 hours", "Beginnt neu in 2 Stunden"))}${bar(tr("Week", "Woche"), 21, tr("Starts over on Thursday", "Beginnt neu am Donnerstag"))}</div>
      <div class="plan"><div class="h"><b>ChatGPT · Plus</b><small>${tr("as of 6 minutes ago", "Stand vor 6 Minuten")}</small></div>${bar(tr("5 hours", "5 Stunden"), 12, tr("Starts over in 4 hours", "Beginnt neu in 4 Stunden"))}${bar(tr("Week", "Woche"), 9, tr("Starts over on Monday", "Beginnt neu am Montag"))}</div>
      <p class="tiny">${tr("Claude plans report their numbers during chats and routine runs. A plan that has not reported yet shows none here.", "Claude-Abos melden ihre Zahlen in Chats und bei Routinen. Ein Abo, das noch nichts gemeldet hat, erscheint hier nicht.")}</p>`;
    usagePop.hidden = false;
    if (phone()) scrim.hidden = false; else place(usagePop, anchor, "right");
    drawRail();
    usagePop.setAttribute("tabindex", "-1"); usagePop.focus();
  }
  function openSquads(anchor) {
    const open = squadMenu.hidden;
    closeAll(false);
    if (!open) return;
    opener = anchor;
    squadMenu.innerHTML = `<button type="button" role="menuitem" data-m="none">${ic("check")}${esc(SQUAD)}</button><button type="button" role="menuitem" data-m="other">${tr("Website relaunch", "Website-Relaunch")}</button><hr>
      <button type="button" role="menuitem" data-m="add">${tr("Add squad …", "Squad hinzufügen …")}</button><button type="button" role="menuitem" data-m="finder">${tr("Show in Finder", "Im Finder öffnen")}</button>
      <button type="button" role="menuitem" data-m="remove" class="danger">${tr("Remove squad from Mochi Squad …", "Squad aus Mochi Squad entfernen …")}</button>`;
    squadMenu.hidden = false;
    place(squadMenu, anchor);
    anchor.setAttribute("aria-expanded", "true");
    squadMenu.querySelector("button").focus();
  }
  function openArchived(anchor, id) {
    closeAll(false);
    opener = anchor;
    archMenu.dataset.id = id;
    archMenu.innerHTML = `<button type="button" role="menuitem" data-m="restore">${tr("Bring back", "Zurückholen")}</button><hr><button type="button" role="menuitem" data-m="trash">${tr("Delete chats …", "Chats löschen …")}</button><button type="button" role="menuitem" data-m="delete" class="danger">${tr("Delete agent …", "Agent löschen …")}</button>`;
    archMenu.hidden = false;
    place(archMenu, anchor);
    archMenu.querySelector("button").focus();
  }
  function openSettings(anchor) {
    closeAll(false);
    opener = anchor;
    const st = S.settings;
    const tg = (k, label) => `<label class="tg"><span>${label}</span><input type="checkbox" role="switch" class="switch" data-set="${k}"${st[k] ? " checked" : ""}></label>`;
    sheet.innerHTML = `<div class="hd"><h3>${tr("Settings", "Einstellungen")}</h3><button type="button" class="pillb primary press" data-act="sheet-done">${tr("Done", "Fertig")}</button></div>
      <section><label class="fld"><span>${tr("Your name", "Dein Name")}</span><input type="text" data-set="name" value="${esc(st.name)}" placeholder="${tr("First name", "Vorname")}"></label>
        <label class="fld"><span>${tr("Coordinator", "Koordinator")}</span><input type="text" data-set="coord" value="${esc(st.coord)}"></label>
        <label class="fld"><span>${tr("Language", "Sprache")}</span><select class="sel" data-set="lang"><option value="system">System</option><option value="en"${st.lang === "en" ? " selected" : ""}>English</option><option value="de"${st.lang === "de" ? " selected" : ""}>Deutsch</option></select></label></section>
      <section><h4>${tr("Agent programs", "Agent-Programme")}</h4><div class="prog">Claude Code · Max<small>${tr("signed in", "angemeldet")}</small></div><div class="prog">Codex · ChatGPT Plus<small>${tr("signed in", "angemeldet")}</small></div></section>
      <section><h4>${tr("This Mac", "Dieser Mac")}</h4>${tg("awake", tr("Keep this Mac awake while Mochi Squad is open", "Diesen Mac wach halten, solange Mochi Squad offen ist"))}${tg("wake", tr("Wake this Mac for routines", "Diesen Mac für Routinen aufwecken"))}${tg("pulse", tr("Mochi looks after the squad on its own", "Mochi schaut von selbst nach dem Squad"))}</section>
      <p class="tiny">${tr("Sample settings: changes here stay in this page.", "Beispiel-Einstellungen: Änderungen bleiben in dieser Seite.")}</p>`;
    sheetWrap.hidden = false;
    sheet.querySelector("input").focus();
  }
  function showNotification() {
    if (notif.dataset.shown) return;
    notif.dataset.shown = "1";
    notif.innerHTML = `<img src="/app-icon.png" alt=""><div><b>Mira</b><span>${esc(tr("Monday competitor check: two agencies raised their hourly rates (+€5 and +€10).", "Montags-Check Konkurrenz: Zwei Agenturen haben ihre Stundensätze erhöht (+5 und +10 €)."))}</span></div><small>${tr("now", "jetzt")}</small>`;
    notif.setAttribute("aria-label", tr("Notification from Mira: routine result. Open Mira's routines.", "Mitteilung von Mira: Ergebnis einer Routine. Miras Routinen öffnen."));
    notif.hidden = false;
    setTimeout(() => (notif.hidden = true), 10000);
  }

  // ---------- actions ----------
  function select(id) {
    if (S.sel === id && !(phone() && !S.inChat)) return;
    S.drafts[S.sel] = area.value;
    S.sel = id; S.allSteps = false; S.routineEdit = null;
    S.inChat = true;
    root.classList.toggle("in-chat", true);
    if (phone()) S.panel = false;
    drawAll();
    if (!phone()) area.focus({ preventScroll: true });
  }
  function drawAll() { drawRail(); drawSide(); drawHead(); drawTranscript(); drawCompose(); drawPanel(); }
  function refreshAgent(a) { drawSide(); if (current() === a) { drawHead(); drawTranscript(); drawPanel(true); } }

  const wait = (ms) => new Promise((r) => setTimeout(r, still ? Math.min(ms, 300) : ms));
  let msgSeq = 0;
  async function respond(a, text, plan) {
    const before = a.steps; a.steps = [];
    a.typing = true; refreshAgent(a);
    for (const x of plan) { await wait(650 + Math.random() * 300); a.steps.push(x); if (current() === a) drawTranscript(); }
    await wait(600 + Math.random() * 300);
    a.typing = false;
    a.steps = before;
    if (a.state === "working") a.state = "online";
    a.msgs.push({ k: "a", t: text, steps: plan, id: "s" + ++msgSeq });
    a.time = nowHM();
    refreshAgent(a);
  }
  const nowHM = () => { const d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  async function send(text) {
    text = text.trim();
    if (!text) return;
    const a = current();
    area.value = ""; S.drafts[S.sel] = ""; sizeArea();
    if (a && a.state === "waiting") {
      area.value = text; S.drafts[S.sel] = text; sizeArea();
      return toast(tr(`${a.name} cannot take a message right now (waiting for your answer). Your text stays here.`, `${a.name} kann gerade keine Nachricht annehmen (wartet auf deine Antwort). Dein Text bleibt hier stehen.`));
    }
    if (a) {
      a.msgs.push({ k: "u", t: text.replace(/`/g, "'") });
      if (a.state === "asleep") { a.state = "online"; a.since = -Math.floor((Date.now() - started) / 1000); }
      a.activity = (a.activity || []).concat(tr("New message: ", "Neue Nachricht: ") + text.slice(0, 60));
      a.fresh = true;
      drawSide(); drawHead(); drawTranscript(); drawPanel(true);
      await respond(a, reply(a.id, text), stepsFor(a.id, text));
    } else {
      squad.lines.push({ k: "u", t: text });
      const named = agents.find((x) => new RegExp("@" + x.name + "\\b", "i").test(text)) || byId("mochi");
      drawSide(); drawTranscript();
      squad.typing = [...new Set(squad.typing.concat(named.name))]; drawHead(); drawSide(); drawTranscript();
      await wait(1500 + Math.random() * 600);
      squad.typing = squad.typing.filter((n) => n !== named.name);
      squad.lines.push({ k: "a", from: named.id, t: reply(named.id, text.replace(/@\S+\s*/g, "").trim() || text) });
      if (S.sel === "squad") { drawHead(); drawTranscript(); }
      drawSide();
    }
  }
  async function answer(allow) {
    const a = byId("juna");
    a.msgs = a.msgs.filter((m) => m.k !== "prompt");
    a.msgs.push({ k: "answered", allow, t: allow ? tr("You allowed it", "Du hast es erlaubt") : tr("You denied it", "Du hast es abgelehnt") });
    a.state = "working"; a.activity.push(allow ? tr("Edited Texts/newsletter-december.md", "Texte/newsletter-dezember.md geändert") : tr("Edit denied: file left unchanged", "Änderung abgelehnt: Datei unverändert")); a.fresh = true;
    if (allow) a.files = [tr("newsletter-december.md", "newsletter-dezember.md")].concat(a.files || []);
    refreshAgent(a); drawRail();
    if (current() === a) area.focus({ preventScroll: true });
    await wait(1800);
    a.state = "online";
    a.msgs.push(allow
      ? { k: "a", files: [tr("newsletter-december.md", "newsletter-dezember.md")], t: tr("Saved: `Texts/newsletter-december.md` is updated. Shall I hand it to Theo for proofreading?", "Gespeichert: `Texte/newsletter-dezember.md` ist aktualisiert. Soll ich ihn Theo zum Gegenlesen geben?") }
      : { k: "a", t: tr("Okay, I left the file unchanged. Shall I paste the draft here in the chat instead, so you can read it first?", "Okay, die Datei bleibt unverändert. Soll ich dir den Entwurf stattdessen hier in den Chat schreiben, damit du ihn erst liest?") });
    a.time = nowHM();
    refreshAgent(a); drawRail();
  }

  // ---------- events ----------
  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-sel], .notif, a");
    if (!t || !root.contains(t)) { if (!e.target.closest(".pop, .menu, .sheet")) closeAll(false); return; }
    if (t.matches("a")) return;
    if (t === notif) { notif.hidden = true; select("mira"); S.tab = "routines"; S.panel = true; S.routineSel.mira = "r-mira-1"; S.routineEdit = null; drawHead(); drawPanel(); return; }
    if (!t.closest(".pop, .menu, .sheet") && !t.matches('[data-act="usage"], [data-act="squads"]')) closeAll(false);
    const act = t.dataset.act;
    if (t.dataset.sel) return select(t.dataset.sel);
    if (t.dataset.group) { S.folded[t.dataset.group] = !S.folded[t.dataset.group]; drawSide(); side.querySelector(`[data-group="${t.dataset.group}"]`)?.focus(); return; }
    if (t.dataset.arch) return openArchived(t, t.dataset.arch);
    if (t.dataset.answer) return answer(t.dataset.answer === "allow");
    if (t.dataset.suggest) return send(t.dataset.suggest);
    if (t.dataset.mention) { const m = "@" + t.dataset.mention; if (!new RegExp(m + "\\b", "i").test(area.value)) area.value = m + " " + area.value; sizeArea(); area.focus(); return; }
    if (t.dataset.steps) { const id = t.dataset.steps; S.openSteps[id] = !S.openSteps[id]; drawTranscript(true); tx.querySelector(`[data-steps="${id}"]`)?.focus(); return; }
    if (t.dataset.act === "steps-all") { S.allSteps = !S.allSteps; drawTranscript(true); tx.querySelector('[data-act="steps-all"]')?.focus(); return; }
    if (t.dataset.tab) { S.tab = t.dataset.tab; drawPanel(); panel.querySelector(`[data-tab="${S.tab}"]`).focus(); return; }
    if (t.dataset.routine) { S.routineSel[S.sel] = t.dataset.routine; S.routineEdit = null; drawPanel(true); return; }
    if (t.dataset.day) {
      const a = current(), r = editing(a); if (!r) return;
      const d = +t.dataset.day, set = new Set(r.days.length ? r.days : [1, 2, 3, 4, 5, 6, 7]);
      set.has(d) ? set.delete(d) : set.add(d);
      if (!set.size) return;
      r.days = set.size === 7 ? [] : [...set].sort(); drawPanel(true); root.querySelector(`[data-day="${d}"]`)?.focus(); return;
    }
    if (t.dataset.m) {
      const m = t.dataset.m, id = archMenu.dataset.id;
      closeAll(true);
      if (m === "restore") { const i = archived.findIndex((x) => x.id === id); const x = archived.splice(i, 1)[0]; agents.push({ ...x, provider: "claude", model: "claude-sonnet-5-5", access: "read", state: "asleep", time: "Yesterday", ctx: { parts: [5200, 9100, 1200], cache: 66, skills: 1, tools: 12, five: 34, week: 21 }, msgs: [], routines: [] }); S.archive = false; drawSide(); toast(tr(`${x.name} is back in the squad.`, `${x.name} ist wieder im Squad.`)); }
      else if (m !== "none") notInDemo(t.textContent.trim());
      return;
    }
    switch (act) {
      case "usage": return openUsage(t);
      case "settings": return openSettings(t);
      case "squads": return openSquads(t);
      case "search": S.searching = !S.searching; if (!S.searching) S.query = ""; drawSide(); if (S.searching) side.querySelector(".side-search input").focus(); return;
      case "archive": S.archive = !S.archive; drawSide(); return;
      case "hide": S.listHidden = true; drawSide(); drawHead(); chead.querySelector('[data-act="show"]')?.focus(); return;
      case "show": S.listHidden = false; drawSide(); drawHead(); side.querySelector('[data-act="hide"]')?.focus(); return;
      case "back": S.inChat = false; S.panel = false; root.classList.remove("in-chat"); drawPanel(); side.querySelector(".row.on")?.focus(); return;
      case "panel": S.panel = !S.panel; drawHead(); drawPanel(); if (S.panel) panel.querySelector('[role="tab"][aria-selected="true"]').focus(); else chead.querySelector('[data-act="panel"]')?.focus(); return;
      case "end": { const a = current(); if (a.state === "waiting") return toast(tr(`${a.name} is waiting for your answer first.`, `${a.name} wartet zuerst auf deine Antwort.`)); a.state = "asleep"; a.typing = false; S.console = false; if (a.id === "otto") squad.typing = []; drawAll(); return; }
      case "restart": S.restartNote[S.sel] = false; drawPanel(true); toast(tr("Session restarted with the new settings.", "Sitzung mit den neuen Einstellungen neu gestartet.")); return;
      case "sheet-done": closeAll(true); return;
      case "r-new": { const a = current(); S.routineDraft[a.id] = { id: "new-" + Date.now(), task: "", kind: "time", hour: 8, minute: 0, days: [], active: true, quiet: false, web: false, runs: [] }; S.routineEdit = S.routineDraft[a.id]; drawPanel(true); panel.querySelector(".ta")?.focus(); return; }
      case "r-discard": delete S.routineDraft[S.sel]; S.routineEdit = null; drawPanel(true); return;
      case "r-save": {
        const a = current(), draft = S.routineDraft[a.id];
        if (draft) { a.routines.push(draft); S.routineSel[a.id] = draft.id; delete S.routineDraft[a.id]; }
        else { const r = shownRoutine(a); Object.assign(r, stripRun(S.routineEdit)); }
        S.routineEdit = null; drawPanel(true); toast(tr("Saved. In the app, macOS now runs it on schedule.", "Gespeichert. In der App führt macOS sie jetzt nach Plan aus.")); return;
      }
      case "r-delete": notInDemo(tr("Delete routine", "Routine löschen")); return;
      case "r-test": {
        const a = current(), r = shownRoutine(a);
        S.testing = r.id; drawPanel(true);
        setTimeout(() => {
          S.testing = null;
          r.runs.unshift(Object.assign([0, nowHM(), "done", tr("Test run in the demo: in the app the agent would do the task now and report here.", "Testlauf in der Demo: In der App würde der Agent den Auftrag jetzt erledigen und hier berichten.")], { label: tr("Just now", "Gerade eben"), fresh: true }));
          if (current() === a && S.tab === "routines") drawPanel(true);
        }, still ? 300 : 2400);
        return;
      }
      case "r-folder": notInDemo(tr("Choose folder", "Ordner wählen")); return;
      case "tidy": notInDemo(tr("Summarise and start fresh", "Zusammenfassen und frisch weitermachen")); return;
      case "finder": notInDemo(tr("In Finder", "Im Finder")); return;
      case "attach": if (current()) notInDemo(tr("Attach images or files", "Bilder oder Dateien anhängen")); else { area.value = "@" + area.value; sizeArea(); area.focus(); } return;
      case "mic": notInDemo(tr("Dictate", "Diktieren")); return;
      case "edit": notInDemo(tr("Edit agent", "Agent bearbeiten")); return;
      default: {
        const label = t.getAttribute("aria-label") || t.textContent.trim();
        if (act) notInDemo(label.split(":")[0]);
      }
    }
  });
  scrim.addEventListener("click", () => { closeAll(false); if (S.panel) { S.panel = false; drawHead(); drawPanel(); } });
  notif.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); notif.click(); } });

  const shownRoutine = (a) => a.routines.find((r) => r.id === S.routineSel[a.id]) || a.routines[0];
  function editing(a) {
    const draft = S.routineDraft[a.id];
    if (draft) return (S.routineEdit = draft);
    const r = shownRoutine(a); if (!r) return null;
    if (!S.routineEdit || S.routineEdit.id !== r.id) S.routineEdit = { ...stripRun(r), id: r.id, days: [...r.days] };
    return S.routineEdit;
  }
  root.addEventListener("input", (e) => {
    const t = e.target;
    if (t === area) { S.drafts[S.sel] = area.value; sizeArea(); return; }
    if (t.matches(".side-search input")) { S.query = t.value; drawSide(); return; }
    if (t.dataset.set) { S.settings[t.dataset.set] = t.type === "checkbox" ? t.checked : t.value; if (t.dataset.set === "name") { drawRail(); drawSide(); } return; }
    if (t.dataset.rf === "task") {
      const r = editing(current()); r.task = t.value;
      const save = panel.querySelector('[data-act="r-save"]'), stored = shownRoutine(current());
      const isNew = !!S.routineDraft[S.sel];
      save.disabled = !(t.value.trim() && (isNew || JSON.stringify(stripRun(r)) !== JSON.stringify(stripRun(stored))));
    }
  });
  root.addEventListener("change", (e) => {
    const t = e.target, a = current();
    if (t.dataset.field && a) {
      if (t.dataset.field === "computer") a.computer = t.checked; else a[t.dataset.field] = t.value;
      if (a.state !== "asleep") S.restartNote[a.id] = true;
      drawPanel(true); panel.querySelector(`[data-field="${t.dataset.field}"]`)?.focus(); return;
    }
    if (t.dataset.rf && t.dataset.rf !== "task" && a) {
      const r = editing(a), k = t.dataset.rf;
      r[k] = t.type === "checkbox" ? t.checked : k === "kind" ? t.value : +t.value;
      if (k === "kind" && t.value === "folder" && !r.folder) r.folder = null;
      drawPanel(true); panel.querySelector(`[data-rf="${k}"]`)?.focus(); return;
    }
    if (t.dataset.set === "lang" && t.value !== "system" && t.value !== (DE ? "de" : "en")) {
      toast(tr(`The app would now speak German. <a href="/de/demo/">Open the German demo</a>`, `Die App spräche jetzt Englisch. <a href="/demo/">Englische Demo öffnen</a>`), 6000);
    }
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); send(area.value); });
  area.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(area.value); }
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!usagePop.hidden || !squadMenu.hidden || !archMenu.hidden || !sheetWrap.hidden) { closeAll(true); e.stopPropagation(); return; }
      if (S.panel && phone()) { S.panel = false; drawHead(); drawPanel(); chead.querySelector('[data-act="panel"]')?.focus(); return; }
      if (!toastEl.hidden) toastEl.hidden = true;
    }
    // Tabs: arrow keys move between Computer, Routines and Context.
    if (e.target.matches('[role="tab"]') && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      const keys = ["computer", "routines", "context"], i = keys.indexOf(S.tab);
      S.tab = keys[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3]; drawPanel(); panel.querySelector(`[data-tab="${S.tab}"]`).focus(); e.preventDefault();
    }
    // Menus: arrow keys walk the items.
    const menu = e.target.closest(".menu");
    if (menu && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      const items = [...menu.querySelectorAll("button")], i = items.indexOf(e.target);
      items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus(); e.preventDefault();
    }
    // The settings sheet keeps Tab inside.
    if (e.key === "Tab" && !sheetWrap.hidden) {
      const stops = [...sheet.querySelectorAll("button, input, select")], i = stops.indexOf(document.activeElement);
      e.preventDefault(); stops[(i + (e.shiftKey ? stops.length - 1 : 1) + stops.length) % stops.length].focus();
    }
  });
  sheetWrap.addEventListener("click", (e) => { if (e.target === sheetWrap) closeAll(true); });

  // Live bits: the session clocks, the processor curve, Otto's progress.
  if (!still) {
    setInterval(() => {
      cpu = cpu.slice(1).concat(Math.max(0.05, Math.min(0.9, cpu[cpu.length - 1] + (Math.random() - 0.5) * 0.12 + (running() ? 0.02 : -0.01))));
      const box = panel.querySelector(".spark-box"); if (box) box.innerHTML = sparkPath();
      const val = panel.querySelector(".cpu-val"); if (val) val.textContent = Math.round(cpu[cpu.length - 1] * 100) + " %";
    }, 2000);
  }
  setInterval(() => {
    panel.querySelectorAll(".since").forEach((el) => (el.textContent = clock(+el.dataset.since + Math.floor((Date.now() - started) / 1000))));
  }, 1000);
  const otto = byId("otto");
  let step = 0;
  const ottoTimer = setInterval(() => {
    if (otto.state !== "working" || step >= otto.live.length) return clearInterval(ottoTimer);
    otto.activity.push(otto.live[step++]); otto.fresh = true;
    if (current() === otto && S.tab === "computer") drawPanel(true);
    if (otto.liveSteps[step - 1]) otto.steps.push(otto.liveSteps[step - 1]);
    if (current() === otto) drawTranscript(true);
  }, still ? 20000 : 9000);
  setTimeout(showNotification, still ? 2500 : 5000);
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
    if (was !== stacked) { S.panel = !stacked; drawAll(); }
  }
  chips.addEventListener("scroll", () => chips.classList.toggle("at-end", chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 4), { passive: true });
  addEventListener("resize", () => {
    fit(); if (!phone()) { root.classList.remove("in-chat"); scrim.hidden = true; } else root.classList.toggle("in-chat", S.inChat); });

  drawAll();
  fit();
})();
