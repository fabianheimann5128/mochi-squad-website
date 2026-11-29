---
title: Hilfe bei Problemen
summary: Was du tun kannst, wenn etwas nicht klappt. Am schnellsten findest du dein Problem über die Meldung, die du siehst.
app: 0.3.1
---

## Anmelden {#signing-in}

### Das Anmeldefenster schließt sich nicht {#the-sign-in-window-does-not-finish}

Das Fenster **Bei … anmelden** schließt sich erst von selbst, wenn das Programm die Anmeldung bestätigt hat. Falls sich der Browser nicht geöffnet hat oder du ihn geschlossen hast:

1. Klick auf **Schließen**.
2. Klick noch einmal auf **Anmelden**.
3. Zeigt das Programm einen Code an, füg ihn in das Fenster ein.

### „… wartet auf deine Anmeldung“ {#is-waiting-for-you-to-sign-in}

Das Programm des Agenten ist noch nicht angemeldet. Klick auf **Anmeldung zeigen**, melde dich im Fenster mit deinem Abo an und klick dann auf **Fertig**. Steht dort *Anmeldung nicht bestätigt*, beende die Sitzung mit **×** und schick deine Nachricht noch einmal.

### „Not logged in“ im Anmeldefenster {#not-logged-in-in-the-console}

Das Programm hat seine Anmeldung verloren, zum Beispiel weil sie abgelaufen ist oder du dich woanders abgemeldet hast. Öffne die [Einstellungen](settings.md): Unter **Agent-Programme** steht in der Zeile jetzt *installiert · mit deinem …-Abo anmelden*. Klick auf **Anmelden**.

Bei einem zusätzlichen ChatGPT-Abo meldest du dich unter **Weitere ChatGPT-Abos** neben diesem Abo neu an.

### „Claude Code ist auf diesem Mac nicht installiert“ {#claude-code-is-not-installed-on-this-mac}

Installiere das Programm und starte die Sitzung neu. In den Einstellungen öffnet **Anleitung** die Installationsseite. Mochi Squad findet das Programm an den üblichen Orten, etwa in `~/.local/bin`, `/opt/homebrew/bin` und `/usr/local/bin`.

## Eine Sitzung starten {#starting-a-session}

### „… konnte nicht starten“ {#could-not-start}

Die Sitzung wurde beendet, bevor sie arbeiten konnte. Mit **Nochmal versuchen** startest du sie neu, **Details** zeigt die letzten Zeilen des Programms. Häufige Ursachen: Das Programm braucht ein Update, oder es ist nicht angemeldet.

### „Es laufen bereits 8 Sitzungen“ {#8-sessions-are-already-running}

Gleichzeitig laufen höchstens 8 Sitzungen. Beende eine davon unter **Prozesse** in der Symbolleiste.

### „Diese Codex-Version kennt keine Berechtigungsprofile“ {#this-codex-version-does-not-know-permission-profiles}

Vor jedem Start prüft Mochi Squad, ob Codex die Sandbox durchsetzt. Aktualisiere Codex und starte die Sitzung neu.

### „Die Werkzeug-Server deiner Codex-Konfiguration ließen sich nicht lesen“ {#the-tool-servers-of-your-codex-configuration-could-not-be-read}

Führ im Terminal `codex mcp list` aus. Dann siehst du, was mit deiner Codex-Konfiguration nicht stimmt. Behebe den Fehler und starte die Sitzung neu.

### „Die Werkzeuge des Koordinators starten noch“ {#the-coordinators-tools-are-still-starting}

Warte ein paar Sekunden und schick die Nachricht noch einmal.

## Wenn die Sandbox etwas verweigert {#sandbox-refusals}

Ein Agent in der Sandbox soll manche Dinge gar nicht können. Sagt dir ein Agent, dass er etwas nicht darf:

