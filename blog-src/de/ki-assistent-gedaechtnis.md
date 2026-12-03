---
title: "KI-Assistent mit Gedächtnis: Claude, ChatGPT und Mochi"
description: "KI-Assistent mit Gedächtnis: was Claude, ChatGPT, Claude Code (CLAUDE.md), Codex (AGENTS.md) und Mochi Memory behalten, wo es liegt und wie du es löschst."
slug: ki-assistent-gedaechtnis
lang: de
translation: ai-assistant-memory
date: 2026-12-03
updated: 2026-12-03
keywords: ki assistent mit gedächtnis, claude gedächtnis, claude memory, chatgpt gedächtnis, chatgpt memory, merkt sich claude code etwas, CLAUDE.md, AGENTS.md, mochi memory
mascot: A97EFE,headphones,shiny,glasses
---

# KI-Assistent mit Gedächtnis: Wie sich Claude, ChatGPT und Mochi merken, was du ihnen sagst

**Kurzantwort:** Ein Sprachmodell behält zwischen zwei Gesprächen nichts. Was die Produkte Gedächtnis nennen, ist Text, der irgendwo gespeichert und dem Modell beim nächsten Mal wieder vorgelegt wird. Claude und ChatGPT speichern diesen Text bei deinem Konto auf den Servern des Anbieters, und du kannst ihn in den Einstellungen lesen, korrigieren und löschen. Claude Code und Codex legen ihn als einfache Dateien auf deinem Rechner ab: Anweisungsdateien, die du selbst schreibst (CLAUDE.md, AGENTS.md), und Notizen, die das Programm von sich aus anlegt. Mochi Squad, eine kostenlose Mac-App, führt ihn als Ordner mit Markdown-Notizen auf deinem Mac und bewahrt von jeder Notiz frühere Versionen auf. Wer vor allem chattet, kommt mit dem eingebauten Gedächtnis von Claude oder ChatGPT völlig aus.

*Offenlegung: Wir entwickeln Mochi Squad. Alle Angaben zu den Produkten von Anthropic und OpenAI haben wir am 3. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“. Schalter und Menüs nennen wir so, wie sie dort auf Englisch stehen.*

## Was „Gedächtnis“ bei einem Assistenten heißt

Ein Sprachmodell nimmt von sich aus nichts von einem Gespräch ins nächste mit. Anthropic sagt das in der Doku zu Claude Code in einem Satz: Jede Sitzung beginnt mit einem frischen Kontextfenster. Das Gedächtnis ist eine Funktion des Produkts rund um das Modell. Etwas wird aufgeschrieben, und beim nächsten Mal wird ein Teil davon wieder geladen, als ganz normaler Text, den das Modell vor deiner Nachricht liest.

Aufgeschrieben wird je nach Produkt Verschiedenes: feste Anweisungen, die du selbst tippst, Notizen, die der Assistent bei der Arbeit macht, und manchmal kommt eine Suche in früheren Gesprächen dazu. Bei jedem davon zählen vier Fragen: was festgehalten wird, wo es gespeichert ist, wer es lesen kann und wie du es korrigierst oder löschst.

Eine Einschränkung gilt überall. Geladenes Gedächtnis ist etwas, das das Modell liest, und keine Einstellung erzwingt es. Anthropic schreibt, dass Claude CLAUDE.md-Dateien und Auto Memory als Kontext behandelt und nicht als erzwungene Konfiguration. Eine gemerkte Vorliebe wird also meistens beachtet und ab und zu übersehen.

## Die Möglichkeiten im Überblick

