---
title: "Ein KI-Assistent oder viele Agenten: Was wirklich funktioniert"
description: "Ein KI-Assistent oder ein Team aus Agenten? Was ein Multi-Agenten-Setup dich kostet, wie Claude Code und Codex mit Subagenten umgehen und wann einer reicht."
slug: ein-ki-assistent-oder-viele-agenten
lang: de
translation: one-ai-assistant-or-many-agents
date: 2026-12-03
updated: 2026-12-03
keywords: ki-assistent oder mehrere agenten, ki-agenten-team, multi-agenten-system, multi-agent, claude code subagents, claude code agent teams, codex subagents, brauche ich mehrere ki-agenten
mascot: FFFFFF,none,happy,blush
---

# Ein KI-Assistent oder viele Agenten: Was wirklich funktioniert

**Kurzantwort:** Für die meiste Arbeit ist ein Assistent, der sich bei größeren Aufgaben selbst Helfer holt, die bessere Lösung als ein Team aus Agenten, das du selbst verwaltest. Claude Code und Codex arbeiten schon so, mit einem Hauptagenten, der Teile an Subagenten abgibt, und Mochi Squad ist mit Version 0.4.0 denselben Weg gegangen. Ein verwaltetes Team kostet doppelt: Mehrere Agenten verbrauchen mehr von deinem Abo als einer, das schreiben Anthropic und OpenAI selbst in ihrer Doku, und du musst entscheiden, welche Agenten es gibt, wer welche Aufgabe bekommt und wer gerade woran sitzt. Ein Team aus benannten Agenten lohnt sich weiterhin, wenn du feste Rollen willst, die bleiben, mit eigenem Zeitplan und eigenen Rechten.

*Offenlegung: Wir entwickeln Mochi Squad. Die Angaben zu den Produkten von Anthropic und OpenAI haben wir am 3. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“. Die Angaben zu Mochi Squad beziehen sich auf Version 0.4.1.*

## Was „Multi-Agent“ eigentlich heißt

Ein KI-Agent ist ein Modell, das mit Werkzeugen arbeitet: Es liest Dateien, führt Befehle aus, sucht im Netz und macht weiter, bis die Aufgabe erledigt ist. Von einem Multi-Agenten-Setup spricht man, sobald mehrere davon für dieselbe Person arbeiten, und hinter dem Begriff stecken drei recht verschiedene Anordnungen.

| Anordnung | Wer die Agenten startet | Mit wem du sprichst |
|---|---|---|
| **Ein Assistent, der delegiert** | der Assistent, wenn eine Aufgabe es braucht | nur mit dem Assistenten |
| **Mehrere Sitzungen nebeneinander** | du, eine nach der anderen | mit jeder Sitzung einzeln |
| **Ein Team, das sich selbst abstimmt** | ein leitender Agent, meist auf deinen Wunsch | mit der Leitung oder direkt mit jedem Mitglied |

Dafür, Arbeit überhaupt aufzuteilen, nennen beide Anbieter dieselben zwei Gründe. Der erste ist das Kontextfenster, also die Textmenge, die ein Modell auf einmal im Blick behalten kann. Suchergebnisse, Protokolle und Dateiinhalte füllen es schnell. Erledigt ein Zuarbeiter diesen Teil in seinem eigenen Kontext und gibt nur eine Zusammenfassung zurück, bleibt das Hauptgespräch übersichtlich. Der zweite Grund ist Zeit, denn Teile einer Aufgabe, die nicht voneinander abhängen, können gleichzeitig laufen.

Keiner der beiden Gründe verlangt Agenten mit Namen und Jobtitel. Die kamen erst mit den Produkten, die darauf aufbauen, und mit ihnen kam der Aufwand für alle, die sie benutzen.

## Was ein Agenten-Team dich kostet

