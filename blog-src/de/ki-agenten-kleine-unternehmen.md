---
title: KI-Agenten für kleine Unternehmen: 10 Aufgaben für heute
description: Zehn Aufgaben, die KI-Agenten im kleinen Unternehmen heute übernehmen: mit Beispiel-Auftrag, nötigen Rechten und dem, was ein Mensch prüfen sollte.
slug: ki-agenten-kleine-unternehmen
lang: de
translation: ai-agents-small-business
date: 2026-11-29
updated: 2026-11-29
keywords: ki-agenten unternehmen, ki-agenten kmu, ki mitarbeiter, ki agenten marketing, ki im büro automatisieren, agenten-squad
---

# KI-Agenten für kleine Unternehmen: 10 Aufgaben, die ein Agenten-Squad heute übernimmt

**Kurzantwort:** Ein KI-Agent ist eine KI, die nicht nur antwortet, sondern in deinen Dateien selbst arbeitet: Sie liest Unterlagen, schreibt Entwürfe, sortiert Ordner und recherchiert im Netz. Für kleine Unternehmen lohnt es sich, mit wenigen, klar umrissenen Aufgaben anzufangen, etwa Wochenberichten, Angebotsentwürfen oder Protokollen, und jedes Ergebnis von einem Menschen prüfen zu lassen, bevor es das Haus verlässt.

*Wir entwickeln Mochi Squad. Die Beispiele beziehen sich auf Mochi Squad 0.2.1, gelten im Kern aber für jeden Agenten auf Basis von Claude Code oder Codex.*

## Was unterscheidet Chatbot, KI-Agent und „KI-Mitarbeiter“?

Ein **Chatbot** antwortet auf das, was du ihm hineinkopierst, und du verarbeitest das Ergebnis selbst weiter. Ein **KI-Agent** arbeitet mit Werkzeugen: Programme wie Claude Code von Anthropic und Codex von OpenAI lesen und ändern Dateien in einem Ordner, führen kleine Skripte aus und lesen, wenn du es erlaubst, Webseiten. Du gibst einen Auftrag, der Agent erledigt die Schritte.

„**KI-Mitarbeiter**“ ist vor allem ein Werbebegriff. Ein Agent übernimmt einzelne Arbeitsschritte; Verantwortung und Entscheidungen bleiben bei dir.

Mochi Squad ist eine kostenlose Open-Source-App für den Mac, die diese offiziellen Programme mit deinem eigenen Claude- oder ChatGPT-Abo startet. Jeder Agent bekommt einen Namen, eine Aufgabe und ein eigenes Modell.

## Welche Rechte braucht ein Agent?

Bei jeder Aufgabe unten steht eine von drei Zugriffsstufen:

| Stufe | Was der Agent darf | Passt für |
|---|---|---|
| **Nur lesen** | liest im Projektordner, schreibt nichts | Prüfen, Zusammenfassen, Antworten im Chat |
| **Im Projekt ändern** | schreibt in einer Sandbox nur im Projektordner | Entwürfe, Berichte, Ordner aufräumen |
| **Vollzugriff** | ohne Sandbox und Rückfragen, auf dem ganzen Mac | nur in Ausnahmefällen |

Eine **Sandbox** ist ein abgeschotteter Bereich: Der Agent kommt dort nicht an Passwörter, den Schlüsselbund oder Ordner außerhalb des Projekts. Ein leerer neuer Agent startet mit **Nur lesen**, Vollzugriff schaltest du nur bewusst ein. Mehr dazu unter [Zugriffsstufen und Sandbox](/docs/de/access-levels/). In der nächsten Version heißt die mittlere Stufe „Im Ordner ändern“.

## 10 Aufgaben mit fertigem Startauftrag

Die Aufträge sind Beispiele; pass Ordner und Formate an.

### Marketing

#### 1. Wochenbericht aus Exporten

- **Beispiel-Auftrag:** „Lies alle CSV-Dateien in `exporte/kw48`. Schreib einen Wochenbericht nach `berichte/kw48.md`: drei Kennzahlen im Vergleich zur Vorwoche, Auffälligkeiten, offene Fragen. Erfinde keine Werte.“
- **Rechte:** Im Projekt ändern.
- **Mensch prüft:** zwei, drei Zahlen stichprobenartig gegen die Quelle. Als Routine „Zur Uhrzeit“ läuft der Bericht jeden Freitag von selbst.

#### 2. Entwürfe für Blog, Newsletter und Social Media