| | Was festgehalten wird | Wer es schreibt | Wo es liegt | Wie du es korrigierst oder löschst |
|---|---|---|---|---|
| **Claude Memory** (Apps) | Themen über dich und deine Arbeit, dazu ein Gedächtnis je Projekt | Claude, auch auf deine Bitte | bei deinem Claude-Konto bei Anthropic | **Settings › Your Claude**; pausieren oder zurücksetzen |
| **ChatGPT Memory** | gespeicherte Erinnerungen und Kontext aus früheren Chats | ChatGPT, auch auf deine Bitte | bei deinem Konto auf den Systemen von OpenAI | **Settings › Personalization › Memory** |
| **CLAUDE.md** (Claude Code) | Anweisungen und Regeln | du | Dateien im Projekt oder in `~/.claude` | Datei bearbeiten |
| **Auto Memory** (Claude Code) | Vorlieben, Korrekturen, Projektwissen | Claude Code | `~/.claude/projects/<project>/memory/` | `/memory` oder die Markdown-Dateien bearbeiten |
| **AGENTS.md** (Codex) | Anweisungen und Regeln | du | Dateien im Projekt oder in `~/.codex` | Datei bearbeiten |
| **Codex Memories** | Kontext aus früherer Arbeit; anfangs aus | Codex | unter `~/.codex` | `/memories` je Chat; **Delete Codex memories** |
| **Mochi Memory** | Notizen über dich, deine Projekte, Entscheidungen und wiederkehrende Aufgaben | dein Mochi, seine Helfer und du | `~/Mochi Memory` auf deinem Mac | jede Notiz in der App bearbeiten; frühere Versionen; **Vergessen** |

Stand: 3. Dezember 2026. Die Produkte ändern sich schnell.

### Claude: Memory, Chat-Suche und Projekte

In den Claude-Apps ist das Gedächtnis in den Abos Free, Pro, Max und Ultra von Anfang an eingeschaltet; bei Team und Enterprise entscheidet der Owner. Laut Anthropics Hilfeartikel speichert Claude das Gedächtnis als einzelne Themen, während du chattest, und fasst nicht erst nach dem Ende eines Gesprächs zusammen.

Du findest es unter **Settings › Your Claude**, mit **Manage** neben **Your memory**: Dort kannst du jedes Thema lesen, bearbeiten und löschen. Schaltest du **Generate memory from chats** aus, hast du die Wahl zwischen **Pause memory**, das den Bestand behält, ihn aber nicht mehr nutzt, und **Reset memory**, das alles endgültig löscht. Für ein einzelnes Gespräch schaltest du das Gedächtnis vor der ersten Nachricht im Menü **+** aus, und ein Inkognito-Chat landet weder im Verlauf noch im Gedächtnis.

Löschst du einen Chat, bleiben die Einträge, die daraus entstanden sind, im Gedächtnis. Heikle Themen bleiben in der Grundeinstellung draußen und haben einen eigenen Schalter, und manches, etwa Ausweisnummern und Kontonummern, wird nie gespeichert. Zeilen, die Claude entfernt, werden noch bis zu 30 Tage aufbewahrt.

Die Suche in früheren Chats ist ein eigener Schalter, **Search and reference chats**, und gehört zu den bezahlten Abos. Projekte bringen eine weitere Ebene mit: Jedes Projekt hat eigene Dateien, eigene Anweisungen und ein eigenes Gedächtnis. In einem Projekt nutzt Claude dieses Gedächtnis zusammen mit dem deines Kontos, aber nicht das anderer Projekte. Das Gedächtnis ist Teil deines Datenexports, und der Import aus anderen KI-Werkzeugen wird als Experiment angeboten.

**Gut für:** alle, die mit Claude in der App oder im Browser sprechen und wollen, dass Claude sie kennt, ohne dass sie etwas einrichten.

### Claude Code: CLAUDE.md und Auto Memory

Claude Code, Anthropics Coding-Agent, arbeitet mit Dateien auf deinem Rechner. Die Doku nennt zwei Arten.

**CLAUDE.md** enthält Anweisungen, die du schreibst und die Claude zu Beginn jeder Sitzung liest. Die Datei kann im Projekt liegen (`./CLAUDE.md`, über die Versionsverwaltung mit dem Team geteilt), in deinem Benutzerordner für alle Projekte (`~/.claude/CLAUDE.md`) oder als `./CLAUDE.local.md` für persönliche Notizen, die nicht ins Repository gehören. Anthropic empfiehlt weniger als 200 Zeilen pro Datei, weil längere Dateien weniger zuverlässig befolgt werden. Der Befehl `/init` schreibt eine erste Fassung, und aktuelle Versionen lesen in einem Repository, das eine `AGENTS.md` und keine `CLAUDE.md` hat, stattdessen diese Datei.

**Auto Memory** ist das, was Claude selbst aufschreibt: deine Vorlieben, deine Korrekturen und Projektwissen, das sich nicht aus dem Code ablesen lässt. In lokalen Sitzungen ist es von Anfang an eingeschaltet. Die Notizen sind Markdown-Dateien in `~/.claude/projects/<project>/memory/` mit einem Index namens `MEMORY.md`, von dem die ersten 200 Zeilen oder 25 KB zu Beginn einer Sitzung geladen werden. Die Doku nennt Auto Memory „machine-local“: Die Dateien werden nicht zwischen Rechnern oder Cloud-Umgebungen geteilt. Der Befehl `/memory` listet die Dateien auf, und dort sitzt auch der Schalter, der Auto Memory ausschaltet.

