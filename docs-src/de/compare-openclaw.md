---
title: Mochi Squad und OpenClaw
summary: Ein sachlicher Vergleich mit OpenClaw (früher Clawdbot und Moltbot), dem quelloffenen persönlichen Agenten, den du über Messenger erreichst. Stand 29. November 2026.
app: 0.2.1
---

OpenClaw hieß zuerst **Clawdbot** und danach **Moltbot**. Es ist ein kostenloser, quelloffener persönlicher Agent, der auf deiner eigenen Hardware läuft und dem du über Messenger schreibst. Die Angaben zu OpenClaw stammen aus seiner [README](https://github.com/openclaw/openclaw), Stand **29. November 2026**.

## Auf einen Blick {#at-a-glance}

| | Mochi Squad | OpenClaw |
|---|---|---|
| Gedacht für | einen Squad aus Agenten mit eigenen Namen für deine Projekte, in einer Mac-App | einen persönlichen Agenten, dem du in deinen Messengern schreibst |
| Lizenz und Kosten | Apache-2.0, kostenlos | MIT, kostenlos |
| Wo es läuft | auf deinem Mac | auf deinem Computer oder Server: macOS, Linux, Windows (WSL2) |
| Modelle | Claude Code und Codex, also die offiziellen Programme mit deinem eigenen Abo | viele gehostete und lokale Modelle, darunter Claude und Codex |
| Was ein Agent von Haus aus darf | Er arbeitet in der Sandbox („Nur lesen“ oder „Im Ordner ändern“). Vollzugriff bekommt er nur, wenn du ihn einschaltest. | Werkzeuge laufen in der Hauptsitzung direkt auf dem Computer, sofern du keine Sandbox einrichtest |
| So nutzt du es | native Mac-App mit Chat, Konsole und Squad-Chat; iPhone-App in Entwicklung; Telegram und WhatsApp | über Messenger (WhatsApp, Telegram, iMessage, Signal, Slack, Discord und weitere), dazu Begleit-Apps |
| Einrichtung | App installieren, Ordner wählen | über die Befehlszeile installieren und danach konfigurieren |

## Wo OpenClaw vorne liegt {#where-openclaw-is-ahead}

- **Deutlich mehr Messenger und Modelle,** darunter auch lokale Modelle.
- **Mehr Plattformen,** auch Linux und Windows.
- **Eine sehr große Community** mit vielen Erweiterungen.

## Was bei Mochi Squad anders ist {#where-mochi-squad-is-different}

- **Von Haus aus abgesichert.** Neue Agenten starten in der Sandbox von Claude Code oder Codex. Vollzugriff schaltest du für jeden Agenten einzeln und bewusst ein. Mehr dazu unter [Zugriffsstufen](access-levels.md) und im [Sicherheitsmodell](security.md).
- **Ein Squad, dem du zuschauen kannst.** Mehrere Agenten mit eigenen Aufgaben, ein Koordinator, ein Squad-Chat und eine Live-Ansicht, in der du siehst, was jeder gerade tut. Mehr dazu unter [Computer-Ansicht](context-and-computer.md).
- **Keine Einrichtung über die Befehlszeile.** Mochi Squad ist eine signierte Mac-App, die sich selbst aktualisiert, nachdem sie dich gefragt hat.
- **Die offiziellen Programme.** Deine Agenten sind das unveränderte Claude Code und Codex, angemeldet mit deinem eigenen Abo.

> [!NOTE]
> Mochi Squad ist ein unabhängiges Projekt und weder mit OpenClaw noch mit seiner Stiftung verbunden. „CloudBot“ wird oft mit dem alten Namen Clawdbot verwechselt. Wenn du einen Fehler entdeckst, [sag uns Bescheid](feedback.md).
