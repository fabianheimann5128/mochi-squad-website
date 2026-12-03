---
title: KI-Agenten für kleine Unternehmen: 10 Aufgaben für heute
description: Zehn Aufgaben, die KI-Agenten im kleinen Unternehmen heute übernehmen: mit Beispiel-Auftrag, nötigen Rechten und dem, was ein Mensch prüfen sollte.
slug: ki-agenten-kleine-unternehmen
lang: de
translation: ai-agents-small-business
date: 2026-11-29
updated: 2026-12-03
keywords: ki-agenten unternehmen, ki-agenten kmu, ki mitarbeiter, ki agenten marketing, ki im büro automatisieren, ki-assistent unternehmen
mascot: FF781C,cat,oval,blush
---

# KI-Agenten für kleine Unternehmen: 10 Aufgaben, die sie heute übernehmen

**Kurzantwort:** Ein KI-Agent ist eine KI, die nicht nur antwortet, sondern in deinen Dateien selbst arbeitet: Sie liest Unterlagen, schreibt Entwürfe, sortiert Ordner und recherchiert im Netz. Für kleine Unternehmen lohnt es sich, mit wenigen, klar umrissenen Aufgaben anzufangen, etwa Wochenberichten, Angebotsentwürfen oder Protokollen, und jedes Ergebnis von einem Menschen prüfen zu lassen, bevor es das Haus verlässt.

*Wir entwickeln Mochi Squad. Die Beispiele beziehen sich auf Mochi Squad 0.4.1, gelten im Kern aber für jeden Agenten auf Basis von Claude Code oder Codex.*

## Was unterscheidet Chatbot, KI-Agent und „KI-Mitarbeiter“?

Ein **Chatbot** antwortet auf das, was du ihm hineinkopierst, und du verarbeitest das Ergebnis selbst weiter. Ein **KI-Agent** arbeitet mit Werkzeugen: Programme wie Claude Code von Anthropic und Codex von OpenAI lesen und ändern Dateien in einem Ordner, führen kleine Skripte aus und lesen, wenn du es erlaubst, Webseiten. Du gibst einen Auftrag, der Agent erledigt die Schritte.

„**KI-Mitarbeiter**“ ist vor allem ein Werbebegriff. Ein Agent übernimmt einzelne Arbeitsschritte; Verantwortung und Entscheidungen bleiben bei dir.

Mochi Squad ist eine kostenlose Open-Source-App für den Mac, die diese offiziellen Programme mit deinem eigenen Claude- oder ChatGPT-Abo startet. Du sprichst dort mit einem Assistenten, deinem Mochi. Kleines erledigt er selbst, und für größere Aufgaben startet er von sich aus Helfer.

## Welche Rechte braucht ein Agent?

Bei jeder Aufgabe unten steht eine von drei Zugriffsstufen:

| Stufe | Was der Agent darf | Passt für |
|---|---|---|
| **Nur anschauen** | liest Dateien, ändert nichts | Prüfen, Zusammenfassen, Antworten im Chat |
| **Im Squad-Ordner arbeiten** | legt Dateien nur in seinem Ordner an und ändert sie dort; liest außerdem Downloads, Dokumente und Schreibtisch und nutzt das Internet | Entwürfe, Berichte, Ordner aufräumen |
| **Vollzugriff** | ohne geschützten Arbeitsbereich und ohne Rückfragen, auf dem ganzen Mac | nur in Ausnahmefällen |

Die ersten beiden Stufen laufen in einem **geschützten Arbeitsbereich**, der Sandbox von Claude Code oder Codex. Von dort aus lässt sich außerhalb des Ordners nichts schreiben, und Passwörter, der Schlüsselbund und die Daten anderer Programme lassen sich nicht lesen. In Mochi Squad stellst du die Stufe für deinen Mochi ein. Seine Helfer arbeiten im selben Ordner und bekommen Vollzugriff nur, wenn dein Mochi ihn hat; ein Helfer kann also auch dann im Ordner schreiben, wenn dein Mochi selbst auf „Nur anschauen“ steht. Ein neuer Mochi startet mit **Im Squad-Ordner arbeiten**, Vollzugriff schaltest du nur bewusst ein. Mehr dazu unter [Zugriffsstufen und geschützter Arbeitsbereich](/docs/de/access-levels/).

