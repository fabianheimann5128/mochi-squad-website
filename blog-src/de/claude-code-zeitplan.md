---
title: "Claude Code und Codex nach Zeitplan: alle Wege im Vergleich"
description: "Claude Code und Codex nach Zeitplan starten: Cloud-Aufgaben, Desktop-App, /loop, cron, GitHub Actions und Mochi-Squad-Routinen im Vergleich, Stand Dezember 2026."
slug: claude-code-zeitplan
lang: de
translation: schedule-claude-code
date: 2026-12-03
updated: 2026-12-03
keywords: claude code zeitplan, claude code automatisch ausführen, claude code cron, claude code geplante aufgaben, claude code routinen, codex automationen, codex geplante aufgaben
mascot: FFAF38,beanie,focused,none
---

# Claude Code und Codex nach Zeitplan: alle Wege im Vergleich

**Kurzantwort:** Ja, beide können zu festen Zeiten von selbst starten. Claude Code bringt drei eigene Zeitplaner mit: geplante Aufgaben in der Cloud, die früher Routinen hießen und auf Anthropics Servern laufen, geplante Aufgaben in der Claude-Desktop-App, die auf deinem Rechner laufen, und `/loop` in einer offenen Sitzung. Außerhalb des Produkts erledigen cron mit `claude -p` und GitHub Actions dasselbe. OpenAI bietet geplante Aufgaben in der ChatGPT-Desktop-App und `codex exec` für Skripte. Mochi Squad, eine kostenlose Mac-App, übergibt seine Routinen an die Zeitplanung von macOS. Den Unterschied macht, wo die Arbeit läuft, während niemand am Rechner sitzt: In der Cloud darf der Rechner aus sein, dafür sieht der Agent ein Repository und nicht deine Dateien, und alles Lokale braucht einen Rechner, der an und wach ist.

*Offenlegung: Wir entwickeln Mochi Squad. Alle Angaben zu den Produkten von Anthropic und OpenAI haben wir am 3. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“.*

## Wo läuft die Arbeit, während du weg bist?

Der Zeitplan selbst ist der einfache Teil, denn „werktags um neun“ kann sich jedes Werkzeug auf dieser Seite merken. Schwieriger ist die Frage, was um neun passiert, wenn du schläfst oder im Urlaub bist. Darauf gibt es drei Antworten.

**In der Cloud des Anbieters.** Der Agent startet auf einer frischen Maschine bei Anthropic. Dein Laptop darf zugeklappt oder aus sein, aber der Agent sieht nur, was es dort gibt, in der Regel ein Repository von GitHub und deine verbundenen Dienste.

**Auf einem CI-Runner.** Auch GitHub Actions ist eine Cloud, nur gehört sie zu deinem Repository. Der Zeitplan steht in einer Workflow-Datei, und der Agent arbeitet mit einer ausgecheckten Kopie des Codes.

**Auf deinem eigenen Rechner.** Der Agent arbeitet in deinen echten Ordnern, mit deinen Dateien und Programmen. Dafür muss der Rechner zur geplanten Zeit an und wach sein, und mit einem schlafenden Laptop geht jedes Werkzeug anders um.

## Die Möglichkeiten im Überblick

