---
title: Wo deine Daten liegen
summary: Mochi Squad speichert alles auf deinem Mac und betreibt keinen eigenen Server. Hier steht, was wo liegt, was deinen Mac verlässt und wie du alles zurücksetzt.
app: 0.2.1
---

## Was deinen Mac verlässt {#what-leaves-your-mac}

- **Deine Aufträge und die Dateien, die deine Agenten lesen**, gehen über Claude Code oder Codex an Anthropic oder OpenAI, genauso wie wenn du diese Programme direkt nutzt.
- **Diktate** bleiben auf dem Mac, wo macOS die Spracherkennung direkt auf dem Gerät anbietet. Sonst verarbeitet Apple den Ton.
- **Messenger**, falls du sie verbindest: Was du dort schreibst und was dein Squad dort antwortet, läuft über Telegram oder WhatsApp.

> [!NOTE]
> Die nächste Version bringt zwei weitere Wege, beide unter [In Entwicklung](in-development.md) beschrieben: Die iPhone-App erreicht den Mac im eigenen Netz und sonst über deine private iCloud, Ende-zu-Ende-verschlüsselt. Und wenn ein Abo aufgebraucht ist, kann ein Chat mit einem anderen deiner Abos weitergehen, das dann den jüngsten Teil des Gesprächs im Wortlaut bekommt, auch beim anderen Anbieter; ein Wechsel zum anderen Anbieter wird immer vorher gefragt.

## Wo was gespeichert ist {#where-it-is-stored}

| Was | Wo |
|---|---|
| Einstellungen, Agenten, Routinen, Squad-Chat | `~/Library/Application Support/Mochi Squad/` |
| Chatverläufe der Agenten | bei Claude Code (`~/.claude`) oder Codex (`~/.codex`) |
| Anmeldung und Verläufe **weiterer** ChatGPT-Abos | `~/Library/Application Support/Mochi Squad/accounts/` |
| Anmeldung deiner Haupt-Abos | im jeweiligen Programm; Mochi Squad speichert davon keine Zugangsdaten |
| Mochi Memory | `~/Mochi Memory/` oder der Ordner, den du gewählt hast, als Markdown-Notizen |
| Skills, die du hinzugefügt hast | `~/Library/Application Support/Mochi Squad/skills/`, mit einer Kopie für die Agenten in `~/Library/Caches/dev.mochisquad.app/skills/` |
| Telegram-Bot-Token | in deinem macOS-Schlüsselbund |
| WhatsApp-Sitzung | `~/Library/Application Support/Mochi Squad/messengers/` |
| Dateien, die du an eine Nachricht hängst | im Projekt, unter `.mochi-squad/attachments` |
| Zeitpläne der Routinen | `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist` |

**Daten im Finder zeigen** in den [Einstellungen](settings.md) öffnet den ersten Ordner. Jede einzelne Datei steht unter [Dateien, die die App schreibt](files.md).

## Zurücksetzen {#resetting}

1. Trenn zuerst WhatsApp in den Einstellungen, damit das Gerät aus deinem Konto verschwindet. Entfern dort auch Telegram, damit sein Token aus dem Schlüsselbund gelöscht wird.
2. Beende Mochi Squad.
3. Lösch den Ordner `~/Library/Application Support/Mochi Squad`.
4. Falls du Routinen angelegt hast, lösch auch die Dateien `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist`.

Damit sind Einstellungen, Agenten, Routinen und der Squad-Chat weg. Weil sie in diesem Ordner liegen, verschwinden auch die Anmeldungen **und Chatverläufe weiterer ChatGPT-Abos** sowie die WhatsApp-Sitzung.

Erhalten bleiben die Verläufe deiner Haupt-Anmeldungen bei Claude und ChatGPT, die Dateien, die du in deinen Projekten angehängt hast, und deine Notizen in Mochi Memory.
