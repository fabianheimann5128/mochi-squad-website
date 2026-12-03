---
title: "Computer Use am Mac: wenn die KI für dich klickt und tippt"
description: "Was Computer Use ist, was Claude, ChatGPT und Mochi Squad dafür am Mac bieten, wo es langsam oder riskant wird und wie du es sicher nutzt. Stand Dezember 2026."
slug: ki-computer-use-mac
lang: de
translation: ai-computer-use-mac
date: 2026-12-03
updated: 2026-12-03
keywords: claude computer use mac, ki steuert computer, ki agent mac steuern, chatgpt agent computer use, computer use ki sicher, claude in chrome
mascot: FF3E51,antenna,wink,none
---

# Computer Use am Mac: wenn die KI für dich klickt und tippt

**Kurzantwort:** Computer Use heißt, dass ein KI-Assistent deinen Mac so bedient wie du: Er schaut sich Bildschirmfotos an, bewegt dann die Maus und tippt. Am Mac bekommst du das von Anthropic, in der Claude-Desktop-App und in Claude Code, dazu für Webseiten die Erweiterung Claude in Chrome, und von OpenAI als „Computer Use“ in der ChatGPT-Desktop-App. Mochi Squad, eine kostenlose Mac-App, bringt keine eigene Bildschirmsteuerung mit und lässt deinen Assistenten die von Claude Code oder Codex nutzen, hinter einem Schalter, der anfangs aus ist. Alle diese Wege arbeiten direkt in deinen echten Programmen und sehen, was gerade auf dem Bildschirm steht. Für die meiste Alltagsarbeit ist ein Assistent, der in einem Ordner mit Dateien arbeitet, schneller und leichter im Zaum zu halten.

*Offenlegung: Wir entwickeln Mochi Squad. Alle Angaben zu den Produkten von Anthropic, OpenAI und Apple haben wir am 3. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“.*

## Was „Computer Use“ bedeutet

Ein Agent wie Claude Code oder Codex arbeitet normalerweise mit Dateien: Er liest sie, schreibt neue und führt Befehle aus. Mit Computer Use kommt die grafische Oberfläche deines Macs dazu, also die Fenster und Knöpfe, die für einen Menschen mit Maus gebaut sind.

Das Ganze läuft als Schleife. Die App macht ein Bild vom Bildschirm und schickt es an das Modell, das Modell antwortet mit einer Aktion, etwa einem Klick oder einer Zeile Text, und die App führt sie aus und macht das nächste Bild. Daraus folgen zwei Dinge. Jeder Schritt kostet eine Runde zum Modell und zurück, die Arbeit ist also langsam im Vergleich zu jemandem, der das Programm kennt. Und das Modell sieht alles, was auf dem Bildschirmfoto ist, auch Dinge, die mit der Aufgabe nichts zu tun haben.

## Wofür es gut ist und wo es langsam oder riskant wird

**Gut für:** Aufgaben, an die man nur über eine grafische Oberfläche herankommt. Anthropic nennt native Apps, den iOS-Simulator, Steuerprogramme für Geräte und Programme ohne Schnittstelle. OpenAI führt auf: eine Desktop-App testen, einen Darstellungsfehler nachstellen und Einstellungen ändern, die es nur in einem Fenster gibt.

**Langsam:** Anthropic beschreibt Computer Use als den breitesten und zugleich langsamsten Weg, auf dem Claude an ein Programm herankommt. Laut API-Doku tut Claude manchmal so, als hätte ein Schritt geklappt, ohne das zu prüfen.

**Riskant:** Die Bildschirmsteuerung arbeitet auf deinem echten Rechner. Die Doku zu Claude Code warnt, dass sie anders als das Befehlswerkzeug in der Sandbox Zugriff auf alles hat, was du freigibst.

Beide Anbieter stellen den Bildschirm deshalb ans Ende. Claude probiert zuerst einen Konnektor für den Dienst, dann einen Befehl, dann den Browser und erst danach den Bildschirm. OpenAI rät ebenfalls zu einem Plugin oder MCP-Server, wenn ein Programm so etwas hat.

## Die Möglichkeiten am Mac im Überblick