| | Arbeit läuft | Rechner muss an sein | Sieht lokale Dateien | Kürzester Abstand | Was du brauchst |
|---|---|---|---|---|---|
| **Geplante Cloud-Aufgaben von Claude** | Anthropics Cloud | nein | nein, ein frischer Klon | 1 Stunde | Pro, Max, Ultra, Team oder Enterprise; GitHub |
| **Geplante Aufgaben in Claude Desktop** | dein Rechner | ja, App offen | ja | 1 Stunde im Formular; kürzer, wenn du Claude darum bittest | Claude-Desktop-App |
| **`/loop` in einer Sitzung** | dein Rechner | ja, Sitzung läuft | ja | 1 Minute | eine Claude-Code-Sitzung |
| **cron mit `claude -p`** | dein Rechner oder Server | ja | ja | bestimmt cron | Terminal; Anmeldung oder Token |
| **Claude Code GitHub Actions** | Runner von GitHub | nein | nein, das Repository | steht im Workflow | GitHub-Repository; API-Schlüssel oder Abo-Token |
| **Geplante Aufgaben von Codex** | dein Rechner, in der Desktop-App | ja, App offen | ja | Minuten innerhalb eines Chats; sonst nicht angegeben | ChatGPT-Desktop-App |
| **cron mit `codex exec`** | dein Rechner oder Server | ja | ja | bestimmt cron | Codex-CLI; normalerweise ein Git-Repository |
| **Routinen in Mochi Squad** | dein Mac | ja, wach; die App darf geschlossen sein | ja | 1 Stunde; 15 Minuten bei einem Beobachter | Mac mit macOS 14 oder neuer; Claude- oder ChatGPT-Abo |

Stand: 3. Dezember 2026. Die Produkte ändern sich schnell.

### Geplante Cloud-Aufgaben von Claude, früher Routinen

Anthropic beschreibt eine geplante Cloud-Aufgabe als gespeicherte Konfiguration von Claude Code: ein Prompt, ein oder mehrere Repositorys und eine Auswahl verbundener Dienste. Sie läuft auf Infrastruktur, die Anthropic betreibt, und deshalb auch bei zugeklapptem Laptop. Außer nach Zeitplan kann eine Aufgabe durch eine HTTP-Anfrage an ihre eigene Adresse oder durch ein Ereignis auf GitHub starten.

Anlegen kannst du sie unter claude.ai/code/routines, in der Desktop-App oder im Terminal mit `/schedule`. Bei jedem Lauf werden die Repositorys neu geklont, und Claude lädt seine Änderungen in einen Zweig hoch, dessen Name mit `claude/` beginnt, solange dein Prompt nichts anderes verlangt. Weil niemand da ist, der Schritte freigibt, startet ein Lauf im Modus „Auto“, in dem ein Prüfmodell die Aktionen erlaubt oder blockiert.

Die Grenzen nennt Anthropic offen. Die Funktion ist eine Research Preview, Zeitpläne mit mehr als einem Lauf pro Stunde werden abgelehnt, und ein Lauf zur vollen Stunde kann einige Minuten später beginnen. Die Läufe zählen auf dein Abo wie normale Sitzungen. Bei Team und Enterprise kann ein Owner die Funktion für alle abschalten.

**Gut für:** Code, der auf GitHub liegt, und alles, was laufen muss, während dein Rechner aus ist.

### Geplante Aufgaben in der Claude-Desktop-App

Auf der Seite **Scheduled** im Tab „Code“ der Desktop-App stehen auch lokale Aufgaben. Eine lokale Aufgabe läuft auf deinem Rechner und kommt direkt an deine Dateien und Werkzeuge, startet aber nur, solange die App offen und der Rechner wach ist. Das Formular bietet stündlich, täglich, werktags, wöchentlich und einen eigenen cron-Ausdruck an und lehnt alles ab, was öfter als einmal pro Stunde laufen soll.

Einen Lauf, den der Rechner verschläft, lässt die App aus. Wenn sie startet oder der Rechner aufwacht, schaut sie sieben Tage zurück und holt genau einen Lauf nach, nämlich den zuletzt verpassten, notfalls um elf Uhr abends statt um neun Uhr morgens. Die Einstellung **Keep computer awake** verhindert, dass der Rechner von selbst einschläft; ein zugeklappter Laptop schläft trotzdem.

Jede Aufgabe hat ihren eigenen Rechte-Modus, und ein Lauf mit einer offenen Rückfrage wartet, bis du seine Sitzung öffnest.

**Gut für:** wiederkehrende Arbeit an lokalen Dateien, wenn die Claude-Desktop-App ohnehin offen ist.

### `/loop`: Nachschauen in einer offenen Sitzung