- **Er kann keine Datei im Projekt ändern.** Seine Stufe ist **Nur lesen**. Stell ihn auf **Im Ordner ändern** um. Mehr dazu unter [Zugriffsstufen](access-levels.md).
- **`git init`, `git remote add` oder eine Änderung an `.git/config` scheitert.** Die Sandbox sperrt Git-Einstellungen und Hooks mit Absicht. Führ den Befehl selbst aus.
- **Er kann keinen Entwicklungsserver starten und keine Tests ausführen, die einen Port öffnen.** Lokale Ports sind gesperrt. Starte den Server selbst oder gib dem Agenten dafür Vollzugriff.
- **Er kann keine Datei außerhalb des Projekts lesen** oder in `~/.ssh`, `~/Library/Application Support` und ähnlichen Orten. So schützt die Sandbox deine Zugangsdaten.
- **Das Programm fragt stattdessen dich.** Im Chat erscheint eine Karte. Klick auf **Erlauben** oder **Ablehnen**.

Der Text der Ablehnung kommt von Claude Code oder Codex, nicht von Mochi Squad.

## Routinen {#routines}

### Eine Routine läuft nicht von selbst {#a-routine-does-not-run-on-its-own}

- Prüf, ob sie **Aktiv** ist.
- Der Mac muss eingeschaltet und wach sein. Ein zugeklapptes MacBook im Akkubetrieb schläft. Mehr dazu unter [Den Mac wach halten](keep-awake.md).
- Siehst du *macOS hat den Zeitplan nicht angenommen*, speichere die Routine noch einmal. Hilft das nicht, schau in `~/Library/LaunchAgents` nach.
- **Wenn ich ein Stichwort schicke** und **Über einen Start-Link** nutzen keinen Zeitplaner. Für ein Stichwort muss die App geöffnet sein, ein Link öffnet sie selbst.
- **Wenn sich ein Ordner ändert** läuft nur, wenn sich sichtbare Dateien geändert haben, und höchstens alle zwei Minuten. Beim ersten Hinschauen merkt sich die Routine nur den Stand.
- **Nur melden, wenn es etwas Neues gibt** bleibt still, wenn sich nichts geändert hat. Im Ablaufprotokoll steht dann *nichts Neues*.

### Im Ablaufprotokoll steht „übersprungen“ {#the-run-log-says-skipped}

Ein früherer Lauf dieser Routine war noch nicht fertig. Dieselbe Routine läuft nie zweimal gleichzeitig.

### Im Ablaufprotokoll steht „Fehler“ {#the-run-log-says-error}

Klick auf die Routine und lies die letzten Zeilen im Ablaufprotokoll. *Die Routine wurde nach drei Stunden gestoppt* heißt, dass sie zu lange lief. *Das Programm ist auf diesem Mac nicht installiert* heißt, dass das Programm fehlt.

### Ein Testlauf tut nichts {#a-test-run-does-nothing}

Läuft die Routine gerade nach ihrem Zeitplan, startet ein Testlauf nicht, und es erscheint auch keine Meldung dazu. Warte, bis der Lauf fertig ist.

### Ein Start-Link tut nichts {#a-start-link-does-nothing}

Ein Link mit falschem Schlüssel, eine pausierte Routine oder ein alter Link (nach **Neuer Link (der alte geht dann nicht mehr)**) bewirkt nichts, und zwar ohne Meldung. Kopier den Link noch einmal aus der Routine.

## Messenger {#messengers}

### Telegram {#telegram}

| Meldung | Was du tun kannst |
|---|---|
| *Telegram akzeptiert dieses Token nicht.* | Kopier das Token noch einmal aus BotFather. |
| *Ein anderes Programm liest diesen Bot bereits.* | Leg einen neuen Bot nur für Mochi Squad an. |
| *Telegram ist gerade nicht erreichbar.* | Prüf deine Internetverbindung. Mochi Squad versucht es weiter. |
| *Der Link gilt 15 Minuten* ist vorbei | Klick auf **Abgelaufen: neuer Link**. |
| *gerade nicht verbunden* | Klick auf **Verwalten** und dann auf **Neu verbinden**. |

Nur das Konto, das du bestätigt hast, kann dem Bot schreiben. Nachrichten von anderen Konten und aus Gruppen werden ignoriert.

### WhatsApp {#whatsapp}

