---
title: Dein Mochi und seine Werkzeuge
summary: Was dein Mochi mit seinen eingebauten Werkzeugen sehen und tun kann, wie er Helfer startet, Einstellungen vorschlägt und die App erklärt, und wo seine Grenzen liegen.
app: 0.5.0
---

## Seine Werkzeuge {#its-tools}

Dein Mochi (im Code und in früheren Versionen: der Koordinator) spricht über einen kleinen Tool-Server auf deinem Mac mit Mochi Squad. Er hat vierzehn Werkzeuge:

| Werkzeug | Was es tut |
|---|---|
| `list_projects` | Listet die Ordner in Mochi Squad auf. |
| `overview` | Zeigt jeden Ordner: Helfer und Agenten, woran sie arbeiten, offene Sitzungen, Routinen und die letzten Läufe der Routinen. Nur lesend. |
| `start_helper` | Startet einen Helfer für eine Arbeit oder schickt einen Helfer dieser Rolle noch einmal los. Mehr dazu unter [Helfer](helpers.md). |
| `list_agents` | Listet die Helfer und festen Agenten eines Ordners auf. |
| `start_named_agent` | Gibt einem festen Agenten eine Aufgabe. Dabei setzt es die offene Sitzung des Agenten fort oder startet eine neue. |
| `list_models` | Listet die Modelle auf, mit denen ein Helfer oder Agent laufen kann, je Programm. |
| `create_agent` | Legt einen festen Agenten mit Name, Rolle, Aufgaben, Modell und Zugriffsstufe an, nur wenn du ausdrücklich darum bittest. |
| `list_jobs` | Listet die laufenden Sitzungen aller Ordner und ihren Zustand auf. |
| `list_chats` | Listet die gespeicherten Chats eines Ordners auf. |
| `read_chat` | Liest die letzten Nachrichten eines gespeicherten Chats. |
| `show_in_app` | Öffnet eine Stelle in der App, während er sie erklärt: Einstellungen, Skills, Mochi Memory, Beobachter, Verbundene Dienste, Marketplace, Laufende Aufgaben, die Dokumentation oder die Tour. Es ändert selbst nichts. |
| `open_whiteboard` | Öffnet neben dem Chat ein neues Whiteboard und zeichnet darauf, während ihr redet. Mehr dazu unter [Whiteboard](whiteboard.md). |
| `propose_setting` | Schlägt eine Änderung an einer Einstellung als Karte vor. Mehr dazu unter [Vorgeschlagene Einstellungen](#suggested-settings). |
| `propose_watcher` | Schlägt einen Beobachter als Karte vor. Mehr dazu unter [Beobachter](watchers.md). |

Außer diesem lädt dein Mochi keine weiteren Tool-Server. Dienste, die du verbunden hast, etwa einen Kalender oder E-Mail, nutzt deshalb ein Helfer und nicht dein Mochi selbst.

## Was du ihn fragen kannst {#what-you-can-ask-it}

- *Was läuft gerade?*
- *Bau die Landingpage für das Frühjahrsangebot und sag mir Bescheid, wenn sie fertig ist.*
- *Was hat die Morgen-Routine gefunden?*
- *Lies den Chat von gestern und fass ihn zusammen.*
- *Wo schalte ich das Diktat über Apples Server aus?*

## Grenzen {#limits}

- Aufträge und Berichte, die weitergereicht werden, ohne dass du etwas geschrieben hast, pausieren nach 40 innerhalb einer halben Stunde. Jede Nachricht von dir startet die Zählung neu. Du liest dann *Kurze Pause: …*; schreib irgendetwas oder klick auf **Weiterarbeiten lassen**, und es geht weiter.
- Höchstens vier Helfer eines Ordners arbeiten gleichzeitig, und insgesamt laufen höchstens 8 Sitzungen.
- Einem festen Agenten mit Vollzugriff oder Computerbedienung kann er nur dann eine Aufgabe geben, wenn er selbst dasselbe darf. Sonst bittet er dich, diesem Agenten direkt zu schreiben.
- Was er in Dateien tun darf, richtet sich nach seiner eigenen [Zugriffsstufe](access-levels.md). Ein neuer Mochi arbeitet in seinem Ordner; einer, den du schon hattest, behält seine Rechte.

## Feste Agenten auf Wunsch {#creating-agents}

Helfer startet dein Mochi von selbst. Einen festen Agenten legt er nur an, wenn du ausdrücklich darum bittest, zum Beispiel *Leg eine feste Texterin namens Lena an, die mit Sonnet arbeitet.* Was unklar ist (Name, Rolle, Modell), fragt er nach, dann legt er den Agenten an.

- Der neue Agent bekommt **Nur anschauen** oder **Im Squad-Ordner arbeiten**. Bittest du um Vollzugriff, beantragt dein Mochi ihn, und der Agent arbeitet mit **Im Squad-Ordner arbeiten**, bis du in der App auf **Vollzugriff geben** klickst. Mehr dazu unter [Vollzugriff ohne Rückfragen](access-levels.md#full-access-without-questions).
- Den Computer bedienen darf ein Agent nur, wenn du das selbst in seinen Einstellungen einschaltest.

Mehr dazu unter [Feste Agenten](agents.md).

## Vorgeschlagene Einstellungen {#suggested-settings}

Bitte deinen Mochi, eine Einstellung zu ändern, oder er schlägt selbst eine vor, wenn sie klar hilft. Eine Karte *Vorschlag: Einstellung ändern* zeigt, was sich ändert, formuliert von der App (zum Beispiel *Modell von Nora: Opus 5.5 → Sonnet 5.5*), die Begründung deines Mochi und **Übernehmen** und **Nein**. Vor **Übernehmen** ändert sich nichts, und auch dann nur, wenn die Einstellung noch den Wert hat, den die Karte zeigte.

| Für die App | Für deinen Mochi oder einen festen Agenten |
|---|---|
| Sprache der App, Sprache fürs Diktat, Diktat über Apples Server, den Mac wach halten, solange die App offen ist, was passiert, wenn ein Abo aufgebraucht ist | Anbieter, Modell, Denktiefe, Rechte (**Nur anschauen** oder **Im Squad-Ordner arbeiten**), Job, Aufgaben und Charakter |

- Vollzugriff und Computer bedienen schlägt er nie vor; das bleibt deine eigene Entscheidung.
- Ein neuer Text für die Aufgaben eines Agenten steht vollständig da, **Bisheriger Text** klappst du auf.
- Die Karte erreicht auch die [iPhone-App](iphone-app.md), Telegram und WhatsApp. Über Rechte, Anbieter und neue Aufgaben entscheidest du in der App, nicht mit einer schnellen Antwort vom Sperrbildschirm.

## Fragen zu Mochi Squad {#questions-about-mochi-squad}

Dein Mochi kann eine Anleitung zur App lesen. Frag ihn, wo eine Einstellung ist, wie etwas funktioniert oder was du versuchen kannst, wenn etwas nicht klappt, und er antwortet in einfachen Worten mit den Bezeichnungen, die die App zeigt. Er schlägt vor; er behauptet nicht, eine Einstellung geändert zu haben. Er kann dir die passende Stelle öffnen, während er sie erklärt (`show_in_app`).

## Mochi schaut von selbst nach {#mochi-looks-after-your-squads}

Schalte in den Einstellungen unter **Dieser Mac** die Option **Mochi schaut von selbst nach dem Squad** ein. Alle 15 Minuten prüft Mochi dann ohne KI, ob etwas passiert ist: Eine Routine ist fehlgeschlagen, ein Helfer hängt, eine Frage wartet seit einer Stunde, im Ordner hat sich etwas geändert. Nur dann schaut dein Mochi hin, und er schlägt nur vor: Eine Karte *… hat eine Idee* bietet **Mach**, **Später** und **Nein**, in der App und auf dem [iPhone](iphone-app.md). Es passiert nichts, bis du Ja sagst.

Von 22 bis 7 Uhr ist Ruhe, es gibt höchstens 3 Vorschläge am Tag, und ab 80 % Abo-Verbrauch pausiert Mochi. Solange sich nichts ändert, verbraucht die Prüfung nichts von deinem Abo.

## Vom Handy aus {#from-your-phone}

Eine Nachricht aus der [iPhone-App](iphone-app.md), aus [Telegram oder WhatsApp](messengers.md) erreicht deinen Mochi und sonst niemanden, und zwar mit den Rechten, die du ihm gegeben hast. Das Ergebnis kommt aufs Handy zurück, auch wenn ein Helfer die Arbeit gemacht hat. Wer dein entsperrtes Handy hat, kann deinem Mochi Aufgaben geben, also wähl seine Zugriffsstufe mit Bedacht.

## Sicherheit {#security}

Jede Sitzung deines Mochi bekommt ihren eigenen Schlüssel für den Tool-Server. Er wird beim Start der Sitzung erzeugt und an ihrem Ende wieder entzogen. Der Server lauscht nur auf deinem Mac und lehnt Anfragen aus einem Browser ab. Nur eine laufende Sitzung deines Mochi kann Helfer starten. Einzelheiten findest du unter [Sicherheit](security.md).