`/loop 5m check the deploy` wiederholt einen Prompt alle fünf Minuten in der Sitzung, in der du gerade bist. Lässt du den Abstand weg, wählt Claude ihn selbst, zwischen einer Minute und einer Stunde.

Aufgaben starten nur, solange Claude Code läuft und gerade nichts tut, und sie enden, wenn du das Terminal schließt, außer du hast die Sitzung vorher in den Hintergrund geschickt. In aktuellen Versionen läuft eine wiederkehrende Aufgabe 30 Tage nach dem Anlegen aus. Anthropic selbst rät, `/loop` für kurzes Nachschauen zu nehmen und für alles Dauerhafte einen der beiden anderen Zeitplaner.

**Gut für:** ein Deployment oder einen Pull Request einen Nachmittag lang im Auge behalten.

### cron und `claude -p`

Wer nach „Claude Code cron“ sucht, landet bei dieser klassischen Antwort. `claude -p "dein Prompt"` läuft einmal ohne die interaktive Oberfläche, gibt die Antwort aus und endet bei Erfolg mit dem Code 0. Trägst du die Zeile in cron ein, hast du einen Zeitplan, der von keiner App abhängt.

```bash
# crontab-Eintrag: werktags um 07:30 Uhr
30 7 * * 1-5 cd /pfad/zum/ordner && /pfad/zu/claude -p "Fasse die offenen Punkte in notes/inbox.md zusammen" --allowedTools "Read" >> /pfad/zu/zusammenfassung.txt
```

In aktuellen Versionen startet ein Lauf mit `-p` im Modus „Manuell“, solange nichts einen anderen Modus setzt, und ein Schritt, der eine Freigabe bräuchte, wird abgelehnt. Was der Job braucht, erlaubst du also vorab mit `--allowedTools` oder `--permission-mode`. Laut Doku lädt eine Sitzung mit `-p` außerdem die Hooks und MCP-Server eines Projekts auch in einem Ordner, dem du nie vertraut hast, außer du gibst `--bare` an. Für die Anmeldung bietet Anthropic Skripten den Befehl `claude setup-token` an, der einen Token mit einem Jahr Gültigkeit erzeugt; eine normale Abo-Anmeldung kann ein Enddatum haben, das sich durch die Nutzung von Claude Code nicht verschiebt. Und das Ergebnis meldet dir niemand: Die Antwort landet in der Standardausgabe, der Rest ist Sache deines Skripts.

**Gut für:** alle, die ohnehin eine crontab pflegen und eine Zeile mehr darin haben wollen.

### Claude Code GitHub Actions

Die Action `anthropics/claude-code-action@v1` startet Claude Code in einem Workflow deines Repositorys. Gibst du dem Workflow einen `prompt` und einen Auslöser `schedule` mit cron-Ausdruck, läuft Claude zu dieser Zeit auf den Runnern von GitHub, und das Ergebnis steht normalerweise im Protokoll des Laufs. Anthropics Doku nennt zwei Regeln von GitHub: Geplante Workflows laufen nur vom Standard-Zweig aus, und in öffentlichen Repositorys schaltet GitHub den Zeitplan nach 60 Tagen ohne Aktivität ab.

Angemeldet wird mit einem API-Schlüssel oder mit einem Abo-Token aus `claude setup-token`. Jeder Lauf kostet Minuten bei GitHub Actions, dazu API-Tokens oder einen Teil deines Abos.

**Gut für:** Teams, deren Arbeit auf GitHub liegt und die den Zeitplan im Repository haben wollen, geprüft wie jede andere Änderung.

### Codex: geplante Aufgaben und `codex exec`