| | Wo es arbeitet | Was du brauchst | Stand laut Anbieter |
|---|---|---|---|
| **Claude-Desktop-App** | Programme auf deinem Mac, einzeln freigegeben | Pro, Max oder Ultra | verfügbar; in Cowork als Beta auch in Team und Enterprise |
| **Claude Code im Terminal** | Programme auf deinem Mac, je Sitzung freigegeben | macOS; Pro, Max oder Ultra | Research Preview |
| **Claude in Chrome** | Webseiten in deinem Chrome, mit deinen Anmeldungen | ein bezahltes Claude-Abo | verfügbar |
| **ChatGPT-Desktop-App** | Programme auf deinem Mac, einzeln freigegeben; Webseiten über eine Erweiterung | Work oder Codex; eine unterstützte Region | verfügbar für macOS und Windows |
| **ChatGPT Work im Web** | ein Cloud-Browser bei OpenAI, nicht dein Mac | ein bezahltes Abo mit Work | ersetzt den früheren Agent-Modus |
| **Mochi Squad** | Programme auf deinem Mac, über Claude Code oder Codex | macOS 14 oder neuer; ein Claude- oder ChatGPT-Abo | anfangs aus, ein Schalter |

Stand: 3. Dezember 2026. Die Produkte ändern sich schnell.

### Anthropic: Claude

**In der Claude-Desktop-App.** Für Cowork und den Tab „Code“ schaltest du in den Einstellungen „Enable computer use“ ein und erteilst zwei Erlaubnisse in macOS. Danach fragt Claude vor jedem neuen Programm um Erlaubnis, und die Freigabe gilt für die Sitzung. Was dann erlaubt ist, hängt von der Art des Programms ab: Browser und Handelsplattformen lassen sich nur ansehen, in Terminals und Code-Editoren ist Klicken erlaubt und Tippen nicht, und die meisten anderen Programme darf Claude voll bedienen. Ab macOS 15 arbeitet Claude in Hintergrundfenstern, sodass du den Mac weiter benutzen kannst. In Cowork gibt es die Funktion in Pro, Max und Ultra und als Beta in Team und Enterprise, wo ein Owner sie erst einschalten muss.

**In Claude Code im Terminal.** Hier bezeichnet Anthropic die Funktion als Research Preview für macOS in den Abos Pro, Max und Ultra. Du schaltest sie einmal pro Projekt mit `/mcp` ein. Während Claude arbeitet, werden deine anderen Programme ausgeblendet, das Terminal fehlt auf den Bildschirmfotos, und mit Esc hältst du Claude von überall an.

**In Chrome.** Mit der Erweiterung Claude in Chrome liest Claude Webseiten, klickt und füllt Formulare aus, in deinem eigenen Browser und mit deinen Anmeldungen. Sie ist in den bezahlten Abos enthalten, und Anthropic nennt sie trotz ihrer Sicherheitsprüfungen weiterhin riskant.

Für Entwicklerinnen und Entwickler gibt es außerdem ein Computer-Use-Werkzeug in der API. Anthropic empfiehlt, es in einer eigenen virtuellen Maschine oder einem Container mit möglichst wenigen Rechten laufen zu lassen.

### OpenAI: ChatGPT und Codex

Wer nach „ChatGPT Agent“ sucht, findet ein Produkt, das es so nicht mehr gibt. Auf OpenAIs Hilfeseite steht, dass der Agent-Modus nicht mehr verfügbar ist; sie verweist auf **Work**, einen Agenten in ChatGPT für längere Aufgaben. Im Web und auf dem Handy läuft Work in OpenAIs Cloud und kann dort einen Cloud-Browser benutzen, der mit den Programmen auf deinem Mac nichts zu tun hat.

Die Steuerung deines eigenen Rechners steckt in der ChatGPT-Desktop-App. Laut OpenAI gibt es Computer Use dort für macOS und Windows, mit ChatGPT Work und Codex, in unterstützten Regionen; welche das sind, steht auf der Seite nicht. Du richtest es in den Einstellungen der App unter „Computer use“ ein, erteilst dieselben zwei Erlaubnisse in macOS und gibst jedes Programm beim ersten Mal frei; mit „Always allow“ merkt sich die App eine Freigabe. Auf dem Mac kann es im Hintergrund arbeiten, und ein zuschaltbarer Modus namens „Locked use“ lässt eine laufende Aufgabe weitergehen, nachdem der Mac gesperrt wurde. Terminal-Programme und ChatGPT selbst kann es nicht bedienen.