Die Frage „Merkt sich Claude Code etwas?“ lässt sich also schlicht beantworten: ja, so weit diese Dateien reichen. Anthropics Hilfeartikel zum Gedächtnis der Apps erwähnt Claude Code nicht, behandle die beiden deshalb als getrennte Gedächtnisse.

**Gut für:** Entwicklerinnen und Entwickler, die in einem Repository arbeiten und die Regeln des Projekts dort aufgeschrieben haben wollen, wo das Team sie prüfen kann.

### ChatGPT: gespeicherte Erinnerungen, Chatverlauf und Projekte

OpenAIs Hilfeartikel beschreibt Memory als Zusammenspiel: Ist es eingeschaltet, kann ChatGPT auf gespeicherte Erinnerungen („saved memories“), frühere Chats, deine Custom Instructions, gespeicherte Dateien und verbundene Apps zurückgreifen, je nach Abo und Region. **Reference chat history** ist der Schalter, mit dem es passende frühere Gespräche heranzieht.

Die Schalter liegen unter **Settings › Personalization › Memory**. Dort gibt es eine Zusammenfassung des Gedächtnisses, die du korrigieren kannst; OpenAI nennt sie einen groben Überblick, der nicht alles enthält, was ChatGPT aus deinen Chats behalten hat.

Gespeicherte Erinnerungen liegen getrennt vom Chatverlauf. Löschst du einen Chat, bleibt eine Erinnerung, die daraus entstanden ist, deshalb bestehen. Schaltest du **Reference chat history** aus, wird das aus früheren Chats Gemerkte innerhalb von 30 Tagen zur Löschung aus den Systemen von OpenAI vorgemerkt, die Chats selbst bleiben. Ein temporärer Chat legt keine Erinnerungen an und ändert auch keine.

Projekte haben eine eigene Gedächtnis-Einstellung: Mit **project-only memory** beziehen sich die Chats eines Projekts aufeinander und auf nichts außerhalb. OpenAI weist darauf hin, dass sich die Funktionen je nach Abo, Region, Plattform und Workspace unterscheiden. Bei dir können also weniger Schalter zu sehen sein, als hier stehen.

**Gut für:** alle, die ChatGPT täglich für viele Themen nutzen und damit einverstanden sind, dass das Gedächtnis in ihrem Konto liegt.

### Codex: AGENTS.md und lokale Memories

Codex, der Coding-Agent von OpenAI, ist hier das Spiegelbild von Claude Code. **AGENTS.md** ist die Anweisungsdatei, und Codex liest sie, bevor die Arbeit beginnt: eine globale in `~/.codex`, danach die Dateien von der Wurzel des Projekts bis hinunter zu dem Ordner, in dem du arbeitest, wobei die näheren Dateien Vorrang haben. Zusammen dürfen sie in der Grundeinstellung höchstens 32 KiB groß sein.

**Memories** sind das automatische Gegenstück, und sie sind anfangs ausgeschaltet. Du schaltest sie in der ChatGPT-Desktop-App unter **Settings › Personalization** mit **Enable Codex memories** ein. Codex macht dann im Hintergrund aus nützlichem Kontext früherer Chats Gedächtnis-Dateien und legt sie unter `~/.codex` ab. Der Befehl `/memories` regelt, was der aktuelle Chat nutzen und beisteuern darf, und **Delete Codex memories** leert den Speicher auf diesem Rechner. OpenAI schreibt, dass lokale Codex-Programme einen eigenen Speicher nutzen, getrennt vom ChatGPT-Gedächtnis im Web, und rät davon ab, dort Geheimnisse abzulegen.

**Gut für:** alle, die mit Codex in einem Repository arbeiten. Fang mit einer `AGENTS.md` an und schalte Memories ein, wenn dir etwas fehlt.

### Mochi Memory: ein Ordner mit Notizen auf deinem Mac

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Du sprichst mit einem Assistenten, deinem Mochi, der Kleines selbst erledigt und für größere Arbeit Helfer startet. Dahinter stecken Claude Code und Codex mit deinem eigenen Claude- oder ChatGPT-Abo, ohne API-Schlüssel.