## 10 Aufgaben mit fertigem Startauftrag

Die Aufträge sind Beispiele; pass Ordner und Formate an. In Mochi Squad gibst du jeden davon deinem Mochi. Kleine Aufgaben erledigt er selbst, und für eine größere startet er Helfer und sagt dir das Ergebnis.

### Marketing

#### 1. Wochenbericht aus Exporten

- **Beispiel-Auftrag:** „Lies alle CSV-Dateien in `exporte/kw48`. Schreib einen Wochenbericht nach `berichte/kw48.md`: drei Kennzahlen im Vergleich zur Vorwoche, Auffälligkeiten, offene Fragen. Erfinde keine Werte.“
- **Rechte:** Im Squad-Ordner arbeiten.
- **Mensch prüft:** zwei, drei Zahlen stichprobenartig gegen die Quelle. Als Routine „Zur Uhrzeit“ läuft der Bericht jeden Freitag von selbst.

#### 2. Entwürfe für Blog, Newsletter und Social Media

- **Beispiel-Auftrag:** „Mach aus `notizen/messe.md` einen Newsletter-Entwurf mit etwa 300 Wörtern und drei kurze LinkedIn-Varianten. Halte dich an `stil/tonalitaet.md`. Markiere jede Aussage, die nicht in den Notizen steht.“
- **Rechte:** Im Squad-Ordner arbeiten.
- **Mensch prüft:** Ton, Fakten und alles Markierte. Die Stilvorgabe lässt sich als [Skill](/docs/de/skills/) hinterlegen, eine Anleitungsdatei, die dein Mochi und seine Helfer von selbst nutzen, wenn eine Aufgabe dazu passt.

#### 3. Wettbewerbs-Check

- **Beispiel-Auftrag:** „Sieh dir die Preis- und Neuigkeitenseiten der drei Anbieter in `wettbewerb/liste.md` an. Notiere in `wettbewerb/stand.md`, was sich seit dem letzten Stand geändert hat, mit Link und Datum.“
- **Rechte:** Im Squad-Ordner arbeiten. Im Chat gehört das Internet dazu: Dein Mochi und seine Helfer suchen und öffnen Seiten ohne Rückfrage. Eine Routine braucht die Option „Darf im Internet suchen und Seiten lesen“.
- **Mensch prüft:** die Links. Mit „Nur melden, wenn es etwas Neues gibt“ bleibt eine Montagsroutine still, wenn sich nichts getan hat.

### Vertrieb

#### 4. Angebotsentwurf

- **Beispiel-Auftrag:** „Erstelle aus `anfragen/mueller.txt`, der Vorlage `vorlagen/angebot.md` und `preise.csv` einen Angebotsentwurf. Nutze nur Positionen aus der Preisliste und liste am Ende alles auf, was in der Anfrage unklar ist.“
- **Rechte:** Im Squad-Ordner arbeiten.
- **Mensch prüft:** jede Position, jeden Preis, Fristen und Zusagen. Ein Angebot geht nie ungeprüft raus.

#### 5. Lead-Recherche

- **Beispiel-Auftrag:** „Recherchiere zu den Firmen in `leads/liste.csv` öffentlich auffindbare Angaben: Branche, ungefähre Größe, Website, ein aktuelles Thema. Schreib eine Tabelle nach `leads/recherche.md`, mit Quelle je Zeile. Was du nicht findest, bleibt leer.“
- **Rechte:** Im Squad-Ordner arbeiten, das Internet gehört dazu.
- **Mensch prüft:** Quellen und Aktualität. Bleib bei Firmenangaben statt Profilen von Privatpersonen; mehr in [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/).

### Büro

#### 6. Ordner sortieren und benennen

- **Beispiel-Auftrag:** „Sortiere die Dateien in `eingang/` nach Kunde und Jahr in Unterordner und benenne sie nach dem Muster `JJJJ-MM-TT_Kunde_Inhalt`. Lösche nichts. Schreib alle Umbenennungen nach `eingang/protokoll.md`.“
- **Rechte:** Im Squad-Ordner arbeiten; der Eingang muss in dem Ordner liegen, in dem dein Mochi arbeitet.
- **Mensch prüft:** das Protokoll. Leg vorher eine Sicherung an. Eine Routine „Wenn sich ein Ordner ändert“ sortiert danach Neues von selbst ein.