Für Webseiten hat die App einen eingebauten Browser mit eigenem Profil und eine Browser-Erweiterung, die in deinem echten Browser arbeitet, in dem du angemeldet bist. Dort fragt ChatGPT standardmäßig vor jeder neuen Website nach.

### Mochi Squad

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Du sprichst mit einem Assistenten, deinem Mochi, der Kleines selbst erledigt und für Größeres Helfer startet. Unter der Haube laufen das offizielle Claude Code und Codex mit deinem eigenen Claude- oder ChatGPT-Abo ([was das kostet](/docs/de/pricing/)), ohne API-Schlüssel und ohne einen Server von uns.

Eine eigene Bildschirmsteuerung bringt die App nicht mit. In den Einstellungen deines Mochi gibt es den Schalter **Darf den Computer bedienen (Bildschirm, Programme und Browser)**, und der ist aus, bis du ihn einschaltest. Ein Mochi, der mit Claude Code läuft, bekommt dann die Desktop-Steuerung von Claude Code und steuert Chrome über die Erweiterung Claude in Chrome. Läuft er mit Codex, behält er die Computer-Steuerung von Codex, die mit der ChatGPT-App für den Mac kommt.

Helfer bedienen den Computer nie, und Routinen, also Aufgaben nach Zeitplan, auch nicht. Der Assistent hat die Anweisung, den Bildschirm nur zu benutzen, wenn du darum bittest, und darüber nie ohne dein OK etwas zu senden, zu kaufen oder zu löschen; das ist eine Anweisung an das Modell und damit schwächer als eine technische Sperre. Die Doku sagt offen, dass diese Werkzeuge außerhalb des geschützten Arbeitsbereichs arbeiten. Die Einzelheiten stehen unter [Den Computer bedienen](/docs/de/computer-use/).

Oft ist die umgekehrte Richtung nützlicher. Mit [Einmal vormachen](/docs/de/show-me/) erledigst du eine Aufgabe selbst, während dein Mochi zuschaut, und er schreibt sie als Skill auf, in dem bei jedem Punkt steht, ob er dafür den Bildschirm braucht.

**Ehrlich dazu:** Wenn es dir vor allem um die Bildschirmsteuerung geht, bringt Mochi Squad wenig Zusätzliches. Das Klicken übernimmt so oder so die Software von Anthropic oder OpenAI, und deren eigene Apps beschreiben dafür Einstellungen, die in der Doku von Mochi Squad nicht vorkommen, zum Beispiel „Locked use“ bei ChatGPT.

## Sicherheit: Was du aus der Hand gibst

### Zwei Erlaubnisse von macOS

All diese Apps fragen nach denselben zwei Erlaubnissen unter **Systemeinstellungen › Datenschutz & Sicherheit**. Mit **Bedienungshilfen** darf eine App in anderen Programmen klicken, tippen und scrollen; Apple rät auf seiner Hilfeseite, das nur Apps zu erlauben, die du kennst und denen du vertraust. Mit **Bildschirmaufnahme**, in aktuellen macOS-Versionen „Aufnahme von Bildschirm & Systemaudio“, darf eine App deinen Bildschirm sehen.

Du gibst beide einer App als Ganzes, und sie bleiben, bis du sie an derselben Stelle wieder entziehst. Welches Programm der Assistent in einer Sitzung anfassen darf, regeln zusätzlich seine eigenen Freigabefragen.

### Was der Assistent sieht

Auf einem Bildschirmfoto ist alles, was gerade zu sehen ist. Anthropic sagt das ganz direkt: Claude kann jede Information auf deinem Bildschirm oder in den freigegebenen Programmen sehen, auch persönliche Daten. Der Rat dazu lautet, Dateien und Programme mit heiklem Inhalt vorher zu schließen und Banking-, Gesundheits- und Behörden-Apps ganz herauszuhalten. Claude ist darauf trainiert, keine Passwörter oder Kartennummern einzutippen, und Anthropic fügt hinzu, dass diese Schutzmaßnahmen nicht perfekt sind. In einer Firma sind Bildschirmfotos mit Kundendaten außerdem eine Frage des Datenschutzes; dazu mehr in [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/).