| Meldung | Was du tun kannst |
|---|---|
| *WhatsApp braucht Node.js* | Installiere Node.js 20 oder neuer von nodejs.org und klick dann auf **Erneut prüfen**. |
| *Die WhatsApp-Bibliothek konnte nicht geladen werden.* | Prüf deine Internetverbindung und klick auf **Erneut versuchen**. |
| *npm konnte nicht gestartet werden.* | Installiere Node.js neu, npm ist darin enthalten. |
| Der Code ist abgelaufen | Er erneuert sich etwa jede Minute von selbst. Scann den neuesten. |

Schreib nur im Chat *Nachricht an mich selbst*. Andere Chats werden mit Absicht ignoriert.

### Keine Antwort auf dem Handy {#no-answer-on-the-phone}

- Mochi Squad muss auf deinem Mac geöffnet sein, und der Mac muss wach sein.
- Der Messenger spricht mit dem Squad-Chat eines einzigen Projekts. Prüf in den Einstellungen, was bei **Squad-Chat von** eingestellt ist.
- Nach deiner letzten Nachricht vom Handy kommen die Antworten 30 Minuten lang auch dort an.
- Der Messenger liest nur Text. Bilder und Dateien werden nicht weitergegeben.

## Den Computer bedienen {#operating-the-computer}

### Der Agent sieht den Bildschirm nicht oder kann nicht klicken {#the-agent-cannot-see-the-screen-or-click}

macOS muss Mochi Squad in den Systemeinstellungen unter Datenschutz & Sicherheit bei **Bedienungshilfen** und **Bildschirmaufnahme** erlauben. Schalte beides ein und starte die Sitzung danach neu.

### Chrome verbindet sich nicht {#chrome-does-not-connect}

In Google Chrome muss die Erweiterung Claude in Chrome installiert sein. Verbindet sie sich beim ersten Mal nicht, beende Chrome einmal und öffne es wieder.

### „Desktop-Steuerung einschalten“ schlägt fehl {#switching-on-desktop-control-fails}

Claude Code schaltet seine Desktop-Steuerung einmal pro Projekt ein. Fragt das Programm vorher, ob du dem Projektordner vertraust, hält der automatische Schritt an, denn diese Entscheidung liegt bei dir. Beantworte die Vertrauensfrage im Chat, beende dann die Sitzung und starte sie neu.

### Codex bedient den Computer nicht {#codex-does-not-operate-the-computer}

Die Computersteuerung von Codex kommt mit der ChatGPT-App für den Mac. Mochi Squad lässt sie nur eingeschaltet, wenn es die echte, signierte App in `/Applications` ist. Installiere oder aktualisiere die ChatGPT-App.

## Diktieren und Anhänge {#dictation-and-attachments}

- *Erlaube Mochi Squad … das Mikrofon und die Spracherkennung*: Schalte beides in den Systemeinstellungen unter Datenschutz & Sicherheit ein.
- *Das Sprachmodell für … wird einmalig geladen …*: Ab macOS 26 wird das Sprachmodell beim ersten Mal heruntergeladen. Warte, bis die Zeile verschwindet, und diktiere dann.
- Das Diktat erkennt die falsche Sprache: Stell in den [Einstellungen](settings.md) **Diktat** auf die Sprache, die du sprichst.
- *… schreibgeschützt, deshalb lassen sich keine Dateien anhängen*: Die Stufe des Agenten erlaubt kein Schreiben im Projekt. Deinen Text kannst du trotzdem senden.
- *… ist größer als 100 MB und wurde nicht angehängt*: Schick eine kleinere Datei oder leg sie selbst ins Projekt.

## Sonstiges {#something-else}

- *Mochi Squad konnte deine … nicht speichern*: Prüf den freien Speicherplatz und die Rechte des App-Datenordners. Mochi Squad versucht es weiter, und die Änderung bleibt erhalten, bis du die App beendest.
- *Die Liste deiner Agenten war beschädigt und wurde gesichert*: Deine Routinen sind unverändert, und Agenten, zu denen Routinen gehören, wurden wiederhergestellt. Die übrigen legst du neu an.

Kommst du trotzdem nicht weiter? [Melde einen Fehler](feedback.md).
