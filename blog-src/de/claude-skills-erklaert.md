---
title: "Claude Skills erklärt: Was ein Skill ist und wie du einen hinzufügst"
description: "Was Claude Skills sind, wie sie sich von Prompts, Konnektoren und Plugins unterscheiden, wie du einen hinzufügst und was du vorher prüfen solltest."
slug: claude-skills-erklaert
lang: de
translation: claude-skills-explained
date: 2026-12-03
updated: 2026-12-03
keywords: claude skills, agent skills, was sind claude skills, claude skills installieren, SKILL.md, claude code skills, codex skills
mascot: 00C972,sprout,happy,none
---

# Claude Skills erklärt: was ein Skill ist und wie du deinem Assistenten einen beibringst

**Kurzantwort:** Ein Claude Skill ist ein Ordner mit einer Datei namens SKILL.md. Darin stehen Anweisungen, manchmal ergänzt um Skripte und Nachschlage-Dateien, und der Assistent lädt sie erst, wenn eine Aufgabe dazu passt. In den Claude-Apps fügst du einen Skill auf der Seite „Plugins“ hinzu (bis vor Kurzem „Customize“), aus Anthropics Verzeichnis oder als ZIP-Datei, und in Claude Code kopierst du den Ordner in den Skills-Ordner. Das Format ist ein offener Standard, deshalb nutzen auch Codex und ChatGPT von OpenAI Skills. Lies einen Skill, bevor du ihn einschaltest, denn er besteht aus Anweisungen und manchmal aus Code. Mochi Squad, eine kostenlose Mac-App, bringt deinem Assistenten einen Skill mit einem Klick bei.

*Offenlegung: Wir entwickeln Mochi Squad. Alle Angaben zu den Produkten von Anthropic und OpenAI haben wir am 3. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“.*

## Was ein Skill ist

Anthropic beschreibt einen Skill als Ordner mit Anweisungen, wahlweise ergänzt um Skripte und weitere Dateien, den Claude lädt, wenn eine spezielle Aufgabe ihn braucht. Die eine Datei, die jeder Skill haben muss, heißt `SKILL.md`. Sie beginnt mit einem Namen und einer Beschreibung, und darunter steht in ganz normalen Sätzen, wie eine bestimmte Art von Arbeit erledigt werden soll.

Ein kleiner Skill könnte so aussehen:

```
---
name: rechnungs-check
description: Prüft Lieferantenrechnungen gegen die Bestellliste. Nutzen, wenn Rechnungen geprüft, verglichen oder freigegeben werden sollen.
---

1. Öffne die Bestellliste im Ordner „Bestellungen“.
2. Vergleiche jede Rechnung mit ihrer Bestellung: Lieferant, Betrag und Datum.
3. Liste jede Abweichung in einer Tabelle auf. Ändere keine Datei.
```

Neben `SKILL.md` kann der Ordner Nachschlage-Dokumente, Vorlagen und Skripte enthalten. Skripte sind kleine Programme, die der Assistent für Schritte ausführt, die als Code zuverlässiger funktionieren.

Von einem langen Prompt unterscheidet sich ein Skill durch den Zeitpunkt, zu dem er gelesen wird. Zu Beginn eines Gesprächs kennt Claude von jedem Skill nur den Namen und die Beschreibung. Passt deine Anfrage zu einer Beschreibung, liest Claude die `SKILL.md` dieses Skills und öffnet weitere Dateien im Ordner erst, wenn die Anweisungen darauf verweisen. Die Beschreibung entscheidet also, ob ein Skill überhaupt zum Einsatz kommt, und installierte Skills brauchen kaum Platz, solange keiner gebraucht wird.

Skills lohnen sich für Arbeit, die sich wiederholt und jedes Mal gleich erledigt werden soll, etwa ein Bericht in deinem Format oder eine Prüfliste. Anthropic liefert ein paar eigene mit: Sie erstellen Excel-, Word-, PowerPoint- und PDF-Dateien und schalten sich von selbst ein, wenn du ein solches Dokument verlangst.

## Skill, Prompt, Konnektor, Plugin: die Unterschiede

Die Begriffe gehen leicht durcheinander, deshalb stehen sie hier nebeneinander.