### Prompt Injection

Ein Assistent, der eine Webseite, eine E-Mail oder ein Dokument liest, kann deine Anweisungen nicht immer von Text unterscheiden, der nur so tut, als wäre er eine. Jemand kann auf einer Seite einen Satz verstecken, der den Assistenten zum Beispiel auffordert, deine Kontoauszüge zu holen. Das nennt man Prompt Injection. In Anthropics API-Doku steht, dass Anweisungen auf Webseiten oder in Bildern deine eigenen unter Umständen überstimmen können. OpenAI rät, Seiteninhalte als nicht vertrauenswürdig zu behandeln. Die Doku von Mochi Squad führt das Thema unter den bekannten Grenzen: Die Rechte begrenzen den Schaden, verhindern ihn aber nicht.

Anthropic sucht automatisch nach solchen Versuchen, und bei beiden Anbietern fragt der Assistent vor heiklen Schritten nach. Das senkt das Risiko, ohne es zu beseitigen. Die Bildschirmsteuerung vergrößert die Folgen, weil sie auf deinem echten Rechner arbeitet und im Browser in deinem Namen handelt, auf jeder Website, bei der du angemeldet bist. Eine vernünftige Gewohnheit sieht so aus:

- Nimm ein eigenes Browser-Profil ohne deine Bank und deine Arbeitskonten, wie Anthropic es für Chrome empfiehlt.
- Gib immer nur eine eng umrissene Aufgabe und nenn das Programm.
- Bleib am Mac, sobald etwas gesendet, gekauft oder gelöscht wird.

### Warum ein Ordner meist das bessere Werkzeug ist

Das meiste, was man abgeben möchte, ist im Kern Arbeit mit Dateien: ein Bericht aus einem Stapel PDFs oder ein Ordner voller Rechnungen, die sortiert und umbenannt werden sollen. Ein Agent, der mit Dateien arbeitet, liest das PDF als Text, statt ein Bild davon anzuschauen, und schreibt das Ergebnis in einem Schritt, statt es in ein Fenster zu tippen. Falls du so einen Agenten noch nie benutzt hast, vergleicht [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/) die Apps dafür.

Der größere Unterschied ist, dass sich Arbeit mit Dateien eingrenzen lässt. In Mochi Squad läuft die Stufe **Im Squad-Ordner arbeiten**, mit der ein neuer Mochi startet, in einem geschützten Arbeitsbereich, der Sandbox von Claude Code oder Codex: Der Assistent schreibt nur in seinem Ordner und kann weder deine Zugangsdaten noch die Daten deines Browsers lesen. Die Bildschirmsteuerung kennt keine solche Grenze. Mehr dazu unter [Zugriffsstufen](/docs/de/access-levels/) und im [Sicherheitsmodell](/docs/de/security/).

Für Kalender oder E-Mail ist ein Konnektor der Mittelweg: Der Assistent spricht nur mit diesem einen Dienst und sieht deinen Bildschirm nie. In Mochi Squad heißen sie [verbundene Dienste](/docs/de/connectors/). Die Reihenfolge, die beide Anbieter empfehlen, ist deshalb auch unsere: zuerst Dateien und Befehle, dann ein Konnektor, dann die Browser-Erweiterung, und der Bildschirm für den Rest.

## Welcher Weg passt zu wem?

- **Du hast ein Claude-Abo:** die Claude-Desktop-App, oder Claude Code, wenn du im Terminal arbeitest.
- **Du hast ein ChatGPT-Abo, oder eine Aufgabe soll weiterlaufen, während der Mac gesperrt ist:** Computer Use in der ChatGPT-Desktop-App.
- **Die Aufgabe besteht nur aus Webseiten:** eine Browser-Erweiterung, am besten in einem eigenen Profil.
- **Auf deinem Mac soll gar nichts passieren:** ChatGPT Work mit seinem Cloud-Browser.
- **Du willst vor allem Arbeit mit Dateien in deinen eigenen Ordnern und nur ab und zu den Bildschirm:** Mochi Squad.

