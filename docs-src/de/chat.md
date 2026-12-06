---
title: Chat
summary: Sprich mit deinem Mochi, sieh dir die Dateien an, die er nennt, schau seinen Helfern bei der Arbeit zu und beantworte Fragen mit einem Klick.
app: 0.6.0
---

## Deinem Mochi schreiben {#write-to-an-agent}

Das Fenster zeigt einen Chat: den deines Mochi. Schreib in **Nachricht an …** und drück <kbd>⌘↩</kbd> oder den Senden-Knopf. Ist gerade keine Sitzung offen, startet deine Nachricht eine, und dein Mochi macht in seinem letzten Chat weiter. Der Mochi oben in der Symbolleiste (<kbd>⌘1</kbd>) bringt dich von überall hierher zurück.

Dasselbe gilt im Chat eines Helfers oder eines festen Agenten, den du über **Werkzeuge › Helfer und Chats** öffnest.

Deine Nachricht steht sofort im Chat. Darunter siehst du, wie weit sie ist:

- *Wartet, bis … frei ist*: Das Programm des Agenten kann gerade keine Eingabe annehmen, etwa während es startet. Mochi Squad versucht es jede Sekunde neu, und die Reihenfolge deiner Nachrichten bleibt erhalten.
- *Wird übergeben …*: Die Nachricht wird gerade in die Sitzung eingegeben.
- *Zugestellt*: Die Nachricht wurde wirklich an die Sitzung übergeben.
- *Nicht zugestellt: Die Sitzung wurde beendet*, *Nicht zugestellt: Mochi Squad wurde vorher beendet* oder *Nicht zugestellt: … läuft inzwischen in einer anderen Sitzung, darum wurde sie dort nicht übergeben*, daneben **Erneut senden** und **Entfernen**. Eine Nachricht geht nie an eine andere Sitzung als die, für die du sie geschrieben hast.

Hat der Agent sie gelesen, steht klein *Gelesen um …* unter deiner Nachricht; *Eingereiht um …* heißt, dass das Programm sie nur in die Warteschlange gestellt hat, weil es beschäftigt war. Was du geschrieben, aber nicht abgeschickt hast, und angehängte Dateien bleiben stehen, wenn du einen anderen Chat öffnest.

Bei einem neuen Auftrag bestätigt dein Mochi zuerst in einem Satz, was er tut, und bei längerer Arbeit gibt er kurze Zwischenstände. Routinen bleiben still.

Die Antworten des Agenten stehen wie eine Seite auf dem Hintergrund; nur deine eigenen Nachrichten haben eine Sprechblase. Markdown-Tabellen erscheinen als echte Tabellen und lassen sich seitlich scrollen, wenn sie breit sind.

## Dateien im Chat {#files-in-the-chat}

Nennt eine Antwort eine Datei, zeigt der Chat sie unter der Nachricht: Bilder als Vorschaubild, das sich groß öffnet, Videos und Audio mit einem Player, die erste Seite eines PDFs, die ersten Zeilen einer CSV-, TSV- oder Excel-Tabelle und die ersten Zeilen von Text und Code. Jede Datei hat **Übersicht** (auch mit der Leertaste), **Im Finder zeigen**, **Auf dem Whiteboard öffnen** (siehe [Whiteboard](whiteboard.md)) und bei gewöhnlichen Dokumenten und Medien **Mit Standard-App öffnen**.

- Gezeigt werden nur Dateien, die es gibt, und nur aus dem Ordner des Squads oder dem eigenen Sitzungsordner des Agenten. Nichts aus anderen Squads, aus Mochi Memory, deinem Obsidian-Vault oder geschützten Ordnern wie `.ssh`, `.claude` oder `.codex`.
- Große Dateien, Dateien auf einem Netzlaufwerk und Cloud-Dateien, die nicht geladen sind, bekommen **Vorschau laden** statt einer eigenen Vorschau.
- Apps, Skripte, Webseiten und Links werden nie mit einem Klick geöffnet.

## Dem Agenten bei der Arbeit zusehen {#live-steps}

Während ein Agent arbeitet, steht statt der drei Punkte ein Block *… arbeitet …* im Chat. Er zeigt seine letzten drei Schritte in Klartext, etwa *liest BRIEFING.md*, *sucht im Web: …* oder *führt Befehl aus: …*. Mit **Alle · N** klappst du die ganze Liste auf. Schlüssel, Tokens und Passwörter in einem Schritt erscheinen als •••.

Ist die Antwort da, bleibt darunter eine zugeklappte Zusammenfassung *N Schritte*; ein Klick zeigt, was der Agent getan hat. Neue Antworten erscheinen etwa eine Zehntelsekunde, nachdem das Programm sie geschrieben hat.

## Helfer im Chat {#helpers}

Für größere Arbeit startet dein Mochi [Helfer](helpers.md).

