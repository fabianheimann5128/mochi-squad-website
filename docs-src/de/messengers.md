---
title: Telegram und WhatsApp
summary: Schreib deinem Mochi vom Handy aus. Er erledigt die Arbeit auf deinem Mac, holt sich bei Bedarf Helfer und antwortet dir im Messenger.
app: 0.7.0
---

## So funktioniert es {#how-it-works}

Beide richtest du in den [Einstellungen](settings.md) unter **Handy & Messenger** ein, neben der [iPhone-App](iphone-app.md). Ein Messenger verbindet dein Handy mit dem Squad-Chat eines Squads. Du sprichst dabei nur mit deinem Mochi; er startet Helfer und erreicht deine Agenten für dich. Das Ergebnis kommt aufs Handy zurück, auch wenn ein Helfer die Arbeit gemacht hat.

- Auf dein Handy kommen nur die Antworten deines Mochi und die Hinweise der App. Was Helfer und Agenten schreiben, bleibt in der App.
- Nach deiner letzten Nachricht vom Handy folgen dir die Antworten noch 30 Minuten lang dorthin.
- Auch Ergebnisse von Routinen, Warnungen zu deinem Abo und [Starts per Stichwort](routines.md#keyword) landen auf deinem Handy.
- Hast du mehrere Squads, wählst du unter **Squad-Chat von** aus, welcher gemeint ist.
- Außer Text kannst du Sprachnachrichten, Fotos und Dateien schicken. Mehr dazu unter [Sprachnachrichten, Fotos und Dateien](#voice-photos-files).

Für beide muss Mochi Squad auf deinem Mac geöffnet sein, und der Mac darf nicht schlafen. Solange die App geschlossen ist, wird nichts beantwortet. Eine Routine, die in dieser Zeit fertig wurde, meldet sich beim nächsten Start auf deinem Handy (siehe [Wohin die Ergebnisse gehen](routines.md#where-results-go)). Eine WhatsApp-Nachricht, die du in dieser Zeit geschrieben hast, wird später nicht mehr weitergegeben; schreib sie noch einmal.

## Sprachnachrichten, Fotos und Dateien {#voice-photos-files}

- **Sprachnachrichten** werden auf deinem Mac zu Text und gehen wie eine geschriebene Nachricht an deinen Mochi.
- **Fotos und Dateien**, die du schickst, landen in den Anhängen des Squads, wo seine Agenten sie lesen können. Telegram nimmt Dateien bis 20 MB, WhatsApp bis 25 MB.
- **Dateien aus einer Antwort:** Nennt die Antwort deines Mochi Dateien aus dem Squad-Ordner, bietet Telegram sie als Knöpfe an (*Willst du die Datei aufs Handy?*); bei WhatsApp antwortest du *Datei*, um sie zu bekommen. Ein Angebot gilt einmal und höchstens 12 Stunden, und nur für die Datei, wie sie beim Anbieten war.

## Rückfragen auf dem Handy {#questions}

Alltägliche Rückfragen deines Mochi und seiner Helfer, also solche mit einem klaren *Erlauben* und *Nein*, kommen auch in den Messenger, aus dem du in den letzten 30 Minuten geschrieben hast: bei Telegram mit den Knöpfen **Erlauben** und **Nein**, bei WhatsApp als Nachricht, die du mit *1* (erlauben) oder *2* (nein) beantwortest. WhatsApp stellt immer nur eine Frage; die nächste kommt, sobald sie beantwortet ist. Deine Antwort zählt nur, wenn die Frage noch dieselbe ist.

## Telegram {#telegram}

Für Telegram brauchst du einen Bot, den du selbst anlegst. Das ist die offizielle Bot-Schnittstelle von Telegram.

1. Klick in den Einstellungen neben Telegram auf **Einrichten**.
2. Klick auf **BotFather öffnen** und schick dort `/newbot`. Den Namen deines Bots darfst du frei wählen.
3. BotFather antwortet dir mit einem Token. Füg ihn bei **Bot-Token** ein; die ganze Antwort funktioniert auch. Klick dann auf **Verbinden**.
4. Scanne den Code mit deinem Handy oder öffne den Link auf diesem Mac. Der Link gilt 15 Minuten.
5. Drück im Chat mit deinem Bot auf **Start**.
6. Das Fenster zeigt jetzt dein Konto. Klick auf **Ja, verknüpfen**.

Ab jetzt erreicht nur dieses Konto deinen Mochi. Nachrichten von allen anderen und aus Gruppen werden ignoriert und bekommen keine Antwort.

Der Token liegt im Schlüsselbund deines Macs. Mochi Squad fragt selbst bei Telegram nach neuen Nachrichten; es gibt keinen Server und keine öffentliche Adresse.

So entfernst du Telegram wieder: **Verwalten** › **Telegram entfernen**. Der Token wird dabei aus dem Schlüsselbund gelöscht. Der Bot selbst bleibt bei Telegram bestehen; löschen kannst du ihn im BotFather.

## WhatsApp {#whatsapp}

WhatsApp verknüpft diesen Mac wie WhatsApp Web als Gerät deines eigenen Kontos und nutzt nur deinen Chat *Nachricht an mich selbst*. Alle anderen Chats werden weder gelesen noch gespeichert.

> [!WARNING]
> Für private Konten bietet WhatsApp dafür keinen offiziellen Weg. Mochi Squad verbindet sich deshalb über eine inoffizielle Bibliothek ([Baileys](https://github.com/WhiskeySockets/Baileys)). Die Nutzungsbedingungen von WhatsApp erlauben das nicht, und es besteht ein kleines Risiko, dass WhatsApp eine Nummer deswegen sperrt.

Du brauchst [Node.js](https://nodejs.org) in Version 20 oder neuer.

1. Klick in den Einstellungen neben WhatsApp auf **Einrichten**.
2. Klick auf **WhatsApp verbinden**. Beim ersten Mal wird die Bibliothek einmalig heruntergeladen.
3. Öffne auf dem Handy WhatsApp › **Einstellungen** › **Verknüpfte Geräte** › **Gerät hinzufügen**.
4. Scanne den Code. Er erneuert sich etwa jede Minute.
5. Öffne den Chat *Nachricht an mich selbst* (deine eigene Nummer oben in der Chatliste) und schreib dort.

So entfernst du WhatsApp wieder: **Verwalten** › **WhatsApp trennen**. Dieser Mac verschwindet dann aus deinen verknüpften Geräten, und die gespeicherte Sitzung wird gelöscht.

## Halte dein Handy gesperrt {#keep-your-phone-locked}

Wer dein entsperrtes Handy in der Hand hat oder dein Telegram- oder WhatsApp-Konto kontrolliert, kann deinem Mochi Aufgaben geben, und zwar mit allem, was dein Mochi darf. Denk daran, wenn du seine [Zugriffsstufe](access-levels.md) wählst.

Klappt die Verbindung nicht? Schau unter [Fehlerbehebung](troubleshooting.md#messengers) nach.