OpenAIs Seite dazu heißt „Scheduled tasks“. Angelegt und verwaltet werden die Aufgaben in ChatGPT im Web und in der ChatGPT-Desktop-App; die Codex-CLI und die IDE-Erweiterung haben diese Ansicht nicht. In der Desktop-App kann eine Aufgabe in einem lokalen Projekt arbeiten, entweder direkt im Ordner oder, in einem Git-Repository, in einem eigenen Worktree. OpenAIs Hinweis dazu ist kurz: Rechner anlassen und App offen halten, wenn eine geplante Aufgabe lokale Dateien braucht. Aufgaben im Web können Hochgeladenes und verbundene Werkzeuge nutzen, aber nicht in einem Ordner auf deinem Rechner arbeiten.

Eine Aufgabe steht entweder für sich und beginnt bei jedem Lauf einen neuen Chat, oder sie wird in einem Chat geplant und kehrt mit dessen Kontext dorthin zurück. Die Ergebnisse sammeln sich in der Ansicht **Scheduled**, die OpenAI deinen Posteingang nennt. Aufgaben laufen unbeaufsichtigt mit deinen normalen Sandbox-Einstellungen und, wo es die Richtlinie der Organisation erlaubt, ohne Rückfragen. Die Seite warnt, dass Vollzugriff Aufgaben im Hintergrund riskanter macht.

Für Skripte gibt es `codex exec`, das OpenAI für Pipelines und geplante Jobs nennt. Es läuft in einer Sandbox, die nur lesen darf, solange du nicht `--sandbox workspace-write` angibst, nutzt die gespeicherte Anmeldung der CLI und besteht auf einem Git-Repository, wenn du nichts anderes verlangst. Für GitHub gibt es `openai/codex-action@v1`, die mit einem API-Schlüssel von OpenAI als Secret arbeitet. Der normale ChatGPT-Chat hat eigene geplante Aufgaben, für Erinnerungen und tägliche Updates.

**Gut für:** alle, die in der ChatGPT-Desktop-App arbeiten und den Zeitplan neben ihren Chats haben wollen.

### Mochi Squad: Routinen über die Zeitplanung von macOS

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Du sprichst mit einem Assistenten, deinem Mochi, der Claude Code oder Codex mit deinem eigenen Claude- oder ChatGPT-Abo startet, ohne API-Schlüssel. Eine [Routine](/docs/de/routines/) ist eine Aufgabe, die dein Mochi oder ein [fester Agent](/docs/de/agents/), den du angelegt hast, selbstständig erledigt. Du schreibst den Auftrag in normalen Worten und wählst den Auslöser:

- **Zur Uhrzeit**, mit Stunde, Minute und Tagen, oder **Alle paar Stunden**, von jeder Stunde bis alle zwölf.
- **Wenn sich ein Ordner ändert**, etwa ein Eingangsordner für neue Dateien.
- **Wenn ich ein Stichwort schicke**, zum Beispiel `#report` per [Telegram oder WhatsApp](/docs/de/messengers/).
- **Über einen Start-Link**, den du aus Kurzbefehlen, Raycast oder einem Skript öffnest (siehe [Start-Links](/docs/de/start-links/)).

Die Auslöser nach Zeit und Ordner übergibt Mochi Squad an die Zeitplanung von macOS, sie laufen also auch bei geschlossener App; ein Stichwort braucht die offene App, ein Start-Link öffnet sie. Das Ergebnis kommt als Mitteilung auf dem Mac, erscheint im Chat des Agenten und geht, wenn Telegram oder WhatsApp verbunden ist, aufs Handy; Ergebnisse von Läufen, die bei geschlossener App fertig wurden, bekommst du beim nächsten Start. Mit **Nur melden, wenn es etwas Neues gibt** bleibt ein Lauf still, der nichts gefunden hat. Wenn du lieber eine Bedingung als einen Zeitplan beschreibst, bittest du deinen Mochi um einen [Beobachter](/docs/de/watchers/): Aus „Sag mir, wenn der Preis unter 200 € fällt“ wird eine Karte mit einem Vorschlag, und bevor du auf **Starten** drückst, läuft nichts.