**Der erste Preis ist Verbrauch.** Jeder zusätzliche Agent schickt eigene Anfragen. In Anthropics Doku steht, dass die Anfragen eines Subagenten auf dieselben Nutzungslimits zählen wie dein Hauptgespräch und dass ein Agent Team deutlich mehr Tokens verbraucht als eine einzelne Sitzung. Für Sitzungen, die du selbst parallel laufen lässt, rechnet dieselbe Doku es vor: Zehn Agenten verbrauchen dein Kontingent ungefähr zehnmal so schnell wie einer. OpenAI schreibt für Codex sinngemäß dasselbe: Dort verbraucht ein Ablauf mit Subagenten mehr Tokens als ein vergleichbarer Lauf mit einem einzelnen Agenten. In einem Beitrag seines Entwicklerteams vom Juni 2025 über die eigene Recherche-Funktion berichtete Anthropic, Agenten hätten etwa viermal so viele Tokens verbraucht wie ein Chat und Multi-Agenten-Systeme etwa fünfzehnmal so viele. Das sind Anthropics Zahlen von damals, bei dir werden sie anders ausfallen.

**Der zweite Preis ist deine Aufmerksamkeit,** und der steht auf keiner Preisseite. Mit einem Team, das du selbst verwaltest, landen vier Aufgaben bei dir:

- **Besetzen.** Du legst fest, welche Agenten es gibt, und jeder braucht einen Namen, eine Rolle, ein Modell und Rechte.
- **Verteilen.** Bei jeder Aufgabe entscheidest du, wer sie bekommt, und musst diesen Agenten dann auch ansprechen.
- **Im Blick behalten.** Du musst wissen, wer woran arbeitet und wer auf deine Antwort wartet.
- **Wissen weitertragen.** Was ein Agent herausgefunden hat, muss beim nächsten ankommen, und oft bist du der Bote.

Dieser Aufwand wächst mit dem Team. Anthropics Leitfaden zu Agent Teams empfiehlt für den Anfang drei bis fünf Teammitglieder, weil jedes weitere mehr Abstimmung und mehr Gelegenheit für Konflikte bringt, und zwei Agenten, die dieselbe Datei bearbeiten, überschreiben sich gegenseitig die Arbeit.

## Wie die großen Werkzeuge es heute lösen

Stand: 3. Dezember 2026.

| | Wer die Zuarbeiter startet | Mit wem du sprichst | Status |
|---|---|---|---|
| **Claude Code Subagenten** | Claude, von selbst oder auf Wunsch | mit dem Hauptgespräch | Standard |
| **Claude Code Agent Teams** | eine leitende Sitzung, auf Wunsch | mit der Leitung oder jedem Teammitglied | experimentell, standardmäßig aus |
| **Claude Code Agent View** | du, Sitzung für Sitzung | mit jeder Sitzung | Research Preview |
| **Claude Code Projects** | Claude, aus einem Gespräch heraus | mit diesem Gespräch | öffentliche Beta |
| **Codex Subagenten** | Codex, auf Wunsch oder per Anweisung | mit dem Haupt-Thread | standardmäßig an |
| **ChatGPT Work Subagenten** | ChatGPT, auf Wunsch; von selbst nur auf der Stufe Ultra | mit dem Chat | berechtigte Konten |
| **Mochi Squad ab 0.4.0** | dein Mochi, von selbst | mit deinem Mochi | aktuelle Version |

### Claude Code

Anthropics Doku zählt fünf Wege auf, wie Claude Code an mehreren Dingen gleichzeitig arbeitet: Subagenten, Agent View, Agent Teams, dynamische Workflows und Projects.

**Subagenten** sind die Alltagsform. Ein Subagent ist ein Zuarbeiter innerhalb einer Sitzung, der eine Nebenaufgabe in seinem eigenen Kontext erledigt und eine Zusammenfassung zurückgibt. Wann delegiert wird, entscheidet Claude anhand deiner Anfrage und der Beschreibung jedes Subagenten, du kannst aber auch ausdrücklich einen verlangen. Eigene Subagenten sind Markdown-Dateien in einem Ordner `.claude/agents/`. Im normalen Betrieb sprichst du Subagenten gar nicht an, denn sie berichten an das Gespräch, das sie gestartet hat.

**Agent Teams** sind ein Team im engeren Sinn. Eine Sitzung übernimmt die Leitung, die Teammitglieder sind vollwertige Claude-Code-Sitzungen, die sich eine Aufgabenliste teilen und einander direkt schreiben, und du kannst jedes Mitglied ansprechen, ohne über die Leitung zu gehen. Anthropic bezeichnet die Funktion als experimentell. Sie ist standardmäßig ausgeschaltet und wird über eine Umgebungsvariable aktiviert. Auf derselben Seite steht, dass für Aufgaben, die nacheinander ablaufen, für Änderungen an derselben Datei und für Arbeit mit vielen Abhängigkeiten eine einzelne Sitzung oder Subagenten besser geeignet sind.

