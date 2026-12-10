---
title: "Claude Code vom Handy steuern: alle Wege im Vergleich"
description: "Claude Code vom Handy nutzen: Remote Control, Cloud-Sitzungen, Telegram-Channels, Codex-Fernzugriff und Mochi Squad im Vergleich, Stand Dezember 2026."
slug: claude-code-vom-handy
lang: de
translation: claude-code-from-phone
date: 2026-12-02
updated: 2026-12-03
keywords: claude code handy, claude code vom handy steuern, claude code remote control, claude code telegram, claude code whatsapp, claude code iphone, codex handy
mascot: 1CC3B0,cap,happy,none
---

# Claude Code vom Handy steuern: alle Wege im Vergleich

**Kurzantwort:** Ja, Claude Code lässt sich vom Handy aus nutzen, und zwar auf drei offiziellen Wegen. Mit Remote Control steuerst du aus der Claude-App eine Sitzung, die auf deinem eigenen Rechner läuft. Cloud-Sitzungen laufen auf Anthropics Servern und arbeiten auch bei zugeklapptem Laptop weiter, allerdings mit einer Kopie eines GitHub-Repositorys. Über Channels schreibst du einer laufenden Sitzung per Telegram, Discord oder iMessage. OpenAI bietet für Codex dieselben zwei Modelle in der ChatGPT-App. Mochi Squad, eine kostenlose Mac-App, ergänzt einen vierten Weg: Du schreibst deinem Mochi, dem einen Assistenten der App, über Telegram oder WhatsApp, und er erledigt die Arbeit auf deinem Mac und holt sich bei Bedarf Helfer.

*Offenlegung: Wir entwickeln Mochi Squad. Alle Angaben zu den Produkten von Anthropic und OpenAI haben wir am 2. Dezember 2026 auf deren offiziellen Seiten geprüft; die Links stehen unten unter „Quellen“. Die Angaben zu Mochi Squad beziehen sich auf Version 0.4.1.*

## Was „vom Handy“ wirklich heißt

Auf dem Handy selbst läuft nichts. Anthropic schreibt das auf seiner Mobil-Seite ganz offen: Die App ist ein Zugang zu Claude-Code-Sitzungen und kein Ort, an dem Code ausgeführt wird. Die eigentliche Frage lautet also, wo die Arbeit passiert, während du das Handy in der Hand hast. Darauf gibt es nur zwei Antworten.

**Auf deinem eigenen Rechner.** Der Agent arbeitet in deinen echten Ordnern, mit deinen Dateien, Programmen und Einstellungen. Dafür muss der Rechner an und wach bleiben. So funktionieren Remote Control, Channels, der Fernzugriff von Codex und Mochi Squad.

**In der Cloud des Anbieters.** Der Agent arbeitet auf einer frischen virtuellen Maschine. Dein Laptop darf zugeklappt oder aus sein, aber der Agent sieht nur, was du ihm dorthin gibst, in der Regel ein Repository von GitHub, und nicht die Dateien auf deinem Rechner. So funktionieren die Cloud-Sitzungen von Claude und Codex Cloud.

Wer weiß, welche der beiden Varianten er braucht, hat die Auswahl schon fast getroffen.

## Die Möglichkeiten im Überblick

| | Arbeit läuft | Rechner muss an sein | Neue Aufgabe vom Handy | Sieht lokale Dateien | Was du brauchst |
|---|---|---|---|---|---|
| **Claude Code Remote Control** | dein Rechner | ja | Sitzung fortsetzen; im Server-Modus auch neue | ja | Pro, Max, Ultra, Team oder Enterprise; Claude-App |
| **Claude Cloud-Sitzungen** | Anthropics Cloud | nein | ja | nein, nur ein Repository | Pro, Max, Ultra, Team, manche Enterprise-Plätze; GitHub |
| **Claude Code Channels** | dein Rechner | ja, Sitzung offen | ja, per Nachricht | ja | Bun, Bot-Token (Telegram, Discord); Research Preview |
| **Codex-Fernzugriff** | dein Mac oder PC | ja, App offen | ja | ja | ChatGPT-Desktop-App und Handy-App |
| **Codex Cloud** | OpenAIs Cloud | nein | ja | nein | Plus, Pro, Business, Enterprise, Edu; nicht Free oder Go |
| **Mochi Squad** | dein Mac | ja, App offen | ja, an deinen Mochi | ja | Mac mit macOS 14 oder neuer; Telegram oder WhatsApp |