Ein schlafender Mac führt nichts aus, auch mit Mochi Squad nicht. Dafür gibt es die Einstellung **Diesen Mac für Routinen aufwecken**: Der Mac wacht eine Minute vor jeder Routine mit fester Uhrzeit auf und schläft danach wieder ein. Ohne diese Einstellung läuft die Routine, sobald der Mac wach ist. Ein zugeklapptes MacBook im Akkubetrieb schläft trotzdem und wird auch nicht geweckt. Die Einzelheiten stehen unter [Den Mac wach halten](/docs/de/keep-awake/).

**Ehrlich dazu:** Eine Routine darf weniger als ein Chat. Sie läuft immer in der Sandbox, nie mit Vollzugriff, sie bedient nie den Computer, und ins Internet darf sie nur, wenn du **Darf im Internet suchen und Seiten lesen** ankreuzt (siehe [Zugriffsstufen](/docs/de/access-levels/)). Sie lädt keine Hooks und Tool-Server, die ein Projekt mitbringt, und keine [verbundenen Dienste](/docs/de/connectors/), kommt also auf diesem Weg nicht an deinen Kalender oder deine E-Mails. Nach drei Stunden wird ein Lauf abgebrochen, und eine Cloud steht nicht dahinter: Ist der Mac aus, wartet die Routine.

## Welcher Weg passt zu wem?

- **Dein Rechner ist aus oder schläft:** geplante Cloud-Aufgaben von Claude oder GitHub Actions.
- **Die Arbeit braucht Dateien auf deinem Rechner, und du willst kein Terminal:** geplante Aufgaben in der Claude-Desktop-App oder in der ChatGPT-Desktop-App, oder Routinen in Mochi Squad.
- **Du willst etwas für die nächsten Stunden im Auge behalten:** `/loop`.
- **Der Zeitplan soll geprüft werden wie Code:** GitHub Actions.
- **Du hast ohnehin cron-Jobs laufen:** `claude -p` oder `codex exec`.
- **Du willst das Ergebnis als Nachricht aufs Handy, einen Start per Stichwort oder einen Ort für Agenten mit Claude und mit ChatGPT:** Mochi Squad.

**Wann Mochi Squad nicht passt:** Muss die Aufgabe laufen, während dein Mac ausgeschaltet ist, dann ist die Cloud des Anbieters die bessere Wahl. Dasselbe gilt, wenn du Windows oder Linux nutzt, denn Mochi Squad ist eine Mac-App, wenn der Job auf Ereignisse bei GitHub reagieren soll oder wenn er einen verbundenen Dienst wie deinen Kalender braucht. Und wer nur Claude Code nutzt und die Claude-Desktop-App ohnehin den ganzen Tag offen hat, braucht für einen täglichen Job keine zweite App, denn die eingebauten geplanten Aufgaben reichen dafür.

## Was ein Zeitplan für dein Abo bedeutet

Ein geplanter Lauf verbraucht von deinem Abo wie jede andere Sitzung, und ein Job, der rund um die Uhr alle fünfzehn Minuten startet, summiert sich. Anthropic schreibt, dass die beworbenen Limits von Pro, Max und Ultra von normaler, persönlicher Nutzung ausgehen; halte Zeitpläne also im Rahmen. Was in welchem Abo steckt, steht unter [Was es kostet](/docs/de/pricing/).

## Schritt für Schritt: eine tägliche Routine in Mochi Squad

1. **Mochi Squad installieren**, wie unter [Herunterladen und installieren](/docs/de/install/) beschrieben. Die aktuelle Version gibt es immer als signierten [Download für den Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).
2. **Rechte Spalte öffnen** im Chat deines Mochi und den Tab **Aktivität** wählen.
3. **Auf Neue Routine klicken** und unter **Auftrag** schreiben, was jedes Mal passieren soll.
4. **Zur Uhrzeit wählen** unter **Wann** und Stunde, Minute und Tage einstellen.
5. **Auf Routine anlegen klicken.** Sie ist sofort aktiv, und **Testlauf** startet sie gleich einmal.
6. **An den Ruhezustand denken.** Schalte in den Einstellungen unter **Dieser Mac** die Option **Diesen Mac für Routinen aufwecken** ein, wenn der Mac um diese Zeit schlafen könnte.