**Agent View**, eine Research Preview, die du im Terminal mit `claude agents` öffnest, ist die Anordnung „nebeneinander“: ein Bildschirm für Hintergrund-Sitzungen, die du selbst losschickst. **Projects**, als öffentliche Beta in den bezahlten Abos, gehen den umgekehrten Weg: In einem fortlaufenden Gespräch startet Claude parallele Sitzungen, die Threads heißen, und zwar in Anthropics Cloud, solange du nicht deinen eigenen Rechner verlangst.

### Codex und die ChatGPT-App

OpenAI beschreibt für seine beiden Agenten dasselbe Modell: Codex und ChatGPT Work, also der Modus der ChatGPT-App, dem du Alltagsarbeit überträgst, können spezialisierte Agenten parallel starten und deren Ergebnisse in einer Antwort zusammenführen. In aktuellen Codex-Versionen ist das standardmäßig eingeschaltet.

Unterschiedlich ist, wer es auslöst. Codex auf deinem Rechner delegiert, wenn du es ausdrücklich verlangst oder wenn deine Datei `AGENTS.md` oder ein Skill es vorsieht. In ChatGPT Work bittest du ebenfalls darum, mit einer Ausnahme: Auf der Intelligenzstufe Ultra, die OpenAI auf berechtigte Konten und unterstützte Modelle beschränkt, darf ChatGPT von sich aus delegieren. Die Subagenten von Work laufen in der gehosteten Umgebung von OpenAI.

Eigene Agenten sind TOML-Dateien in einem Ordner `.codex/agents/`, und jeder Codex-Subagent erbt die Sandbox- und Freigabe-Einstellungen der Sitzung, die ihn gestartet hat. OpenAIs Seite beschreibt Zuarbeiter, die an den Haupt-Thread berichten; ein Team aus Gleichrangigen, die sich untereinander absprechen, kommt dort nicht vor.

### Was beide gemeinsam haben

Beide Anbieter sind beim selben Normalfall gelandet: Du sprichst mit einem Agenten, er gibt Teile der Arbeit an Zuarbeiter ab, und die berichten an ihn zurück. Ein Team, dessen Mitglieder sich selbst abstimmen, gibt es bei Anthropic, ausgeschaltet und als experimentell gekennzeichnet. Und beide schreiben in ihrer Doku, dass mehrere Agenten am besten bei Aufgaben funktionieren, die nicht voneinander abhängen.

## Warum bei Mochi Squad aus dem Squad ein Mochi wurde

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Sie startet die echten Programme Claude Code und Codex mit deinem eigenen Claude- oder ChatGPT-Abo, ohne API-Schlüssel. Bis Version 0.3.4 war sie so gebaut, wie der Name es nahelegt: Du hast Agenten angelegt, jeder mit Namen, Job und eigenem Chat in einer Liste, und daneben saß ein Koordinator. Das ist das verwaltete Team von oben, mit allen vier Aufgaben bei dir.

Version 0.4.0, erschienen am 3. Dezember 2026, dreht das um. Du sprichst mit einem Assistenten, [deinem Mochi](/docs/de/meet-the-coordinator/), den frühere Versionen Koordinator nannten. Die Doku fasst die Änderung in einem Satz zusammen: Einen Agenten auswählen musst du nie.

