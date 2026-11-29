---
title: Was ist neu
summary: Was sich in jeder Version von Mochi Squad geändert hat. Die veröffentlichten Versionen entsprechen der Liste unter Was ist neu? in der App; der Teil In Entwicklung folgt dem Entwicklungszweig.
app: 0.2.1
---

## In Entwicklung {#in-development}

Noch in keinem Download enthalten, sondern auf dem Branch `iphone-app`. Mehr dazu unter [In Entwicklung](in-development.md).

- **Mochi auf dem iPhone.** Per QR-Code koppeln, mit deinem Koordinator schreiben, Rückfragen deiner Agenten beantworten, einen Auftrag als Routine speichern und deinen Squad im Widget und in einer Live-Aktivität sehen.
- **Rechtsklick auf einen Agenten.** Neuer Chat, Bearbeiten, als Routine einplanen, in eine Gruppe stecken, sein Wissen an einen Kollegen weitergeben, stoppen oder archivieren.
- **Gruppen im Squad.** Die Mitglieder wissen, woran die anderen zuletzt gearbeitet haben, und `@group` im Squad-Chat erreicht alle.
- **Archiv.** Archivierte Agenten und ihre Routinen ruhen, bis du sie zurückholst.
- **Mochi Memory in Obsidian.** „Mit Obsidian verbinden“ findet deinen Obsidian-Notizordner (Vault), und ein Schalter lässt Agenten deine anderen Notizen lesen, nur lesen.
- **Weiterarbeiten, wenn ein Abo aufgebraucht ist.** Ein Agent am Limit kann mit einem anderen Abo von dir weitermachen, das dann den Chat im Wortlaut bekommt, auch beim anderen Anbieter. Von selbst wechselt er nur innerhalb desselben Programms; ein Wechsel zum anderen Programm wird immer vorher gefragt; [was dabei wohin geht](in-development.md#go-on-when-a-plan-is-used-up).
- **Vollzugriff ohne Startfragen.** Start- und Freigabefragen übernimmt die App. Vor kostenpflichtigen Aktionen soll der Agent dich fragen. Echte Auswahlfragen bleiben bei dir. Der Koordinator kann Vollzugriff anfragen, und du bestätigst.
- **Codex-Modelle direkt nach der Anmeldung**, mehrere Claude-Abos, Mochi schaut nach deinen Squads, Agenten aus dem Chat anlegen und überall das Wort *Squad*.

## 0.2.1 {#021}

Noch kein Download: Du baust diese Version selbst aus dem Quellcode auf `main`. Der aktuelle Download ist 0.2.0.

- **Lange Chats aufräumen.** „Zusammenfassen und frisch weitermachen“ im Kontext-Tab schreibt eine kurze Zusammenfassung und macht in einem frischen Chat weiter; wird vorgeschlagen, sobald der Kontext voll wird.
- **Routinen vom Handy oder per Link starten.** Schick ein Stichwort wie #report per Telegram oder WhatsApp, oder öffne den Start-Link einer Routine aus Kurzbefehlen, Raycast oder einem Skript; mitgeschickter Text geht als Auftrag mit.
- **Klare Worte zu den Abos.** Die README erklärt, was Anthropic und OpenAI dazu sagen, das eigene Abo mit Mochi Squad zu nutzen.
- **Mochi Memory.** Deine Agenten merken sich Bleibendes über dich und deine Projekte und wissen es ab ihrem nächsten Start. Es sind schlichte Notizen, die du in der App korrigierst oder in Obsidian öffnest.
- **Abo-Verbrauch auf einen Blick.** Ein Anzeiger in der linken Leiste zeigt, wie viel von deinen Claude- und ChatGPT-Abos verbraucht ist; bei 80 % und 95 % bekommst du eine Warnung, auch aufs Handy.
- **Routinen, die sich nur melden, wenn es zählt.** Sie laufen alle paar Stunden oder wenn sich ein Ordner ändert, melden das Ergebnis als Mitteilung und per Telegram oder WhatsApp und bleiben still, wenn es nichts Neues gibt.
- **Der Mac bleibt wach**, solange Agenten arbeiten; eine Einstellung hält ihn dauerhaft wach, für einen Mac, auf dem dein Squad läuft.
- **Kontext und Mac auf einen Blick.** Ein Ringdiagramm zeigt, was den Kontext eines Agenten füllt; der Computer-Tab zeigt Prozessor, Speicher und Temperatur live.
- **Skills verknüpfen sich selbst.** Jeder Skill, den du in Claude Code oder Codex hast, ist ab dem ersten Start da und bleibt aktuell; neue oder geänderte Skills erscheinen von allein.
- **Skills-Fenster aufgeräumt.** Suche, Filter nach Herkunft, eine Zeile pro Skill und ein Menü, um ihn im Finder zu zeigen oder wegzulassen.
- **Genaue Modelle.** Claude-Agenten können Fable 5.2, Opus 5.5, Sonnet 5.5 oder Haiku 5.5 nutzen; Codex-Modelle tragen ihre echten Namen.
- **Lange Spracheingabe.** Wer lange spricht, verliert die ersten Sätze nicht mehr.
- **Ruhigere Chatliste.** Uhrzeiten brechen nicht mehr um, und eine Rolle, die nur den Namen wiederholt, entfällt.

## 0.2.0 {#020}

- **Laden und los.** Mochi Squad gibt es als signiertes Disk-Image für Macs mit Apple-Chip und Intel; in „Programme“ ziehen und öffnen.
- **Updates eingebaut.** Die App sucht einmal am Tag nach neuen Versionen und installiert sie nach Rückfrage; „Nach Updates suchen …“ steht im App-Menü.
- **Einrichtung ohne Terminal.** Fehlen Apples Befehlszeilenwerkzeuge, installiert ein Klick sie, und die Einrichtung macht von selbst weiter.
- **Englisch zuerst.** Englisch ist jetzt die Hauptsprache; Deutsch wählst du bei der Einrichtung und in den Einstellungen.
- **Agenten sprechen deine Sprache.** Sie antworten in der Sprache, in der du ihnen schreibst, egal wie die Oberfläche eingestellt ist.
- **Telegram.** Schreib vom Handy mit deinem Koordinator, über deinen eigenen Bot.
- **WhatsApp.** Schreib mit deinem Koordinator über den Chat „Nachricht an mich selbst“ (inoffizielle Anbindung, siehe den Hinweis bei der Einrichtung).
- **Neue Symbolleiste.** Neuer Agent, Prozesse, Konnektoren, Was ist neu, Feedback und Einstellungen sitzen in einer Leiste links.
- **Chats lesen sich besser.** Listen mit sauberem Einzug, hervorgehobene Dateinamen, kürzere Zeilen.
- **Skills.** Bring deinen Agenten bei, wie du etwas haben willst: Skills, die schon auf deinem Mac liegen, mit einem Klick übernehmen oder einen Ordner oder eine .zip hineinziehen. Sie funktionieren für Claude- und Codex-Agenten.
- **Der ganze Computer.** Mit „Computer bedienen“ übernehmen Claude-Agenten jetzt den Bildschirm in jedem Programm, nicht nur in Chrome; einmalige Hinweise des Clients lassen eine Sitzung nicht mehr warten.
- **Koordinator mit Codex.** Der Koordinator kann auch mit Codex laufen, ein Abo genügt also.
- **Verlässliche Routinen.** Probleme mit dem Zeitplan werden angezeigt, eine Routine läuft nie zweimal gleichzeitig, und Codex-Läufe erscheinen im Chat des Agenten.
- **Korrekturen aus einer unabhängigen Prüfung.** Viele Verbesserungen bei Rechten, Datensicherheit und Zuverlässigkeit (siehe SECURITY.md).

## 0.1.0 {#010}

- Geführtes Anlegen von Agenten: Name, Job, Aufgabe, Verhalten, Anbieter und Modell, Zugriff
- Eigene Mochi-Figuren mit Ohren, Mützen, Augen und Extras
- Drei Zugriffsstufen je Agent: Nur lesen, Im Projekt ändern, Vollzugriff
- Computer bedienen: Codex steuert Programme und den Browser, Claude den Chrome-Browser
- Mehrere ChatGPT-Abos, je Agent wählbar
- Bilder und Dateien anhängen, mit Vorschau im Chat
- Nachrichten diktieren, mit Pegelanzeige
- Squad-Chat: Ohne Erwähnung antwortet der Koordinator, @all spricht alle an
- Modell und Zugriff direkt in der Infospalte umstellen, die Sitzung per Klick neu starten
- Beim Schließen können Agenten im Hintergrund weiterlaufen
- Routinen mit Testlauf und Ablaufprotokoll

Quellen: [CHANGELOG.md auf main](https://github.com/fabianheimann5128/mochi-squad/blob/main/CHANGELOG.md) für 0.2.1 und älter; der Teil In Entwicklung folgt der [CHANGELOG.md im Zweig iphone-app](https://github.com/fabianheimann5128/mochi-squad/blob/iphone-app/CHANGELOG.md).