Stand: 2. Dezember 2026. Die Produkte ändern sich schnell.

### Claude Code Remote Control

Remote Control verbindet die Claude-App für iOS und Android oder claude.ai/code im Browser mit einer Claude-Code-Sitzung auf deinem Rechner. Die Arbeit bleibt die ganze Zeit lokal, der Agent behält also den Zugriff auf deine Dateien. Laut Doku gibt es die Funktion in den Abos Pro, Max, Ultra, Team und Enterprise, nicht mit API-Schlüsseln, und bei Team und Enterprise muss ein Owner sie erst einschalten.

Starten kannst du sie im Terminal, im Tab „Code“ der Claude-Desktop-App oder in der Erweiterung für VS Code. In einer offenen Sitzung tippst du `/remote-control`; die Sitzung zeigt einen QR-Code, du scannst ihn, und das Gespräch geht auf dem Handy unter **Code** weiter. Rückfragen zu Rechten werden weitergeleitet und bleiben offen, bis du antwortest. Die App kann außerdem eine Push-Nachricht schicken, wenn eine lange Aufgabe fertig ist oder Claude eine Entscheidung braucht.

Zwei Grenzen spürst du im Alltag. Der Rechner muss anbleiben und Claude Code muss laufen: Schließt du das Terminal oder beendest die Desktop-App, ist die Sitzung offline. Und eine normale Sitzung trägt genau eine Fernverbindung. Wer vom Handy aus neue Sitzungen öffnen will, findet in der Doku einen Server-Modus (`claude remote-control`), der Sitzungen bei Bedarf anlegt, auf Wunsch jede in einem eigenen Git-Worktree. Gestartet wird dieser Modus im Terminal.

**Gut für:** alle, die am Schreibtisch ohnehin mit Claude Code arbeiten und eine laufende Aufgabe vom Sofa oder aus der Bahn im Blick behalten wollen.

### Claude Cloud-Sitzungen

Cloud-Sitzungen liegen im selben Tab **Code** der Claude-App. Du wählst ein Repository und einen Zweig, beschreibst die Aufgabe und schickst sie ab. Claude klont das Repository in eine abgeschottete virtuelle Maschine bei Anthropic, nimmt die Änderungen vor und lädt einen Zweig hoch. Weil nichts auf deinem Rechner läuft, geht die Arbeit auch bei zugeklapptem Laptop weiter.

Der Haken steckt im selben Satz: Die Sitzung sieht das Repository und nicht deinen Rechner. In Anthropics Schnellstart steht bei „nutzt deine lokale Konfiguration“ ein Nein, nur das Repository. Zum Klonen und für Pull Requests brauchst du GitHub. Cloud-Sitzungen sind in Pro, Max, Ultra und Team enthalten, bei Enterprise in den Plätzen „Premium“ und „Chat + Claude Code“.

**Gut für:** Code, der schon auf GitHub liegt, und Aufgaben, die fertig werden sollen, während der Rechner aus ist.

### Claude Code Channels: Telegram, Discord und iMessage

Channels sind die offizielle Antwort auf die Suche nach „Claude Code Telegram“. Ein Channel ist ein Plugin, das Nachrichten in eine laufende Claude-Code-Sitzung leitet, und Claude antwortet über denselben Chat. Telegram, Discord und iMessage sind dabei. Anthropic bezeichnet die ganze Funktion als Research Preview und weist darauf hin, dass sich die Syntax noch ändern kann.

Telegram einzurichten sind sechs Schritte im Terminal: Bot bei BotFather anlegen, Plugin installieren, Token eintragen, Claude Code mit dem Schalter `--channels` neu starten, dem Bot schreiben und das eigene Konto mit dem Code koppeln, den er zurückschickt. Jedes Channel-Plugin braucht die Laufzeitumgebung Bun. Die Plugins prüfen Absender gegen eine Erlaubnisliste, Fremde, die deinen Bot finden, werden also ignoriert.