- **Kleines erledigt er selbst,** etwa eine Frage beantworten, eine Datei lesen, einen kurzen Text schreiben oder eine Datei in deinem Ordner ändern.
- **Für Größeres startet er [Helfer](/docs/de/helpers/).** Er teilt die Arbeit in Teile und startet für jeden Teil einen Helfer mit einem passenden Modell: ein starkes für Design, Texte und schwieriges Denken, ein schnelles für einfache Arbeit oder Masse. Modelle von Claude und ChatGPT gehen beide. Teile, die nicht voneinander abhängen, laufen nebeneinander, wobei höchstens vier Helfer eines Ordners gleichzeitig arbeiten.
- **Er prüft, bevor er berichtet.** Der Bericht eines Helfers geht an deinen Mochi, der ihn mit deinem Auftrag vergleicht und den Helfer mit einem Hinweis noch einmal losschickt, wenn etwas fehlt. Sonst bekommst du das Ergebnis in ein paar Sätzen und die Namen der Dateien.
- **Du kannst reinschauen, musst aber nicht.** Solange Helfer arbeiten, steht jeder als Zeile unter dem Chat, mit Namen, Rolle und dem, was er gerade tut. Ein Klick öffnet seinen Chat.
- **Das Aufräumen passiert von selbst.** Ein Helfer, den einen Tag lang niemand gebraucht hat, wird abgelegt und kommt mit seinem früheren Chat zurück, wenn dieselbe Rolle wieder gebraucht wird. Der Chat deines Mochi fasst sich selbst zusammen, wenn er lang wird, und was länger zählt, steht im [Mochi Memory](/docs/de/memory/).

Gemessen an den vier Aufgaben heißt das: Besetzen und Verteilen übernimmt jetzt dein Mochi, im Blick behalten kannst du die Arbeit, musst es aber nicht, und das Wissen läuft über einen Assistenten, der es sich merkt. Der [Marketplace](/docs/de/marketplace/) folgt derselben Idee: Ein Skill beschreibt, wie eine Art von Arbeit gemacht wird, als Schritte eines kleinen Teams, und dein Mochi startet für jeden Schritt einen Helfer.

Zwei Grenzen gehören dazu.

**Die Rechte sind geteilt.** Helfer arbeiten im Ordner deines Mochi, in derselben Sandbox, auch wenn dein Mochi selbst auf **Nur anschauen** steht. Hat dein Mochi **Vollzugriff**, haben ihn auch seine Helfer und arbeiten ohne Rückfragen, und die Doku warnt, dass das für alles gilt, was sie tun, auch für die Schritte, die ein Skill aus dem Marketplace beschreibt. Ein neuer Mochi startet mit **Im Squad-Ordner arbeiten**, in der Sandbox von Claude Code oder Codex, und für die meiste Arbeit bleibst du am besten dabei. Mehr dazu unter [Zugriffsstufen](/docs/de/access-levels/).

**Ein Helfer hat keine Einstellungen.** Du kannst einem einzelnen Helfer weder engere Rechte noch ein festes Modell oder einen Zeitplan geben. Dafür brauchst du die andere Sorte Agent.

## Wann es besser ist, benannte Agenten selbst zu führen

Der Squad ist nicht verschwunden. Agenten, die du in früheren Versionen angelegt hast, sind als [feste Agenten](/docs/de/agents/) weiter da, du kannst neue anlegen, und im [Squad-Chat](/docs/de/team-chat/) erreichst du mit `@Mira` weiterhin einen Agenten und mit `@all` alle. Laut Doku brauchen die meisten nie einen. In diesen Fällen brauchst du doch einen, bei Mochi Squad und anderswo:

- **Die Aufgabe kehrt wieder und gehört zu einer Rolle.** Ein fester Agent hat eigene [Routinen](/docs/de/routines/), die zum Beispiel zu einer Uhrzeit starten oder wenn sich ein Ordner ändert. Helfer haben keine, und eine Routine deines Mochi läuft ohne dessen Werkzeuge, startet also keine Helfer.
- **Verschiedene Aufgaben brauchen verschiedene Rechte.** Ein Reviewer, der nur lesen darf, ist sicherer als ein Helfer, der alles erbt, was dein Mochi darf. Ein fester Agent hat seine eigene Stufe, und die Vorlage **Reviewer** startet mit **Nur anschauen**.
- **Du willst einen festen Ton, ein festes Modell oder ein bestimmtes Abo.** Ein fester Agent hat Aufgaben, Charakter, Anbieter und Modell und kann mit einem bestimmten Abo arbeiten, wenn du mehrere hast. Bei einem Helfer entscheidet dein Mochi.
- **Du willst unabhängige Meinungen und jede einzeln hören.** Eine Autorin auf einem Claude-Modell und ein Reviewer auf einem ChatGPT-Modell, die du beide direkt ansprichst, gehen nur mit benannten Agenten. Anthropic empfiehlt seine Agent Teams für dieselbe Art von Arbeit, vor allem für Recherche und Review.
- **Du hast mehrere Aufgaben, die nichts miteinander zu tun haben, und willst jede selbst steuern.** Dann sind Sitzungen nebeneinander das richtige Werkzeug, etwa Agent View in Claude Code.