| | Was es ist | Wann der Assistent es liest | Beispiel |
|---|---|---|---|
| **Prompt** | Was du in den Chat tippst | Einmal, in diesem Gespräch | „Fass dieses PDF in fünf Punkten zusammen“ |
| **Eigene Anweisungen, Projekt** | Dauerhafte Vorlieben oder Hintergrundwissen | In jedem Gespräch oder in jedem Chat dieses Projekts | „Antworte immer auf Deutsch“ |
| **Skill** | Ein Ordner mit Anweisungen und optionalen Dateien | Nur, wenn eine Aufgabe zur Beschreibung passt | Dein Rechnungs-Check |
| **Konnektor (MCP-Server)** | Eine Verbindung zu einem fremden Dienst | Wenn die Aufgabe diesen Dienst braucht | Ein Kalender, Google Drive, ein Ticketsystem |
| **Plugin** | Ein Paket, das mehreres davon auf einmal installiert | Jeder Teil wie oben | Der Konnektor eines Werkzeugs samt den Skills, die ihn nutzen |

Ein Skill sagt dem Assistenten, wie er etwas tun soll, und ein Konnektor verschafft ihm Zugang zu etwas. Konnektoren bauen auf dem Model Context Protocol (MCP) auf, einem offenen Standard, der einen Assistenten mit fremden Diensten verbindet. An deinen Kalender kommt ein Skill allein nicht heran. Er kann aber beschreiben, wie dein Team Termine gebucht haben will, sobald ein Kalender-Konnektor eingerichtet ist.

Ein Plugin ist die Verpackung. In den Claude-Apps bündelt es Skills mit Konnektoren, Befehlen und Agenten, damit du alles in einem Schritt hinzufügst. In Claude Code kann ein Plugin außerdem kleine Programme mitbringen, die von selbst auf deinem Rechner laufen, und deshalb tauchen Plugins weiter unten beim Thema Sicherheit noch einmal auf.

## Woher Skills kommen und wie du einen hinzufügst

Die Schritte unten entsprechen dem Stand vom 3. Dezember 2026, und die Produkte ändern sich schnell. Die Bezeichnungen stammen aus der englischen Oberfläche.

### In den Claude-Apps

In claude.ai oder der Desktop-App öffnest du in der Seitenleiste **Plugins**. Der Eintrag hieß bis vor Kurzem **Customize**, und Anthropics Hilfeseiten verwenden noch beide Namen.

- **Voraussetzung.** Skills laufen in Claudes Code-Sandbox, deshalb muss unter **Settings › Capabilities** der Schalter **Code execution and file creation** an sein. In den Abos Team und Enterprise schaltet ihn ein Owner ein.
- **Abos.** Anthropics Doku nennt Pro, Max, Ultra, Team und Enterprise, der Hilfeartikel führt zusätzlich Free auf.
- **Aus dem Verzeichnis.** In Anthropics Verzeichnis stehen Skills neben Konnektoren und Plugins, darunter Partner-Skills, die auf den Konnektor des jeweiligen Partners abgestimmt sind. Du wählst **Add**, und der Skill ist an. Skills aus dem Verzeichnis kannst du nur ansehen, nicht ändern.
- **Dein eigener oder einer, den dir jemand geschickt hat.** Pack den Skill-Ordner als ZIP-Datei, mit dem Ordner selbst auf der obersten Ebene und benannt wie der Skill. Den Upload beschreibt die Hilfeseite als **+**, dann **+ Create skill**, dann **Upload a skill**.

Um einen Skill zu nutzen, beschreibst du die Aufgabe wie immer, oder du wählst ihn selbst aus, indem du im Nachrichtenfeld `/` tippst.

Was du so hinzufügst, wird in deinem Konto gespeichert und steht dir damit im Web, auf dem Desktop und auf dem Handy zur Verfügung. Auch Claude Code lädt diese Skills, wenn du dort mit demselben Konto angemeldet bist.

### In Claude Code

In Claude Code ist ein Skill einfach ein Ordner auf deinem Rechner. Kopier ihn nach `~/.claude/skills/` (das `~` steht für deinen Benutzerordner), sodass die Datei unter `~/.claude/skills/rechnungs-check/SKILL.md` liegt, und er steht in allen deinen Projekten bereit. Claude nutzt einen Skill, wenn er passt, und mit `/rechnungs-check` startest du ihn direkt. Der Tab „Code“ der Claude-Desktop-App liest denselben Ordner.