Was du wissen solltest, bevor du dich darauf verlässt: Nachrichten kommen nur an, solange die Sitzung offen ist, für Dauerbetrieb brauchst du also ein Terminal, das nie geschlossen wird. Rückfragen zu Rechten kann ein Channel nur weiterleiten, wenn er diese Fähigkeit mitbringt; sonst wartet die Sitzung am Rechner auf dich. Die Doku warnt außerdem, dass jeder, der über den Channel antworten kann, auch Werkzeuge freigeben kann. Einen offiziellen Channel für WhatsApp führt Anthropic nicht auf.

**Gut für:** Entwicklerinnen und Entwickler, die im Terminal zu Hause sind und einer lang laufenden Sitzung per Nachricht einen Anstoß geben wollen.

### Codex vom Handy

OpenAI bietet beide Modelle spiegelbildlich an. **Codex Cloud** erledigt Aufgaben auf Rechnern von OpenAI, lässt sich aus der ChatGPT-App auf dem Handy starten und arbeitet weiter, während dein Rechner schläft. Enthalten ist es in Plus, Pro, Business, Enterprise und Education, nicht in Free oder Go, und eine Cloud-Umgebung muss am Desktop oder im Web angelegt sein, bevor du sie mobil auswählen kannst.

Der **Fernzugriff** ist das lokale Gegenstück. In der ChatGPT-Desktop-App für macOS oder Windows öffnest du die Einstellungen, dann „Connections“, und erlaubst die Steuerung dieses Rechners; ein QR-Code koppelt dein Handy. Danach kannst du in deinen Projekten neue Chats starten, Befehle freigeben und wirst benachrichtigt, wenn eine Aufgabe dich braucht. OpenAI schreibt, dass die Einrichtung in der App beginnt und nicht über die Codex-Befehlszeile geht, und dass der Fernzugriff stoppt, solange der Rechner schläft, offline ist oder die App geschlossen wurde. Ob du ihn schon hast, hängt von der schrittweisen Freischaltung ab und in Firmen vom Admin.

**Gut für:** alle, die mit Codex arbeiten und die ChatGPT-App schon auf beiden Geräten haben.

### Mochi Squad: deinem Mochi per Telegram oder WhatsApp schreiben

Mochi Squad ist eine kostenlose, quelloffene Mac-App (Apache-2.0, macOS 14 oder neuer). Sie startet das offizielle Claude Code und Codex mit deinem eigenen Claude- oder ChatGPT-Abo. In der App sprichst du mit einem einzigen Assistenten, [deinem Mochi](/docs/de/meet-the-coordinator/). Vom Handy aus steuerst du hier keine einzelne Sitzung. Du schreibst **deinem Mochi**, der Kleines selbst erledigt, für größere Arbeit [Helfer](/docs/de/helpers/) startet und dir im Messenger antwortet, auch wenn ein Helfer die Arbeit gemacht hat.

- **Telegram** läuft über einen Bot, den du selbst anlegst, also über Telegrams offizielle Bot-Schnittstelle. Eingerichtet wird in den Einstellungen der App mit Token und QR-Code, ohne Terminal. Nur dein verknüpftes Konto kann deinem Mochi schreiben.
- **WhatsApp** verknüpft deinen Mac als Gerät deines eigenen Kontos und nutzt nur den Chat mit dir selbst.
- **Sprachnachrichten** werden auf deinem Mac in Text umgewandelt. **Fotos und Dateien**, die du schickst, werden auf deinem Mac als Anhänge abgelegt, und Dateien, die eine Antwort nennt, kannst du dir aufs Handy schicken lassen.
- **Fragen mit klarem Ja oder Nein** kommen ebenfalls im Messenger an: bei Telegram als Knöpfe **Erlauben** und **Nein**, bei WhatsApp als Antwort mit einer Ziffer.
- **Routinen** lassen sich mit einem Stichwort wie `#report` starten, und ihre Ergebnisse kommen aufs Handy.

Mochi Squad betreibt keinen Server. Der Mac fragt bei Telegram selbst nach neuen Nachrichten, es wird also kein Port geöffnet und nichts ist von außen erreichbar. Die Einzelheiten stehen unter [Telegram und WhatsApp](/docs/de/messengers/).