- **Beispiel-Auftrag:** „Mach aus `notizen/messe.md` einen Newsletter-Entwurf mit etwa 300 Wörtern und drei kurze LinkedIn-Varianten. Halte dich an `stil/tonalitaet.md`. Markiere jede Aussage, die nicht in den Notizen steht.“
- **Rechte:** Im Projekt ändern.
- **Mensch prüft:** Ton, Fakten und alles Markierte. Die Stilvorgabe lässt sich als [Skill](/docs/de/skills/) hinterlegen, eine Anleitungsdatei, die der Agent von selbst nutzt.

#### 3. Wettbewerbs-Check

- **Beispiel-Auftrag:** „Sieh dir die Preis- und Neuigkeitenseiten der drei Anbieter in `wettbewerb/liste.md` an. Notiere in `wettbewerb/stand.md`, was sich seit dem letzten Stand geändert hat, mit Link und Datum.“
- **Rechte:** Im Projekt ändern, plus Internet. Ein Claude-Agent fragt im Chat, bevor er sucht; eine Routine braucht die Option „Darf im Internet suchen und Seiten lesen“. Codex-Agenten suchen nur mit Vollzugriff im Netz, nimm hier also Claude.
- **Mensch prüft:** die Links. Mit „Nur melden, wenn es etwas Neues gibt“ bleibt eine Montagsroutine still, wenn sich nichts getan hat.

### Vertrieb

#### 4. Angebotsentwurf

- **Beispiel-Auftrag:** „Erstelle aus `anfragen/mueller.txt`, der Vorlage `vorlagen/angebot.md` und `preise.csv` einen Angebotsentwurf. Nutze nur Positionen aus der Preisliste und liste am Ende alles auf, was in der Anfrage unklar ist.“
- **Rechte:** Im Projekt ändern.
- **Mensch prüft:** jede Position, jeden Preis, Fristen und Zusagen. Ein Angebot geht nie ungeprüft raus.

#### 5. Lead-Recherche

- **Beispiel-Auftrag:** „Recherchiere zu den Firmen in `leads/liste.csv` öffentlich auffindbare Angaben: Branche, ungefähre Größe, Website, ein aktuelles Thema. Schreib eine Tabelle nach `leads/recherche.md`, mit Quelle je Zeile. Was du nicht findest, bleibt leer.“
- **Rechte:** Im Projekt ändern, plus Internet (Claude-Agent).
- **Mensch prüft:** Quellen und Aktualität. Bleib bei Firmenangaben statt Profilen von Privatpersonen; mehr in [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/).

### Büro

#### 6. Ordner sortieren und benennen

- **Beispiel-Auftrag:** „Sortiere die Dateien in `eingang/` nach Kunde und Jahr in Unterordner und benenne sie nach dem Muster `JJJJ-MM-TT_Kunde_Inhalt`. Lösche nichts. Schreib alle Umbenennungen nach `eingang/protokoll.md`.“
- **Rechte:** Im Projekt ändern; der Ordner muss im Projekt liegen.
- **Mensch prüft:** das Protokoll. Leg vorher eine Sicherung an. Eine Routine „Wenn sich ein Ordner ändert“ sortiert danach Neues von selbst ein.

#### 7. Protokoll aus Notizen

- **Beispiel-Auftrag:** „Mach aus `notizen/besprechung-28-11.md` ein Protokoll: Teilnehmende, Beschlüsse, Aufgaben mit Verantwortlichen und Termin. Was nicht eindeutig ist, kommt unter ‚Offen‘.“
- **Rechte:** Im Projekt ändern.
- **Mensch prüft:** Beschlüsse und Zuständigkeiten, bevor das Protokoll verteilt wird.

#### 8. Rechnungsliste aufbereiten

- **Beispiel-Auftrag:** „Lies `buchhaltung/offene-posten.csv`. Sortiere nach Fälligkeit, markiere alles, was mehr als 14 Tage überfällig ist, und schreib je Kunde einen freundlichen Erinnerungsentwurf nach `entwuerfe/erinnerungen.md`.“
- **Rechte:** Im Projekt ändern; für eine reine Auswertung im Chat reicht **Nur lesen**.
- **Mensch prüft:** ob die Zahlung nicht schon eingegangen ist. Die Erinnerung verschickst du selbst, Zahlungen und Buchungen löst kein Agent aus.

### Entwicklung und Daten

#### 9. Kleine Website-Korrekturen