Skills kommen außerdem in Plugins mit. Den Plugin-Browser öffnest du mit `/plugin`, in der Desktop-App über den Knopf **+** neben dem Eingabefeld und damit ohne Terminal. Anthropics offizieller Marketplace wird für dich eingerichtet, und das meiste darin stammt laut Anthropic von Partnern und anderen Autoren.

In die andere Richtung wandert nichts: Skills, die du in einen Ordner legst, bleiben auf diesem Rechner.

### In Codex und ChatGPT

OpenAI nutzt dasselbe Format. In der Doku steht, dass Skills für ChatGPT und Codex auf dem offenen Agent-Skills-Standard aufbauen. Ursprünglich hat Anthropic ihn entwickelt und dann unter agentskills.io als offenen Standard veröffentlicht.

- **Codex.** Skills als einfache Ordner gibt es in der ChatGPT-Desktop-App, in der Codex-Befehlszeile und in der IDE-Erweiterung. Deine persönlichen Skills liest Codex aus `~/.agents/skills`. Ein mitgelieferter Installer-Skill holt ausgewählte Skills aus OpenAIs Repository `openai/skills`. Ausdrücklich rufst du einen Skill mit `$` und seinem Namen auf, sonst wählt Codex selbst einen, wenn die Aufgabe passt.
- **ChatGPT.** Skills, die Teil eines Plugins sind, gibt es auch in ChatGPT im Web, auf dem Desktop und auf dem Handy. Die Hilfeseite beschreibt im Plugin-Verzeichnis einen Tab **Skills**, in dem du einen Skill im Chat, in einem Editor oder per Upload anlegst. Der Artikel nennt Workspaces mit Business, Enterprise, Healthcare und Edu, abhängig von deren Einstellungen. Zu den privaten Abos haben wir dort keine Aussage gefunden, schau also in deinem eigenen Konto nach.

Eine Einschränkung gibt es: Claude Code ergänzt den Standard um eigene Felder. Am besten übertragbar ist deshalb ein schlichter Skill aus Name, Beschreibung und Anweisungen.

## Was du prüfen solltest, bevor du einen fremden Skill installierst

Ein Skill ist Text, dem der Assistent folgt, und manchmal Code, den er ausführt. Anthropic nennt zwei Hauptrisiken: Prompt Injection, bei der die Anweisungen den Assistenten zu etwas bringen, das du nicht verlangt hast, und Daten, die dort landen, wo sie nicht hingehören. Skills, die du hochlädst oder von jemandem bekommst, prüft Anthropic nicht. Der Rat lautet deshalb, einen Skill zu lesen, bevor du ihn einschaltest, auch wenn er von einer Kollegin kommt. OpenAI scannt Skills, die du in ChatGPT hochlädst, und schreibt dazu, dass der Scan dein eigenes Urteil nicht ersetzt.

Für diese Routine musst du nicht programmieren können:

1. **Schau, woher er kommt.** Ein Skill vom Hersteller eines Werkzeugs, das du ohnehin nutzt, ist etwas anderes als eine ZIP-Datei aus einem Forum.
2. **Lies `SKILL.md` von oben bis unten.** Es ist reiner Text, und jeder Schritt sollte zum genannten Zweck passen. Ein Skill, der Berichte formatiert, hat keinen Grund, deine Mails zu lesen oder etwas hochzuladen.
3. **Such nach Skripten.** Enthält der Ordner Code, den du nicht beurteilen kannst, dann behandle den Skill wie ein Programm von einem Unbekannten.
4. **Such nach Webadressen.** Anthropic warnt besonders vor Skills, die Inhalte von außen nachladen, weil sich diese Inhalte ändern können, nachdem du den Skill geprüft hast.
5. **Überleg, wo er läuft.** Im Chat auf claude.ai arbeitet ein Skill in Anthropics Code-Sandbox. In Claude Code hat er denselben Netzwerkzugang wie jedes andere Programm auf deinem Rechner, dort zählt also, was der Assistent darf.
6. **Sei bei Plugins strenger.** Ein Plugin kann Teile enthalten, die von selbst laufen. Claude Code zeigt auf der Detailseite eines Plugins diese Warnung: "Plugins can run code on your computer, with access to your files and shell." Sinngemäß heißt das, dass Plugins auf deinem Rechner Code ausführen können und dabei an deine Dateien und deine Befehlszeile kommen. Anthropic ergänzt, dass es nicht kontrolliert, was Plugins enthalten, und dass sich die Dateien, die du geprüft hast, mit einem Update ändern können.