**Ehrlich dazu:** Die WhatsApp-Anbindung nutzt eine inoffizielle Bibliothek, weil WhatsApp für private Konten keinen offiziellen Weg anbietet. Die Nutzungsbedingungen von WhatsApp erlauben das nicht, es gibt ein kleines Risiko, dass eine Nummer gesperrt wird, und du brauchst dafür Node.js. Wir empfehlen deshalb Telegram. Es gibt außerdem eine [iPhone-App](/docs/de/iphone-app/) für Mochi, sie ist aber noch nicht im App Store: Heute baust du sie selbst mit Xcode, und eine selbst gebaute Kopie erreicht den Mac nur im selben WLAN.

## Welcher Weg passt zu wem?

- **Du hast am Schreibtisch eine Aufgabe gestartet und willst sie unterwegs verfolgen:** Remote Control bei Claude Code, der Fernzugriff bei Codex.
- **Dein Rechner ist aus:** Claude Cloud-Sitzungen oder Codex Cloud. Alles andere auf dieser Liste braucht einen laufenden Rechner.
- **Du arbeitest im Terminal und willst Claude in Telegram oder Discord:** Channels.
- **Du willst gar kein Terminal oder eine größere Aufgabe abgeben, die auf mehrere Helfer verteilt wird:** Mochi Squad mit Telegram.
- **Du brauchst die Dateien auf deinem Rechner und kein Repository:** einer der lokalen Wege. Cloud-Sitzungen und Codex Cloud kommen dort nicht heran.

**Wann Mochi Squad nicht passt:** wenn du Windows oder Linux nutzt (eine Version dafür gibt es noch nicht), wenn Aufgaben laufen müssen, während dein Mac schläft oder aus ist, oder wenn du heute schon eine fertige Handy-App aus dem App Store willst. Dann sind die offiziellen Apps von Anthropic und OpenAI die bessere Wahl.

## Schritt für Schritt: Telegram mit Mochi Squad

1. **Mochi Squad installieren** und den ersten Start abschließen. Dein Mochi ist vom ersten Start an da, einen Agenten legst du also nicht an. Siehe [Herunterladen und installieren](/docs/de/install/) und [Der erste Start](/docs/de/first-launch/).
2. **Einstellungen › Handy & Messenger öffnen** und neben Telegram auf **Einrichten** klicken.
3. **Bot anlegen.** Klick auf **BotFather öffnen**, schick dort `/newbot` und such dir einen Namen aus. BotFather antwortet mit einem Token.
4. **Token einfügen** in das Feld **Bot-Token** und auf **Verbinden** klicken. Der Token liegt danach im Schlüsselbund deines Macs.
5. **Code scannen** mit dem Handy und im Chat mit deinem Bot auf **Start** tippen.
6. **Konto bestätigen** im Fenster auf dem Mac mit **Ja, verknüpfen**.