- **Beispiel-Auftrag:** „In `website/` sind auf der Kontaktseite die Öffnungszeiten veraltet. Trag die Zeiten aus `infos/oeffnungszeiten.md` ein, prüf alle Seiten auf kaputte interne Links und zeig mir jede geänderte Datei.“
- **Rechte:** Im Projekt ändern. In der Sandbox startet der Agent keinen lokalen Testserver; den öffnest du selbst.
- **Mensch prüft:** die Änderungen in der Vorschau. Veröffentlichen bleibt bei dir.

#### 10. Datenexport bereinigen

- **Beispiel-Auftrag:** „Bereinige `export/kunden.csv`: doppelte Zeilen entfernen, Datum als TT.MM.JJJJ, Postleitzahlen als Text. Schreib das Ergebnis in eine neue Datei, lass das Original unverändert und notiere, wie viele Zeilen du geändert hast.“
- **Rechte:** Im Projekt ändern.
- **Mensch prüft:** Zeilenzahl vorher und nachher, ein paar Stichproben.

## Warum ein Squad statt eines einzelnen Bots?

Statt eines Agenten für alles helfen mehrere Agenten mit je einer Rolle, zum Beispiel Mira als Researcherin mit Internetzugriff, Otto als Autor für Entwürfe und Protokolle und Rita als Reviewerin, die nur liest und die Entwürfe der anderen auf Fehler prüft.

Jedes Projekt hat einen **Koordinator**. Ihm schreibst du, wenn du nicht weißt, wer zuständig ist; er sieht, woran alle arbeiten, und verteilt Aufträge. Im [Squad-Chat](/docs/de/team-chat/) sprichst du mit `@Mira` eine Agentin direkt an, mit `@all` alle. Agenten holen sich auch gegenseitig dazu, etwa Otto die Reviewerin Rita. In Version 0.2.1 heißt der Eintrag in der App noch „Team“.

Unterwegs erreichst du den Koordinator per Telegram oder WhatsApp (inoffiziell); der Mac muss dafür wach sein.

## Was kosten KI-Agenten im kleinen Unternehmen?

Mochi Squad selbst kostet nichts, auch in Firmen, ohne Gebühr pro Arbeitsplatz und unter der Lizenz Apache-2.0 ([Mochi Squad bei der Arbeit](/docs/de/work-and-license/)). Du brauchst aber ein Abo bei Anthropic oder OpenAI, das Claude Code oder Codex enthält. API-Schlüssel sind nicht nötig.