#### 7. Protokoll aus Notizen

- **Beispiel-Auftrag:** „Mach aus `notizen/besprechung-28-11.md` ein Protokoll: Teilnehmende, Beschlüsse, Aufgaben mit Verantwortlichen und Termin. Was nicht eindeutig ist, kommt unter ‚Offen‘.“
- **Rechte:** Im Squad-Ordner arbeiten.
- **Mensch prüft:** Beschlüsse und Zuständigkeiten, bevor das Protokoll verteilt wird.

#### 8. Rechnungsliste aufbereiten

- **Beispiel-Auftrag:** „Lies `buchhaltung/offene-posten.csv`. Sortiere nach Fälligkeit, markiere alles, was mehr als 14 Tage überfällig ist, und schreib je Kunde einen freundlichen Erinnerungsentwurf nach `entwuerfe/erinnerungen.md`.“
- **Rechte:** Im Squad-Ordner arbeiten; für eine reine Auswertung im Chat reicht **Nur anschauen**.
- **Mensch prüft:** ob die Zahlung nicht schon eingegangen ist. Die Erinnerung verschickst du selbst, Zahlungen und Buchungen löst kein Agent aus.

### Entwicklung und Daten

#### 9. Kleine Website-Korrekturen

- **Beispiel-Auftrag:** „In `website/` sind auf der Kontaktseite die Öffnungszeiten veraltet. Trag die Zeiten aus `infos/oeffnungszeiten.md` ein, prüf alle Seiten auf kaputte interne Links und zeig mir jede geänderte Datei.“
- **Rechte:** Im Squad-Ordner arbeiten. Im geschützten Arbeitsbereich lässt sich kein lokaler Testserver starten; den startest du selbst.
- **Mensch prüft:** die Änderungen in der Vorschau. Veröffentlichen bleibt bei dir.

#### 10. Datenexport bereinigen

- **Beispiel-Auftrag:** „Bereinige `export/kunden.csv`: doppelte Zeilen entfernen, Datum als TT.MM.JJJJ, Postleitzahlen als Text. Schreib das Ergebnis in eine neue Datei, lass das Original unverändert und notiere, wie viele Zeilen du geändert hast.“
- **Rechte:** Im Squad-Ordner arbeiten.
- **Mensch prüft:** Zeilenzahl vorher und nachher, ein paar Stichproben.

## Warum ein Assistent mit Helfern statt eines Agenten-Teams?

Ein Team aus Agenten mit je einer Rolle klingt ordentlich, aber jemand muss es führen: festlegen, welche Agenten es gibt, jede Aufgabe an den richtigen geben und im Blick behalten, wer gerade auf eine Antwort wartet. Im kleinen Unternehmen bist das du. Die Abwägung gehen wir in [Ein KI-Assistent oder viele Agenten](/de/blog/ein-ki-assistent-oder-viele-agenten/) durch.

Seit Version 0.4.0 geht Mochi Squad deshalb von einem Assistenten aus, [deinem Mochi](/docs/de/meet-the-coordinator/). Du sagst ihm, was du brauchst. Kleines erledigt er selbst. Eine größere Aufgabe teilt er in Teile und startet für jeden einen [Helfer](/docs/de/helpers/) mit einem passenden Modell, und Teile, die nicht voneinander abhängen, laufen nebeneinander. Dein Mochi prüft jeden Bericht und sagt dir das Ergebnis. Helfer legst du nicht an, wählst sie nicht aus und schreibst sie nicht an; solange sie arbeiten, steht jeder als Zeile unter dem Chat.

Zwei Werkzeuge decken ab, was Helfer nicht leisten. Eine Aufgabe, die nach Zeitplan wiederkehrt, wird zur [Routine](/docs/de/routines/), etwa der Freitagsbericht oder das Einsortieren neuer Dateien im Eingang; eine Routine arbeitet für sich, ohne Helfer. Ein [fester Agent](/docs/de/agents/) ist das richtige Werkzeug für eine feste Rolle, die bleiben soll, etwa Rita, eine Reviewerin, die nur anschauen darf und Entwürfe auf Fehler prüft. Dein Mochi gibt einem festen Agenten die Arbeit, die zu seiner Rolle passt, und im [Squad-Chat](/docs/de/team-chat/) sprichst du ihn mit `@Rita` direkt an.

