---
title: Wo deine Daten liegen
summary: Mochi Squad speichert alles auf deinem Mac, und kein Server von uns sieht deine Arbeit. Hier steht, was wo liegt, was deinen Mac verlässt und wie du alles zurücksetzt.
app: 0.7.0
---

## Was deinen Mac verlässt {#what-leaves-your-mac}

- **Deine Aufträge und die Dateien, die dein Mochi und seine Helfer lesen**, gehen über Claude Code oder Codex an Anthropic oder OpenAI, genauso wie wenn du diese Programme direkt nutzt.
- **Diktate** werden ab macOS 26 auf dem Mac selbst erkannt (Apples SpeechAnalyzer); der Ton bleibt auf dem Mac. Unter macOS 14 und 15 und bei Sprachen, die der SpeechAnalyzer nicht anbietet, läuft auch die ältere Erkennung auf dem Mac. An Apples Server geht der Ton nur, wenn du in den [Einstellungen](settings.md) **Apples Server erlauben** einschaltest. Die Erkennung bekommt die Namen deiner Agenten und Squads und ein paar feste Begriffe, sonst nichts. Siehe [Diktieren](dictation-and-attachments.md#recognition).
- **Messenger**, falls du sie verbindest: Was du dort schreibst und was dein Mochi dort antwortet, läuft über Telegram oder WhatsApp. Sprachnachrichten, die du dort schickst, werden auf deinem Mac zu Text.
- **Einmal vormachen**, falls du es nutzt: Die Bilder und Schritte, die du behältst, gehen an die KI des Agenten (Anthropic oder OpenAI), nachdem du jedes davon gesehen hast. Mehr dazu unter [Einmal vormachen](show-me.md).
- **Die iPhone-App**, falls du sie koppelst: Im selben WLAN spricht das iPhone direkt mit deinem Mac, Ende-zu-Ende-verschlüsselt und ohne Server von Mochi Squad dazwischen. Keine veröffentlichte Version nutzt iCloud, die iPhone-App funktioniert deshalb nur im selben Netz; unterwegs nimmst du Telegram oder WhatsApp. Das iPhone speichert das letzte Gespräch, den Überblick über den Squad und die Belege zu deinen Antworten auf dem Gerät. Mehr dazu unter [iPhone-App](iphone-app.md).
- **Ein anderes Abo**, falls ein Agent wechselt, wenn ein Abo aufgebraucht ist: Sein jüngstes Gespräch geht im Wortlaut an die Firma des übernehmenden Abos, und das kann der andere Anbieter sein. Ein Wechsel zum anderen Anbieter wird immer vorher gefragt. Mehr dazu unter [Wenn ein Abo aufgebraucht ist](chatgpt-plans.md#go-on-when-a-plan-is-used-up).
- **Updates und Logos.** Die App liest die Update-Liste aus den GitHub-Releases des Projekts. Ein Logo, das nicht eingebaut ist, lädt sie einmal von `cdn.jsdelivr.net`.

## Apps aus dem Mochi Store {#store-apps}

[Store-Apps](marketplace.md) geben Daten nur an dein Claude- oder ChatGPT-Abo, an deine Bank (nur lesend) und an Arbeitgeber, bei denen du dich bewirbst.

- **Bewerbungen**, falls du die App nutzt: Bewerbungen, die dein Mochi sendet, gehen über deinen verbundenen Mail-Dienst an die Arbeitgeber, mit dem, was du ihm dafür gegeben hast (Lebenslauf, Anschreiben). Die Suche nach Stellen nutzt das Web. Mit Sofort-Antworten hält dein Mac eine Nur-Lesen-Verbindung zu deinem Gmail-Posteingang (`imap.gmail.com`), mit dem App-Passwort, das du angelegt hast.
- **Finanzen**, falls du die App nutzt: Belege liest dein Claude- oder ChatGPT-Abo, außer du wählst **Nur auf diesem Mac lesen**; wenn du nach deinem Geld fragst, gehen die Buchungen, die es für die Antwort braucht, ebenfalls an dein Abo. Eine Bankverbindung läuft über Enable Banking (`api.enablebanking.com`) zu deiner Bank, nur lesend.
- **Die Bank-Anmeldung kommt über unsere Seite zurück.** Nach der Anmeldung bei deiner Bank schickt die Bank deinen Browser an `mochi-squad.com/bank/`, mit einem Einmal-Code in der Adresse. Diese Seite gibt den Code über einen `mochisquad://`-Link an die App auf deinem Mac weiter und speichert selbst nichts; du kannst die Adresse auch selbst in die App einfügen. Ohne deinen privaten Schlüssel, der in deinem Schlüsselbund bleibt, nützt der Code niemandem. Wie jeder Seitenaufruf steht die Anfrage im Server-Log des Hosters; siehe die [Datenschutzerklärung](/de/datenschutz.html).
- **Shopping**, falls du die App nutzt: Dein Abo sucht für dich im Web bei Preisvergleichern und Shops; Preisalarme öffnen alle paar Stunden die Seiten der Händler, solange sie an sind.

Außer dieser einen Seite ist kein Server von uns beteiligt, und keiner sieht deine Arbeit.

## Wo was gespeichert ist {#where-it-is-stored}

| Was | Wo |
|---|---|
| Einstellungen, Agenten, Routinen, Squad-Chat | `~/Library/Application Support/Mochi Squad/` |
| Chatverläufe der Agenten | bei Claude Code (`~/.claude`) oder Codex (`~/.codex`) |
| Verläufe **weiterer** Claude- und ChatGPT-Abos und die Anmeldung weiterer ChatGPT-Abos | `~/Library/Application Support/Mochi Squad/accounts/` (die Anmeldung eines weiteren Claude-Abos bewahrt Claude Code selbst in deinem Schlüsselbund auf) |
| Anmeldung deiner Haupt-Abos | im jeweiligen Programm; Mochi Squad speichert davon keine Zugangsdaten |
| Mochi Memory | `~/Mochi Memory/` oder der Ordner, den du gewählt hast, als Markdown-Notizen |
| Frühere Versionen der Gedächtnis-Notizen | `~/Library/Application Support/Mochi Squad/memory-history/` |
| Whiteboards | im Ordner des Squads, unter `Whiteboards` |
| Skills, die du hinzugefügt hast | `~/Library/Application Support/Mochi Squad/skills/`, mit einer Kopie für die Agenten in `~/Library/Caches/dev.mochisquad.app/skills/` |
| Telegram-Bot-Token, Gmail-App-Passwort (Sofort-Antworten), Schlüssel der iPhone-Kopplung | in deinem macOS-Schlüsselbund, als Einträge von `dev.mochisquad.app.messengers` |
| Dein Enable-Banking-Schlüssel (Finanzen) | in deinem macOS-Schlüsselbund, als `dev.mochisquad.finance.enablebanking.dev.mochisquad.app` |
| Store-Apps: Bewerbungen, Buchungen, Belege, Abos, Merkliste und Suchen | `~/Library/Application Support/Mochi Squad/apps/`; was dein Mochi übergibt, wartet kurz im Ordner des Squads unter `.mochi/apps/` |
| WhatsApp-Sitzung | `~/Library/Application Support/Mochi Squad/messengers/` |
| Dateien, die du an eine Nachricht hängst | im Ordner des Squads, unter `.mochi-squad/attachments` |
| Zeitpläne der Routinen | `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist` |

In den [Einstellungen](settings.md) unter **Daten** öffnet **Im Finder zeigen** neben **Deine Daten** den ersten Ordner. Jede einzelne Datei steht unter [Dateien, die die App schreibt](files.md).

## Zurücksetzen {#resetting}

1. Trenn zuerst WhatsApp in den Einstellungen, damit das Gerät aus deinem Konto verschwindet. Entfern dort auch Telegram und das iPhone, trenn die Sofort-Antworten in Bewerbungen und entfern den Bankschlüssel in Finanzen, damit ihre Einträge aus dem Schlüsselbund gelöscht werden.
2. Beende Mochi Squad.
3. Lösch den Ordner `~/Library/Application Support/Mochi Squad`.
4. Falls du Routinen angelegt hast, lösch auch die Dateien `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist`.
5. Übrige Einträge im Schlüsselbund: Öffne die Schlüsselbundverwaltung und such nach `mochisquad`.

Damit sind Einstellungen, Agenten, Routinen, der Squad-Chat und die Daten der Store-Apps weg. Weil sie in diesem Ordner liegen, verschwinden auch die **Chatverläufe weiterer Claude- und ChatGPT-Abos**, die Anmeldungen weiterer ChatGPT-Abos und die WhatsApp-Sitzung.

Erhalten bleiben die Verläufe deiner Haupt-Anmeldungen bei Claude und ChatGPT, die Dateien, die du in den Ordnern deiner Squads angehängt hast, die Whiteboards in deinen Squad-Ordnern und deine Notizen in Mochi Memory (ihre früheren Versionen werden mit dem Ordner gelöscht).