- Solange ein Helfer arbeitet, steht er als Zeile unter dem Chat: sein Mochi, Name und Rolle und was er gerade tut. Ein Klick auf die Zeile öffnet den Chat des Helfers.
- Was dein Mochi einem Helfer aufgetragen hat und was der Helfer berichtet hat, ist je eine eingeklappte Zeile (*Auftrag von …*, *… hat berichtet*) mit den ersten Worten. Mit einem Klick liest du alles.
- Dein Mochi prüft jeden Bericht und sagt dir das Ergebnis in eigenen Worten.

## Fragen beantworten {#answering-questions}

Claude Code und Codex fragen manchmal nach, bevor sie etwas tun. Mochi Squad zeigt die Frage im Chat.

Alltägliche Schritte (lesen, ein Befehl im geschützten Arbeitsbereich, ein Blick ins Web) fragen in einer ruhigen Zeile mit **Erlauben** und **Nein**; **Details** zeigt den Wortlaut des Programms. Dateien löschen, Administratorrechte und Änderungen außerhalb des Squads behalten die volle Karte:

- ***… braucht deine Erlaubnis***: Lies, was geplant ist, und klick dann auf **Erlauben** oder **Ablehnen**. Manche Fragen bieten mehr an, etwa **Erlauben und nicht mehr fragen** oder **Für diese Sitzung immer erlauben**. Darunter steht klein der Wortlaut des Programms.
- ***… hat eine Rückfrage***: Wähl eine der Antworten.
- ***Das Programm von … zeigt einen Hinweis***: Klick auf **Weiter**.

Bevor eine Antwort rausgeht, prüft Mochi Squad, ob das Programm noch dieselbe Frage zeigt. Hat sie sich geändert, wird nichts gesendet.

Die Frage eines Helfers erscheint im Chat deines Mochi, du beantwortest sie also dort. Ist gerade ein anderer Chat oder eine Seite offen, sagt ein Hinweis oben im Fenster, wer auf dein OK wartet.

## Das Programm hinter dem Chat {#the-console}

Jede Sitzung läuft im echten Programm, also in Claude Code oder Codex. Du siehst es nicht und brauchst es auch nicht: Anmeldung, Rückfragen und Fehler erscheinen alle im Chat. Den Schalter zwischen **Chat** und **Programmausgabe** aus früheren Versionen gibt es nicht mehr.

Wartet ein Programm auf deine Anmeldung, öffnet Mochi Squad dafür ein eigenes Fenster; **Programmausgabe zeigen** zeigt dort, was das Programm selbst schreibt. Mehr dazu unter [Anmelden](sign-in.md).

## Laufende Aufgaben {#running-tasks}

**Laufende Aufgaben** in der Leiste links (die Pulslinie, mit der Zahl der offenen Sitzungen) öffnet eine Seite mit jeder offenen Sitzung aller Squads: wer woran arbeitet (*Legt los …*, der letzte Schritt, *Wartet auf deine Antwort auf eine Frage*, *Fertig*), wie lange sie schon läuft, **Chat öffnen** oder **Antworten** und einen Stopp-Knopf (**… anhalten**). Hältst du eine Sitzung an, bleibt der Chatverlauf erhalten; mit der nächsten Nachricht geht es weiter. Eine beendete Sitzung nimmst du mit **×** (**Aus der Liste nehmen**) von der Liste. Der Mochi oben in der Symbolleiste oder das **×** oben (**Zurück zum Chat**) bringt dich zurück in deinen Chat.

Gleichzeitig laufen höchstens 8 Sitzungen.

Änderst du einen Agenten, während seine Sitzung läuft, steht im Chat *Du hast Mira geändert. Die laufende Sitzung arbeitet noch mit den alten Einstellungen.* mit **Agent neu starten**.

## Frühere Chats {#earlier-chats}

- Mit **Frühere Nachrichten laden** oben in einem Chat siehst du ältere Nachrichten.
- Unter **Weitere Chats** in **Werkzeuge › Helfer und Chats** liegen ältere Gespräche: Chats, die du [aufgeräumt](tidy-up.md) hast, ältere Chats eines Agenten (jeder Agent behält seine letzten 8 in seinem eigenen Chat), Chats von entfernten Agenten und Chats, die du außerhalb von Mochi Squad in Claude Code oder Codex geführt hast. Diese kannst du hier nur lesen.

## Beenden mit offenen Sitzungen {#quitting-with-open-sessions}

Wenn du die App beendest, während noch Sitzungen offen sind, fragt Mochi Squad nach:

- **Im Hintergrund weiterlaufen**: Die App bleibt geöffnet und wird nur ausgeblendet. Offene Sitzungen arbeiten weiter, auch die mit Vollzugriff. Über das Symbol im Dock holst du die App zurück.
- **Beenden**: Die Sitzungen werden geschlossen, die Chatverläufe bleiben erhalten.