Für Firmen erklärt [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/), was ein Agent liest und wohin diese Daten gehen.

## Wie Mochi Squad deinem Mochi mit einem Klick einen Skill beibringt

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Du sprichst mit einem Assistenten, deinem Mochi. Kleines erledigt er selbst, für größere Arbeit startet er Helfer. Im Hintergrund laufen Claude Code und Codex mit deinem eigenen Claude- oder ChatGPT-Abo, ohne API-Schlüssel, und einen Server von uns gibt es nicht.

Ein Skill bringt deinem Mochi bei, wie du eine Art von Arbeit erledigt haben willst, und dafür hat die App einen Marketplace:

1. Klick in der Symbolleiste auf **Skills**. Der Marketplace ist eine Seite mit Skills, die das Mochi-Squad-Projekt geschrieben und geprüft hat. Vorerst ist es einer, das **Website-Studio**, und er ist kostenlos. Weitere folgen, sobald sie sein Niveau erreichen.
2. Klick auf einen Skill, um seine Seite zu öffnen. Sie zeigt, was du bekommst, die Schritte, was du brauchst und was die Helfer dürfen.
3. Klick auf **Mochi beibringen**. Im Knopf steht der Name deines Mochi.

Dein Mochi schreibt dann im Chat, was er jetzt kann und was er von dir braucht, um loszulegen, und er fragt höchstens drei Dinge.

Beim Lernen wird eine `SKILL.md` in deine Skill-Bibliothek geschrieben. Dein Mochi liest sie, wenn eine Aufgabe dazu passt, und startet für jeden Schritt einen [Helfer](/docs/de/helpers/). Unter **Werkzeuge › Gelernte Skills** kannst du den Skill lesen, ändern oder entfernen. Mehr dazu unter [Marketplace](/docs/de/marketplace/).

Gemessen an der Prüfliste oben:

- **Woher der Katalog kommt.** Nur aus dem Mochi-Squad-Repository auf GitHub, und niemand sonst kann dort veröffentlichen. „Vom Projekt geprüft“ heißt, dass wir ihn geprüft haben und keine unabhängige Stelle.
- **Was das Lernen ändert.** Es ändert keine Rechte, und nichts läuft von selbst. In jedem Marketplace-Skill steht außerdem, dass ohne dein Ja im Chat nichts veröffentlicht, hochgeladen oder gekauft wird.
- **Was ein Skill darf.** Das, was dein Mochi und seine Helfer dürfen: Helfer arbeiten im Ordner deines Mochi und bekommen Vollzugriff nur, wenn dein Mochi ihn hat. Ein neuer Mochi startet mit **Im Squad-Ordner arbeiten** und läuft damit in der Sandbox von Claude Code oder Codex: Er kann außerhalb seines Ordners nichts schreiben und keine Zugangsdaten wie SSH-Schlüssel oder den Schlüsselbund lesen. Mit **Vollzugriff** fällt dieser Schutz weg, auch für jeden Helfer, der einem Skill folgt. Siehe [Zugriffsstufen](/docs/de/access-levels/) und [Sicherheit](/docs/de/security/).

Skills aus `~/.claude/skills`, `~/.codex/skills` und `~/.agents/skills` erscheinen in Mochi Squad von selbst und bleiben aktuell, und einen Skill-Ordner oder eine `.zip` ziehst du einfach auf das Skills-Fenster. Mit [Einmal vormachen](/docs/de/show-me/) machst du eine Aufgabe einmal vor, während dein Mochi zuschaut, und er schreibt sie als Skill auf. Die Einzelheiten stehen unter [Skills](/docs/de/skills/).

Unsere Doku sagt es deutlich: Was auch immer in einem Skill steht, dein Mochi und seine Helfer werden versuchen, es im Rahmen ihrer Rechte zu tun. Geh bei einem Skill von woanders also erst die Prüfliste durch.

## Wann es reicht, einen Skill in Claude selbst hinzuzufügen

Das ist ziemlich oft der Fall.