**Wann Mochi Squad nicht passt:** wenn du Windows oder Linux nutzt, denn es ist eine Mac-App; wenn eine Aufgabe am Bildschirm nach Zeitplan laufen soll, denn Routinen bedienen den Computer nie; oder wenn du fein einstellen willst, welche Programme der Assistent benutzen darf. Dann sind die Apps von Anthropic und OpenAI die bessere Wahl.

## Schritt für Schritt: in Mochi Squad einschalten

1. **Mochi Squad installieren** und mit deinem Abo anmelden. Siehe [Herunterladen und installieren](/docs/de/install/).
2. **Die Einstellungen deines Mochi öffnen** mit einem Klick auf seinen Namen oben im Chat und **Darf den Computer bedienen (Bildschirm, Programme und Browser)** einschalten. Läuft gerade eine Sitzung, gilt die Änderung nach einem Neustart.
3. **Die zwei Erlaubnisse erteilen**, wenn macOS nach **Bedienungshilfen** und **Bildschirmaufnahme** fragt.
4. **Ausdrücklich darum bitten.** Ein harmloser erster Test: „Öffne die Rechner-App und rechne 17 mal 23 aus.“

Bei Claude wird Chrome für dich geöffnet, wenn es installiert ist; bei Codex brauchst du die ChatGPT-App für den Mac. Die aktuelle Version gibt es immer als signierten [Download für den Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Häufige Fragen

### Kann Claude meinen Mac steuern?

Ja. In der Claude-Desktop-App und in Claude Code kann Claude Bildschirmfotos machen und in den Programmen, die du freigibst, Maus und Tastatur benutzen, in den Abos Pro, Max und Ultra. Für Webseiten gibt es die Erweiterung Claude in Chrome.

### Was ist aus dem ChatGPT Agent geworden?

Auf OpenAIs Hilfeseite steht, dass der Agent-Modus nicht mehr verfügbar ist; sie verweist auf Work. Auf deinem eigenen Mac ist das Gegenstück Computer Use in der ChatGPT-Desktop-App.

### Ist Computer Use sicher?

Es ist der riskanteste Weg, einen Assistenten arbeiten zu lassen, weil er auf deinem echten Rechner handelt, dabei alles auf dem Bildschirm vor Augen hat und sich von Text auf einer Seite täuschen lassen kann. Bei einer eng umrissenen Aufgabe in einem harmlosen Programm, bei der du zusiehst, ist das Risiko klein. Es wächst schnell, sobald ein Browser mit deiner Bank oder deinen Arbeitskonten im Spiel ist.

## Quellen

Alle abgerufen am 3. Dezember 2026.

- Anthropic, Computer Use in Claude Code: https://code.claude.com/docs/en/computer-use
- Anthropic, Claude Code Desktop: https://code.claude.com/docs/en/desktop
- Anthropic Hilfe, Let Claude use your computer in Cowork: https://support.claude.com/en/articles/14128542
- Anthropic Hilfe, Getting started with Claude in Chrome: https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome
- Anthropic Hilfe, Use Claude in Chrome safely: https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
- Anthropic, Computer-Use-Werkzeug (API): https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool
- OpenAI, Computer Use in der ChatGPT-Desktop-App: https://learn.chatgpt.com/docs/computer-use
- OpenAI, Browser-Erweiterung: https://learn.chatgpt.com/docs/chrome-extension
- OpenAI, Browser: https://learn.chatgpt.com/docs/browser
- OpenAI Hilfe, ChatGPT agent: https://help.openai.com/en/articles/11752874-chatgpt-agent
- OpenAI Hilfe, ChatGPT Work and Codex: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
- Apple, Erlauben des Zugriffs von Bedienungshilfen-Apps auf deinen Mac: https://support.apple.com/de-de/guide/mac-help/mh43185/mac
- Apple, Steuern des Zugriffs auf die Bildschirm- und Audioaufnahmefunktion auf dem Mac: https://support.apple.com/de-de/guide/mac-help/mchld6aa7d23/mac
- Mochi Squad Doku, Den Computer bedienen: https://mochi-squad.com/docs/de/computer-use/