[Mochi Memory](/docs/de/memory/) ist ein Ordner mit einfachen Markdown-Notizen, in `~/Mochi Memory`, wenn du keinen anderen Ort wählst. Die Notizen verlinken einander in dem Format, das auch Obsidian liest, sodass beide Apps den Ordner öffnen können.

- **Was festgehalten wird.** Was dein Mochi über dich, deine Projekte, deine Vorlieben und deine Entscheidungen weiß, dazu die Schritte von Aufgaben, die wiederkommen. Nach der ersten Tour fragt er, woran du arbeitest, und speichert nur, was du bestätigt hast ([Der erste Start](/docs/de/first-launch/)).
- **Wer es liest und schreibt.** Dein Mochi und seine Helfer. Mit den Rechten **Nur anschauen** liest ein Agent die Notizen und bittet die App, eine Zeile zu speichern; mit **Im Squad-Ordner arbeiten** oder **Vollzugriff** schreibt er sie direkt ([Zugriffsstufen](/docs/de/access-levels/)).
- **Wie du es korrigierst.** **Werkzeuge › Mochi Memory** öffnet die Notizen als eigene Seite, auf der du jede bearbeiten kannst. Bevor sich eine Notiz ändert, bewahrt die App die Version davor auf, die neuesten 30 pro Notiz, und ein Klick holt eine zurück.
- **Was es nicht behalten will.** Eine neue Zeile, die wie ein Passwort, ein Schlüssel oder ein Token aussieht, wird innerhalb von Sekunden entfernt. Die Doku sagt offen, dass das auf Mustererkennung beruht und nicht alles abfängt.

Der Chat muss das Gedächtnis nicht tragen: Wird er lang, fasst dein Mochi ihn zusammen und macht frisch weiter ([Lange Chats aufräumen](/docs/de/tidy-up/)).

**Ehrlich dazu:** Einen Schalter, mit dem du Mochi Memory ausschaltest, gibt es nicht. Ein Agent, der die Notizen schreiben darf und eine feindselige Webseite gelesen hat, kann etwas davon in eine Notiz tragen, die andere Agenten später lesen. Die Notizen sind zwar als Information gekennzeichnet, die Doku nennt das aber eine Bitte an das Modell und keine Sperre. Das [Sicherheitsmodell](/docs/de/security/) führt diese Grenzen auf.

**Gut für:** alle, die das Gedächtnis ihres Assistenten als Dateien lesen wollen, samt früheren Versionen, und bei denen Helfer mit Claude- und mit ChatGPT-Modellen dieselben Notizen nutzen sollen.

## Wo jedes Produkt speichert, was es sich merkt

Die Tabelle zerfällt in zwei Gruppen, und für den Datenschutz ist der Unterschied wichtig.

**Bei deinem Konto, auf den Servern des Anbieters.** Das Gedächtnis der Claude-Apps und von ChatGPT gehört zu deinem Konto und liegt auf den Systemen des Anbieters. Es zu löschen dauert: Beide Hilfeseiten nennen Fristen von bis zu 30 Tagen. Ob Chats und das daraus Gemerkte zum Training genutzt werden dürfen, hängt an deinem Abo und an einer Einstellung: **Model Improvement** in den Privat-Abos von Claude, **Improve the model for everyone** in privaten ChatGPT-Konten. Für die Business-Angebote gelten andere Voreinstellungen, die [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/) durchgeht.

**Als Dateien auf deinem Rechner.** CLAUDE.md, Auto Memory, AGENTS.md, Codex Memories und Mochi Memory sind Dateien in deinem Benutzerordner oder in deinem Projekt. Du kannst sie selbst öffnen und löschen, und auf ein anderes Gerät wandern sie nicht von allein. Eine CLAUDE.md oder AGENTS.md im Projekt wird allerdings meist eingecheckt, also liest sie jeder mit, der Zugriff auf das Repository hat. Und auch eine lokale Datei wird von einem Modell im Rechenzentrum gelesen: Was in eine Sitzung geladen wird, geht mit dem übrigen Gespräch an Anthropic oder OpenAI. Für Mochi Squad steht das in [Wo deine Daten liegen](/docs/de/data/) für jede Datei, die dein Mochi liest. Mochi Squad betreibt keinen eigenen Server, bei uns liegt also keine Kopie deiner Notizen.