**Wann Mochi Squad gar nicht passt:** wenn du Windows oder Linux nutzt, denn es ist eine Mac-App; wenn die Arbeit weiterlaufen muss, während dein Rechner aus ist, was Claudes Projects in der Cloud können; oder wenn du im Terminal zu Hause bist und die Werkzeuge jedes Zuarbeiters selbst in einer Datei festlegen willst. Dann sind Claude Code und Codex, direkt genutzt, die bessere Wahl. Die beiden vergleichen wir in [Claude Code oder Codex](/de/blog/claude-code-oder-codex/).

## Eine Faustregel

1. Fang mit einem Assistenten an und lass ihn entscheiden, wann er delegiert.
2. Nimm einen benannten Agenten dazu, wenn eine Aufgabe nach Zeitplan wiederkehrt oder andere Rechte braucht als dein Assistent.
3. Setz ein Team, das sich selbst abstimmt, nur dort ein, wo es gerade auf unabhängige Sichtweisen ankommt, und halte es klein.
4. Wenn du mehr Zeit damit verbringst, Aufgaben zu verteilen, als Ergebnisse zu lesen, hast du mehr Agenten, als die Arbeit braucht.

Zum Ausprobieren kannst du [Mochi Squad für den Mac herunterladen](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) und deinem Mochi einen [ersten Auftrag](/docs/de/first-agent/) geben.

## Häufige Fragen

### Brauche ich ein Multi-Agenten-Setup?

Meist keines, das du selbst baust. Claude Code und Codex können in einer normalen Sitzung an Subagenten delegieren, und bei Mochi Squad startet dein Mochi von selbst Helfer. Ein Team selbst zu führen lohnt sich für wiederkehrende Rollen und für Aufgaben, die eigene Rechte brauchen.

### Sind Subagenten in Claude Code dasselbe wie Agent Teams?

Nein. Subagenten arbeiten innerhalb einer Sitzung und berichten an sie zurück. Ein Agent Team besteht aus mehreren vollwertigen Sitzungen mit einer Leitung, einer gemeinsamen Aufgabenliste und direkten Nachrichten zwischen den Mitgliedern, und es ist experimentell und standardmäßig ausgeschaltet.

### Kostet es mehr, mehrere Agenten laufen zu lassen?

Beim Verbrauch ja. Anthropic und OpenAI schreiben beide, dass Abläufe mit mehreren Agenten mehr verbrauchen als ein einzelner Agent mit derselben Aufgabe. Eine eigene Gebühr gibt es nicht, denn die Agenten zehren von den Limits desselben Abos. In Mochi Squad warnt die Anzeige in der App bei 80 % und 95 % eines Limits. Mehr dazu unter [Abo-Verbrauch](/docs/de/plan-usage/).

## Quellen

Alle abgerufen am 3. Dezember 2026.

- Anthropic, Agenten parallel ausführen: https://code.claude.com/docs/en/agents
- Anthropic, Eigene Subagenten anlegen: https://code.claude.com/docs/en/sub-agents
- Anthropic, Agent Teams: https://code.claude.com/docs/en/agent-teams
- Anthropic, Agent View: https://code.claude.com/docs/en/agent-view
- Anthropic, Projects: https://code.claude.com/docs/en/claude-projects
- Anthropic, How we built our multi-agent research system (13. Juni 2025): https://www.anthropic.com/research/multi-agent-research-system
- OpenAI, Subagenten: https://learn.chatgpt.com/docs/agent-configuration/subagents
- OpenAI, Get started with ChatGPT Work: https://learn.chatgpt.com/docs/get-started-with-work
- Mochi Squad Doku, Neu in Mochi Squad: https://mochi-squad.com/docs/de/in-development/
- Mochi Squad Doku, Helfer: https://mochi-squad.com/docs/de/helpers/
- Mochi Squad Doku, Feste Agenten: https://mochi-squad.com/docs/de/agents/