## Häufige Fragen

### Kann Claude Code nach Zeitplan laufen, während mein Rechner aus ist?

Ja, auf zwei Wegen: als geplante Cloud-Aufgabe auf Anthropics Servern oder in GitHub Actions mit dem Auslöser `schedule`. Beide arbeiten mit einem Repository und nicht mit den Dateien auf deinem Rechner.

### Gibt es in Claude Code einen cron-Befehl?

In einer Sitzung planen `/loop` und die Werkzeuge `CronCreate`, `CronList` und `CronDelete` Prompts, solange die Sitzung lebt. `/schedule` legt eine Cloud-Aufgabe an. Für echtes cron schreibst du `claude -p` in eine Zeile deiner crontab.

### Was ist aus den Routinen von Claude Code geworden?

Sie heißen jetzt geplante Aufgaben („scheduled tasks“). Der alte Name steckt noch in der Adresse claude.ai/code/routines und im Befehl `/routines`, der dasselbe tut wie `/schedule`.

### Was sind Codex-Automationen?

Die Funktion, die OpenAIs Doku inzwischen geplante Aufgaben („scheduled tasks“) nennt: wiederkehrende Aufgaben in der ChatGPT-Desktop-App und im Web. Die Doku-Seite trägt „automations“ noch in der Adresse, und das Hilfe-Center verwendet das Wort weiterhin.

### Was passiert, wenn mein Rechner zur geplanten Zeit schläft?

Eine lokale Aufgabe in der Claude-Desktop-App fällt aus und wird nach dem Aufwachen einmal nachgeholt. Eine Routine in Mochi Squad läuft, sobald der Mac wach ist, oder der Mac wird eine Minute vorher geweckt, wenn du das erlaubt hast.

### Brauche ich einen API-Schlüssel?

Für die eingebauten Zeitplaner nicht, sie laufen mit deinem Abo. `claude -p` mit `--bare` nutzt die Abo-Anmeldung nicht und braucht einen API-Schlüssel, die GitHub Action von Claude nimmt einen API-Schlüssel oder einen Abo-Token, und die GitHub Action von OpenAI wird mit einem API-Schlüssel eingerichtet. Mochi Squad verwendet keine API-Schlüssel.

### Geht das auch ohne Terminal?

Ja, mit den Desktop-Apps von Anthropic und OpenAI und mit Mochi Squad. Mehr dazu in [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/). Wie du einen laufenden Agenten von unterwegs erreichst, steht in [Claude Code vom Handy steuern](/de/blog/claude-code-vom-handy/).

## Quellen

Alle abgerufen am 3. Dezember 2026.

- Anthropic, `/loop` und Vergleich der Zeitplaner: https://code.claude.com/docs/en/scheduled-tasks
- Anthropic, geplante Cloud-Aufgaben (früher Routinen): https://code.claude.com/docs/en/routines
- Anthropic, geplante Aufgaben in Claude Code Desktop: https://code.claude.com/docs/en/desktop-scheduled-tasks
- Anthropic, `claude -p` für Skripte: https://code.claude.com/docs/en/headless
- Anthropic, Authentifizierung: https://code.claude.com/docs/en/authentication
- Anthropic, Claude Code GitHub Actions: https://code.claude.com/docs/en/github-actions
- Anthropic, Rechtliches und Compliance: https://code.claude.com/docs/en/legal-and-compliance
- OpenAI, geplante Aufgaben: https://learn.chatgpt.com/docs/automations
- OpenAI, Non-interactive mode: https://learn.chatgpt.com/docs/non-interactive-mode
- OpenAI, Codex GitHub Action: https://learn.chatgpt.com/docs/github-action
- OpenAI Hilfe, Scheduled tasks in ChatGPT: https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt
- Mochi Squad Doku, Routinen: https://mochi-squad.com/docs/de/routines/