Unterwegs schreibst du deinem Mochi per Telegram oder WhatsApp (inoffiziell); dafür muss Mochi Squad geöffnet und der Mac wach sein.

## Was kosten KI-Agenten im kleinen Unternehmen?

Mochi Squad selbst kostet nichts, auch in Firmen, ohne Gebühr pro Arbeitsplatz und unter der Lizenz Apache-2.0 ([Mochi Squad bei der Arbeit](/docs/de/work-and-license/)). Du brauchst aber ein Abo bei Anthropic oder OpenAI, das Claude Code oder Codex enthält. API-Schlüssel sind nicht nötig.

Die aktuellen Preise stehen bei den Anbietern: [Claude-Preise](https://claude.com/pricing) und [ChatGPT-Preise](https://chatgpt.com/pricing). Am 29.11.2026 nannte Anthropic für Claude Pro 20 US-Dollar im Monat bei monatlicher Zahlung. Preise ändern sich und unterscheiden sich nach Region.

Realistisch rechnen heißt:

1. **Mit einem Abo anfangen.** Für einen Pilot reicht meist ein Einstiegsabo.
2. **Limits beachten.** Jedes Abo hat ein Fünf-Stunden- und ein Wochenlimit. Mehrere Helfer gleichzeitig, Routinen und gründliches Nachdenken verbrauchen mehr; die Anzeige in der App warnt bei 80 und 95 Prozent.
3. **Leichte Modelle für leichte Aufgaben.** Für seine Helfer wählt dein Mochi bei einfacher Arbeit oder Masse von selbst ein schnelles Modell; bei einem festen Agenten, der nur sortiert, stellst du selbst ein leichteres ein.
4. **Zusatzkosten kennen.** Manche Abos können über den Monatspreis hinaus Nutzungsguthaben ziehen. Das stellst du beim Anbieter ein. Überblick: [Was es kostet](/docs/de/pricing/).

## Welche Regeln sollte ein kleines Unternehmen festlegen?

- **So wenig Rechte wie möglich.** Dein Mochi startet mit „Im Squad-Ordner arbeiten“, und für die Aufgaben oben reicht das. Lass Vollzugriff aus, wenn die Arbeit fremde Webseiten oder Dateien liest: Jeder Helfer, den dein Mochi startet, hätte ihn dann auch. Routinen laufen in Mochi Squad ohnehin nie mit Vollzugriff.
- **Entwürfe statt Versand.** Was an Kunden, Behörden oder die Öffentlichkeit geht, schickt ein Mensch.
- **Nie automatisch:** Zahlungen, Kundenzusagen, Verträge, Löschen, Veröffentlichen.
- **Sicherung vor dem ersten Aufräumen.**
- **Klären, was in den Ordner darf.** Was dein Mochi und seine Helfer lesen, geht an Anthropic oder OpenAI. Mit „Im Squad-Ordner arbeiten“ können sie auch Downloads, Dokumente und Schreibtisch lesen. Personaldaten und Vertrauliches bleiben draußen, bis das geklärt ist.

## Wann passt Mochi Squad nicht?

- **Du arbeitest unter Windows oder Linux.** Mochi Squad gibt es bisher nur für macOS 14 oder neuer. Die [Codex-App von OpenAI](https://openai.com/index/introducing-the-codex-app/) gibt es laut OpenAI auch für Windows.
- **Aufgaben sollen laufen, während der Rechner aus ist.** Anthropic bietet [Aufgaben in der Cloud](https://code.claude.com/docs/en/desktop-scheduled-tasks), die laut Doku auch dann laufen, aber ohne Zugriff auf lokale Dateien.
- **Du brauchst fertige Anbindungen an CRM, Buchhaltung oder Mailversand.** Mochi Squad bringt keine eigenen mit. Dienste lassen sich in Claude Code oder Codex als verbundene Dienste einbinden; das richtest und verantwortest du selbst.
- **Du willst nicht in Ordnern arbeiten.** Dann ist ein Chat im Browser einfacher. Alle Wege ohne Kommandozeile zeigt [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/).

## So startest du einen 30-Tage-Pilot

1. **Woche 1:** Deinem Mochi eine Leseaufgabe geben und einen Ordner mit Unterlagen zusammenfassen lassen. Nimm eine Kopie des Ordners, wenn sich an den Originalen nichts ändern darf.
2. **Woche 2:** Eine Aufgabe aus der Liste übernehmen, bei der eine Datei entsteht, und dafür eine [Routine](/docs/de/routines/) einrichten.
3. **Woche 3:** Eine größere Aufgabe ausprobieren und zusehen, wie dein Mochi sie auf Helfer verteilt. Wenn jeder Entwurf von einem zweiten Paar Augen geprüft werden soll, leg einen festen Reviewer mit „Nur anschauen“ an.
4. **Woche 4:** Bilanz ziehen. Notier dir über den ganzen Pilot, welche Ergebnisse du übernommen und welche du korrigiert hast. Nur so weißt du, ob es sich für dich lohnt.

Zum Ausprobieren: [Mochi Squad für den Mac herunterladen](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) und mit [deinem ersten Auftrag](/docs/de/first-agent/) anfangen.

## Häufige Fragen

### Ersetzt ein KI-Agent Mitarbeitende?

Nein. Ein Agent übernimmt einzelne Arbeitsschritte wie Entwürfe, Zusammenfassungen oder Recherchen. Er macht Fehler und trägt keine Verantwortung; ein Mensch prüft und entscheidet.

### Was kostet das?

Mochi Squad ist kostenlos, auch für Firmen. Kosten entstehen nur durch dein Claude- oder ChatGPT-Abo mit Claude Code oder Codex. Die Preise stehen bei Anthropic und OpenAI; je nach Abo kann Nutzungsguthaben dazukommen.

### Welche Aufgaben gebe ich besser nicht an einen Agenten?

Alles, was eine Verpflichtung auslöst oder sich nicht rückgängig machen lässt: Zahlungen, Kundenzusagen, Verträge, Löschen und Veröffentlichen.

### Dürfen Agenten E-Mails senden?

Mochi Squad hat keine eigene E-Mail-Funktion. Dein Mochi schreibt Entwürfe als Dateien, und du verschickst sie. Wer einen Mail-Dienst in Claude Code als verbundenen Dienst einbindet, gibt Helfern mit einem Claude-Modell Werkzeuge außerhalb des geschützten Arbeitsbereichs. Sie fragen vor jedem Einsatz nach, solange dein Mochi keinen Vollzugriff hat. Wir raten, beim Versand von Hand zu bleiben.

### Läuft das auch nachts?

Ja. Routinen zur Uhrzeit, alle paar Stunden oder bei Ordneränderungen laufen über den Zeitplaner von macOS, auch bei geschlossener App. Der Mac muss aber wach sein; ein zugeklapptes MacBook im Akkubetrieb schläft.

### Was ist mit Datenschutz?

Mochi Squad betreibt keinen eigenen Server. Was dein Mochi und seine Helfer lesen, geht über die offiziellen Programme an Anthropic oder OpenAI. Nutzt du einen Messenger, läuft außerdem das, was du dort schreibst und was dein Mochi antwortet, über Telegram oder WhatsApp (Meta). Was das für die DSGVO heißt, steht in [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/); eine Rechtsberatung ersetzt das nicht.

## Quellen

Alle abgerufen am 29.11.2026; die Mochi-Squad-Doku am 03.12.2026, für Version 0.4.1.

- Mochi Squad, Startseite: https://mochi-squad.com/de/
- Mochi Squad Doku (Dein Mochi, Helfer, feste Agenten, Zugriffsstufen, Routinen, Squad-Chat, verbundene Dienste, Messenger, Kosten, Arbeit und Lizenz, Daten): https://mochi-squad.com/docs/de/
- Anthropic, Claude-Preise: https://claude.com/pricing
- OpenAI, ChatGPT-Preise: https://chatgpt.com/pricing
- OpenAI, Codex mit dem ChatGPT-Abo: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI, Introducing the Codex app: https://openai.com/index/introducing-the-codex-app/
- Anthropic, Scheduled tasks in Claude Code Desktop: https://code.claude.com/docs/en/desktop-scheduled-tasks
