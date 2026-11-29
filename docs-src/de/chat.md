---
title: Chat und Konsole
summary: Sprich mit einem Agenten, beantworte seine Fragen mit einem Klick und schau dir das echte Programm hinter dem Chat an, wann immer du willst.
app: 0.3.0
---

## Einem Agenten schreiben {#write-to-an-agent}

Klick in der Chatliste auf einen Agenten, schreib in **Nachricht an …** und drück <kbd>⌘↩</kbd> oder den Senden-Knopf. Ist gerade keine Sitzung offen, startet deine Nachricht eine, und der Agent macht in seinem letzten Chat weiter.

Während ein Agent arbeitet, steht in der Chatliste *schreibt …* unter seinem Namen, und an seinem Mochi erscheint ein Punkt. Startet er noch oder wartet er auf eine Antwort, bleibt dein Text im Eingabefeld stehen, bis er ihn annehmen kann.

## Fragen beantworten {#answering-questions}

Claude Code und Codex fragen manchmal nach, bevor sie etwas tun. Mochi Squad zeigt die Frage als Karte im Chat:

- ***… braucht deine Erlaubnis***: Lies, was geplant ist, und klick dann auf **Erlauben** oder **Ablehnen**. Manche Fragen bieten mehr an, etwa **Erlauben und nicht mehr fragen** oder **Für diese Sitzung immer erlauben**. Darunter steht klein der Wortlaut des Programms.
- ***… hat eine Rückfrage***: Wähl eine der Antworten.
- ***Das Programm von … zeigt einen Hinweis***: Klick auf **Weiter**.

Mit **View in the console** siehst du die Frage im echten Programm. Bevor eine Antwort rausgeht, prüft Mochi Squad, ob das Programm noch dieselbe Frage zeigt. Hat sie sich geändert, wird nichts gesendet.

Wartet ein Agent auf dich, steht in der Chatliste *✋ braucht deine Antwort*.

## Die Konsole {#the-console}

Jede Sitzung läuft im echten Programm, also in Claude Code oder Codex. Um es zu sehen, wechselst du oben im Chat zwischen **Chat** und **Konsole**. Auch in der Konsole kannst du tippen, zum Beispiel um dich anzumelden.

## Eine Sitzung beenden {#end-a-session}

Klick oben im Chat auf **×** (**Sitzung beenden**). Der Chatverlauf bleibt erhalten, und mit deiner nächsten Nachricht wacht der Agent wieder auf.

Alle offenen Sitzungen aller Projekte findest du unter **Prozesse** in der Symbolleiste. Gleichzeitig laufen höchstens 8 Sitzungen.

## Frühere Chats {#earlier-chats}

- Mit **Frühere Nachrichten laden** oben in einem Chat siehst du ältere Nachrichten.
- Unter **Weitere Chats** ganz unten in der Chatliste liegen ältere Gespräche: Chats, die du [aufgeräumt](tidy-up.md) hast, ältere Chats eines Agenten (jeder Agent behält seine letzten 8 in seinem eigenen Chat), Chats von entfernten Agenten und Chats, die du außerhalb von Mochi Squad in Claude Code oder Codex geführt hast. Diese kannst du hier nur lesen.
- Mit der Lupe oben in der Chatliste suchst du nach Agenten und Chats.

## Beenden mit offenen Sitzungen {#quitting-with-open-sessions}

Wenn du die App beendest, während noch Sitzungen offen sind, fragt Mochi Squad nach:

- **Im Hintergrund weiterlaufen**: Die App bleibt geöffnet und wird nur ausgeblendet. Offene Sitzungen arbeiten weiter, auch die mit Vollzugriff. Über das Symbol im Dock holst du die App zurück.
- **Beenden**: Die Sitzungen werden geschlossen, die Chatverläufe bleiben erhalten.