## Wann das eingebaute Gedächtnis völlig reicht

- **Du chattest, in der App oder im Browser.** Das Gedächtnis von Claude oder ChatGPT ist schon da und braucht keine Einrichtung.
- **Du programmierst in einem Repository.** Eine kurze CLAUDE.md oder AGENTS.md reicht zusammen mit den Notizen, die Claude Code selbst anlegt, für die meisten Projekte.
- **Du willst ein Gedächtnis, das sich ausschalten lässt.** Bei Claude und ChatGPT kannst du das Gedächtnis ausschalten oder einen Chat führen, der es auslässt. Mochi Memory hat keinen Ausschalter.
- **Du arbeitest nicht am Mac.** Mochi Squad läuft nur unter macOS 14 oder neuer.

Mochi Memory lohnt sich in einem engeren Fall: Du gibst einem Assistenten über Wochen echte Arbeit auf deinem Mac, du willst lesen und korrigieren können, was er gelernt hat, und Helfer mit Claude- und mit ChatGPT-Modellen sollen dieselben Notizen nutzen. Wenn das auf dich zutrifft, [installier Mochi Squad](/docs/de/install/) und lies [Dein Mochi](/docs/de/meet-the-coordinator/); die aktuelle Version gibt es immer als signierten [Download für den Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Häufige Fragen

### Merkt sich Claude frühere Gespräche?

In den Claude-Apps ja, wenn das Gedächtnis eingeschaltet ist, und das ist es in Free, Pro, Max und Ultra von Anfang an. Die Suche im Text früherer Chats ist eine eigene Funktion der bezahlten Abos.

### Merkt sich Claude Code etwas zwischen zwei Sitzungen?

Jede Sitzung beginnt mit einem frischen Kontextfenster. Was bleibt, steht in Dateien: in den CLAUDE.md-Dateien, die du geschrieben hast, und bei eingeschaltetem Auto Memory in den Notizen unter `~/.claude/projects/<project>/memory/`. Laut Doku werden diese Notizen nicht zwischen Rechnern oder Cloud-Umgebungen geteilt.

### Ist CLAUDE.md dasselbe wie AGENTS.md?

Beide erfüllen dieselbe Aufgabe für verschiedene Programme: Es sind Markdown-Dateien mit Anweisungen, die gelesen werden, bevor die Arbeit beginnt. Codex liest AGENTS.md. Claude Code liest CLAUDE.md und nimmt in aktuellen Versionen die AGENTS.md eines Repositorys, wenn es dort keine CLAUDE.md gibt.

### Wie funktioniert das Gedächtnis von ChatGPT?

ChatGPT führt gespeicherte Erinnerungen und kann sich auf frühere Chats beziehen. Beides verwaltest du unter **Settings › Personalization › Memory**. Wenn du einen Chat löschst, bleibt eine gespeicherte Erinnerung, die daraus entstanden ist, erhalten.

### Kann ich Mochi Memory ausschalten?

Nein, dafür gibt es keinen Schalter. Du kannst Notizen bearbeiten und löschen, und den Ordner `09 Archiv` lassen die Agenten aus. Setzt du die App zurück, indem du ihren Datenordner löschst, bleiben die Notizen in `~/Mochi Memory` erhalten; nur ihre früheren Versionen werden mit dem Ordner gelöscht.

## Quellen

Alle abgerufen am 3. Dezember 2026.

- Anthropic, How Claude remembers your project: https://code.claude.com/docs/en/memory
- Anthropic Hilfe, Chat-Suche und Memory: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
- Anthropic Hilfe, Memory importieren und exportieren: https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude
- Anthropic Hilfe, What are projects?: https://support.claude.com/en/articles/9517075-what-are-projects
- Anthropic Privacy Center, Training in den Privat-Abos (Stand 16.03.2026): https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- OpenAI Hilfe, Memory in ChatGPT: https://help.openai.com/en/articles/8590148-memory-in-chatgpt
- OpenAI Hilfe, Projects in ChatGPT: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
- OpenAI, Custom instructions with AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- OpenAI, Memories: https://learn.chatgpt.com/docs/customization/memories
- Mochi Squad Doku: https://mochi-squad.com/docs/de/memory/ , https://mochi-squad.com/docs/de/data/ , https://mochi-squad.com/docs/de/security/