Die aktuellen Preise stehen bei den Anbietern: [Claude-Preise](https://claude.com/pricing) und [ChatGPT-Preise](https://chatgpt.com/pricing). Am 29.11.2026 nannte Anthropic für Claude Pro 20 US-Dollar im Monat bei monatlicher Zahlung. Preise ändern sich und unterscheiden sich nach Region.

Realistisch rechnen heißt:

1. **Mit einem Abo anfangen.** Für einen Pilot mit zwei, drei Agenten reicht meist ein Einstiegsabo.
2. **Limits beachten.** Jedes Abo hat ein Fünf-Stunden- und ein Wochenlimit. Viele Agenten, Routinen und gründliches Nachdenken verbrauchen mehr; die Anzeige in der App warnt bei 80 und 95 Prozent.
3. **Leichte Modelle für leichte Aufgaben**, etwa zum Sortieren.
4. **Zusatzkosten kennen.** Manche Abos können über den Monatspreis hinaus Nutzungsguthaben ziehen. Das stellst du beim Anbieter ein. Überblick: [Was es kostet](/docs/de/pricing/).

## Welche Regeln sollte ein kleines Unternehmen festlegen?

- **So wenig Rechte wie möglich.** Erst „Nur lesen“, dann „Im Projekt ändern“. Vollzugriff nie für Agenten, die fremde Webseiten oder Dateien lesen. Routinen laufen in Mochi Squad ohnehin nie mit Vollzugriff.
- **Entwürfe statt Versand.** Was an Kunden, Behörden oder die Öffentlichkeit geht, schickt ein Mensch.
- **Nie automatisch:** Zahlungen, Kundenzusagen, Verträge, Löschen, Veröffentlichen.
- **Sicherung vor dem ersten Aufräumen.**
- **Klären, was in den Ordner darf.** Was ein Agent liest, geht an Anthropic oder OpenAI. Personaldaten und Vertrauliches bleiben draußen, bis das geklärt ist.

## Wann passt Mochi Squad nicht?

- **Du arbeitest unter Windows oder Linux.** Mochi Squad gibt es bisher nur für macOS 14 oder neuer. Die [Codex-App von OpenAI](https://openai.com/index/introducing-the-codex-app/) gibt es laut OpenAI auch für Windows.
- **Aufgaben sollen laufen, während der Rechner aus ist.** Anthropic bietet [Aufgaben in der Cloud](https://code.claude.com/docs/en/desktop-scheduled-tasks), die laut Doku auch dann laufen, aber ohne Zugriff auf lokale Dateien.
- **Du brauchst fertige Anbindungen an CRM, Buchhaltung oder Mailversand.** Mochi Squad bringt keine eigenen mit. Dienste lassen sich als Connector in Claude Code oder Codex einbinden; das richtest und verantwortest du selbst.
- **Du willst nicht in Ordnern arbeiten.** Dann ist ein Chat im Browser einfacher. Alle Wege ohne Kommandozeile zeigt [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/).

## So startest du einen 30-Tage-Pilot

1. **Woche 1:** Einen Agenten mit „Nur lesen“ anlegen und einen Ordner mit Unterlagen zusammenfassen lassen.
2. **Woche 2:** Auf „Im Projekt ändern“ wechseln, eine Aufgabe aus der Liste übernehmen und dafür eine [Routine](/docs/de/routines/) einrichten.
3. **Woche 3:** Einen Reviewer dazunehmen und beide im Squad-Chat zusammenarbeiten lassen.
4. **Woche 4:** Bilanz ziehen. Notier dir über den ganzen Pilot, welche Ergebnisse du übernommen und welche du korrigiert hast. Nur so weißt du, ob es sich für dich lohnt.

Zum Ausprobieren: [Mochi Squad für den Mac herunterladen](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) und mit [deinem ersten Agenten](/docs/de/first-agent/) anfangen.

## Häufige Fragen

### Ersetzt ein KI-Agent Mitarbeitende?

Nein. Ein Agent übernimmt einzelne Arbeitsschritte wie Entwürfe, Zusammenfassungen oder Recherchen. Er macht Fehler und trägt keine Verantwortung; ein Mensch prüft und entscheidet.

### Was kostet das?

Mochi Squad ist kostenlos, auch für Firmen. Kosten entstehen nur durch dein Claude- oder ChatGPT-Abo mit Claude Code oder Codex. Die Preise stehen bei Anthropic und OpenAI; je nach Abo kann Nutzungsguthaben dazukommen.

### Welche Aufgaben gebe ich besser nicht an einen Agenten?

Alles, was eine Verpflichtung auslöst oder sich nicht rückgängig machen lässt: Zahlungen, Kundenzusagen, Verträge, Löschen und Veröffentlichen.

### Dürfen Agenten E-Mails senden?

Mochi Squad hat keine eigene E-Mail-Funktion. Agenten schreiben Entwürfe als Dateien, und du verschickst sie. Wer einen Mail-Dienst als Connector in Claude Code einbindet, gibt Claude-Agenten Werkzeuge außerhalb der Sandbox, die vor jedem Einsatz nachfragen. Wir raten, beim Versand von Hand zu bleiben.

### Läuft das auch nachts?

Ja. Routinen zur Uhrzeit, alle paar Stunden oder bei Ordneränderungen laufen über den Zeitplaner von macOS, auch bei geschlossener App. Der Mac muss aber wach sein; ein zugeklapptes MacBook im Akkubetrieb schläft.

### Was ist mit Datenschutz?

Mochi Squad betreibt keinen eigenen Server. Was deine Agenten lesen, geht über die offiziellen Programme an Anthropic oder OpenAI, bei Messengern zusätzlich an Telegram oder Meta. Was das für die DSGVO heißt, steht in [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/); eine Rechtsberatung ersetzt das nicht.

## Quellen

Alle abgerufen am 29.11.2026.

- Mochi Squad, Startseite: https://mochi-squad.com/de/
- Mochi Squad Doku (Zugriffsstufen, Routinen, Squad-Chat, Koordinator, Connectors, Messenger, Kosten, Arbeit und Lizenz, Daten): https://mochi-squad.com/docs/de/
- Anthropic, Claude-Preise: https://claude.com/pricing
- OpenAI, ChatGPT-Preise: https://chatgpt.com/pricing
- OpenAI, Codex mit dem ChatGPT-Abo: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI, Introducing the Codex app: https://openai.com/index/introducing-the-codex-app/
- Anthropic, Scheduled tasks in Claude Code Desktop: https://code.claude.com/docs/en/desktop-scheduled-tasks