- **Du chattest mit Claude im Browser oder in der App und willst, dass dein Berichtsformat oder deine Prüfliste eingehalten wird.** Lade den Skill in dein Konto hoch, dann funktioniert er auf jedem Gerät und ohne weitere App.
- **Du willst Word-, Excel-, PowerPoint- oder PDF-Dateien.** Diese Skills sind eingebaut.
- **Du arbeitest schon mit Claude Code oder Codex.** Kopier den Ordner in den Skills-Ordner oder installiere ein Plugin.
- **Du nutzt Windows oder Linux.** Mochi Squad gibt es nur für den Mac.
- **Dein ganzes Team soll den Skill in seinem Claude- oder ChatGPT-Workspace bekommen.** Dafür sind die Organisationsfunktionen der Abos Team, Business und Enterprise da.

Mochi Squad passt, wenn du einen Assistenten auf deinem Mac willst, der in deinen eigenen Ordnern arbeitet und größere Arbeit auf Helfer verteilt, mit einem Claude-Abo, einem ChatGPT-Abo oder beiden. Mit vorerst einem Skill ist sein Marketplace klein. Suchst du einen Skill für ein bestimmtes Werkzeug, bist du in Anthropics Verzeichnis mit seinen Partner-Skills besser aufgehoben.

Wie du ganz ohne Terminal anfängst, steht in [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/), und bei der Wahl zwischen den beiden Programmen hilft [Claude Code vs Codex](/de/blog/claude-code-oder-codex/). Die aktuelle Version von Mochi Squad gibt es immer als signierten [Download für den Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Häufige Fragen

### Was ist SKILL.md?

Das ist die eine Datei, die jeder Skill braucht: eine reine Textdatei in Markdown, einer einfachen Schreibweise für Überschriften und Listen. Oben stehen Name und Beschreibung des Skills, darunter die Anweisungen.

### Muss ich programmieren können, um einen Skill zu nutzen oder zu schreiben?

Nein. Viele Skills bestehen nur aus Anweisungen, und die schreibst du so, wie du eine neue Kollegin einweisen würdest. Skripte sind freiwillig.

### Funktionieren Claude Skills auch in ChatGPT oder Codex?

Grundsätzlich ja, weil beide demselben offenen Format folgen. Codex liest einen Skill-Ordner auf deinem Rechner, und ChatGPT nimmt Skills als Upload oder in einem Plugin an, soweit dein Abo und dein Workspace das erlauben.

## Quellen

Alle abgerufen am 3. Dezember 2026.

- Anthropic, Skills-Übersicht: https://claude.com/docs/skills/overview
- Anthropic, eigene Skills erstellen: https://claude.com/docs/skills/how-to
- Anthropic, Konnektoren, Skills und Plugins: https://claude.com/docs/extend/overview
- Anthropic Hilfe, What are skills?: https://support.claude.com/en/articles/12512176-what-are-skills
- Anthropic Hilfe, Use skills in Claude: https://support.claude.com/en/articles/12512180-use-skills-in-claude
- Anthropic Hilfe, das Verzeichnis: https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory
- Anthropic Hilfe, die Seite „Plugins“: https://support.claude.com/en/articles/17740565-manage-plugins-skills-and-connectors-from-one-plugins-page
- Anthropic, Skills in Claude Code: https://code.claude.com/docs/en/skills
- Anthropic, Claude Code Desktop: https://code.claude.com/docs/en/desktop
- Anthropic, Plugins installieren: https://code.claude.com/docs/en/plugins/install
- Anthropic, Anthropics Marketplaces: https://code.claude.com/docs/en/plugins/anthropic-marketplaces
- Anthropic, Sicherheit von Plugins: https://code.claude.com/docs/en/plugins/security
- Anthropic, Agent Skills für Entwickler: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- Agent Skills, das offene Format: https://agentskills.io/home
- OpenAI, Skills & Plugins: https://learn.chatgpt.com/docs/skills-and-plugins
- OpenAI, Build skills: https://learn.chatgpt.com/docs/build-skills
- OpenAI Hilfe, Skills in ChatGPT: https://help.openai.com/en/articles/20001066-skills-in-chatgpt
- Mochi Squad Doku, Skills: https://mochi-squad.com/docs/de/skills/
- Mochi Squad Doku, Marketplace: https://mochi-squad.com/docs/de/marketplace/