Ab jetzt ist eine Nachricht an deinen Bot eine Nachricht an deinen Mochi. Damit er zu jeder Uhrzeit antwortet, schaltest du **Diesen Mac wach halten, solange Mochi Squad offen ist** ein; mehr dazu unter [Den Mac wach halten](/docs/de/keep-awake/). Die aktuelle Version gibt es immer als signierten [Download für den Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Sicherheit: Dein Handy wird zum Schlüssel

Jeder Weg auf dieser Liste macht dein Handy zu einem Gerät, mit dem man einem Agenten auf einem Rechner Aufträge geben kann. Das ist einen Moment Nachdenken wert.

- **Handy sperren.** Wer dein entsperrtes Handy in der Hand hat oder dein Telegram- oder WhatsApp-Konto kontrolliert, kann Aufgaben geben, mit allem, was der Agent darf.
- **Dem Agenten nur die Rechte geben, die er braucht.** In Mochi Squad erreicht eine Nachricht vom Handy deinen Mochi und sonst niemanden, mit den Rechten, die du ihm gegeben hast. Du wählst zwischen **Nur anschauen**, **Im Squad-Ordner arbeiten** und **Vollzugriff**; ein neuer Mochi startet mit **Im Squad-Ordner arbeiten**, und die ersten beiden Stufen laufen in der Sandbox von Claude Code oder Codex. Helfer arbeiten im selben Ordner, und Vollzugriff für deinen Mochi gilt auch für sie. Siehe [Zugriffsstufen](/docs/de/access-levels/). Bei Remote Control lässt Anthropic den Modus ganz ohne Rechteprüfung aus der App heraus nicht zu.
- **Bedenken, wo Nachrichten entlanglaufen.** Mit einem Messenger gehen deine Aufträge und die Antworten auch über Telegram oder Meta. Bei Remote Control liegt der Gesprächsverlauf während der Verbindung auf Anthropics Servern. Was das für eine Firma bedeutet, erklärt [KI-Agenten und DSGVO](/de/blog/ki-agenten-dsgvo/).

## Häufige Fragen

### Gibt es eine Claude-Code-App fürs iPhone?

Keine eigene. Claude Code steckt im Tab **Code** der normalen Claude-App für iOS und Android. Dort siehst du deine Cloud-Sitzungen und deine Remote-Control-Sitzungen.

### Kann ich vom Handy eine neue Claude-Code-Sitzung starten?

Eine Cloud-Sitzung ja: Repository wählen und Aufgabe abschicken. Für eine Sitzung auf deinem eigenen Rechner ist Remote Control darauf ausgelegt, eine dort gestartete fortzusetzen; der Server-Modus kann Sitzungen bei Bedarf anlegen. Bei Mochi Squad kann jede Nachricht an deinen Mochi eine neue Aufgabe sein: Kleines erledigt er selbst, für Größeres startet er Helfer.

### Muss mein Rechner anbleiben?

Für alles, was mit deinen lokalen Dateien arbeitet, ja: Remote Control, Channels, Codex-Fernzugriff und Mochi Squad. Nur Cloud-Sitzungen und Codex Cloud laufen ohne ihn.

### Funktioniert Claude Code mit WhatsApp?

Anthropic führt offizielle Channels für Telegram, Discord und iMessage auf, für WhatsApp nicht. Mochi Squad bindet WhatsApp über eine inoffizielle Bibliothek an, mit den oben genannten Risiken.

### Brauche ich einen API-Schlüssel?

Nein. Remote Control und Cloud-Sitzungen laufen mit deinem Claude-Abo, Codex mit deinem ChatGPT-Abo, und Mochi Squad startet die offiziellen Programme mit dem Abo, das du schon hast. Was in welchem Abo steckt, steht unter [Was es kostet](/docs/de/pricing/).

### Ist es sicher, den Rechner vom Handy aus zu steuern?

Remote Control baut laut Anthropic nur ausgehende Verbindungen auf und öffnet keine Ports auf deinem Rechner. Mochi Squad holt Nachrichten selbst ab und betreibt keinen Server. In beiden Fällen ist das größere Risiko ein entsperrtes Handy zusammen mit einem Agenten, der alles darf.

### Geht das auch ohne Terminal?

Mit Mochi Squad und mit den Desktop-Apps von Anthropic und OpenAI ja. Channels richtest du im Terminal ein. Mehr dazu in [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/).

## Quellen

Alle abgerufen am 2. Dezember 2026.

- Anthropic, Remote Control: https://code.claude.com/docs/en/remote-control
- Anthropic, Claude Code auf dem Handy: https://code.claude.com/docs/en/mobile
- Anthropic, Claude Code im Web (Cloud-Sitzungen): https://code.claude.com/docs/en/claude-code-on-the-web
- Anthropic, Schnellstart für Cloud-Sitzungen: https://code.claude.com/docs/en/web-quickstart
- Anthropic, Channels: https://code.claude.com/docs/en/channels
- Anthropic, Channels-Referenz: https://code.claude.com/docs/en/channels-reference
- OpenAI, ChatGPT und Codex auf dem Handy: https://learn.chatgpt.com/docs/mobile
- OpenAI, Remote connections: https://learn.chatgpt.com/docs/remote-connections
- OpenAI, Codex Cloud: https://learn.chatgpt.com/docs/cloud
- OpenAI Hilfe, Using Codex with your ChatGPT plan: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI Hilfe, ChatGPT Work and Codex: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
- Mochi Squad Doku, Telegram und WhatsApp: https://mochi-squad.com/docs/de/messengers/
