---
title: Mochi Squad und Grok Bot
summary: Ein sachlicher Vergleich mit Grok Bot, dem Agenten-Dienst von xAI, der auf einem Cloud-Computer läuft. Stand 29. November 2026.
app: 0.2.1
---

Grok Bot gibt dir Agenten, die ständig laufen („Bots“) und auf einem Cloud-Computer arbeiten, der dir zugeteilt wird. Anmeldung und Abrechnung laufen über Cursor. Die Angaben zu Grok Bot stammen aus seinen [FAQ](https://docs.x.ai/grok-bot/faq.md), seiner Seite zu [Freigaben, Sicherheit und Datenschutz](https://docs.x.ai/grok-bot/approvals-security-and-privacy.md) und der [Ankündigung des X-Abos](https://x.ai/news/x-subscription), Stand **29. November 2026**.

## Auf einen Blick {#at-a-glance}

| | Mochi Squad | Grok Bot |
|---|---|---|
| Wo die Agenten arbeiten | auf deinem Mac, in deinen Ordnern | auf einem Cloud-Computer des Anbieters |
| Modelle | Du wählst für jeden Agenten Claude Code oder Codex und das Modell. | Grok Bot wählt für jede Aufgabe selbst das Modell. |
| Kosten | kostenlos; du nutzt dein eigenes Claude- oder ChatGPT-Abo | in X Premium (30 $ im Monat), Super und Ultra enthalten, nicht in Free oder Plus; wöchentliche Limits, darüber hinaus bezahltes Guthaben |
| Was ein Agent von Haus aus darf | Er arbeitet in der Sandbox („Nur lesen“ oder „Im Ordner ändern“). Vollzugriff bekommt er nur, wenn du ihn einschaltest. | „Die meisten Aktionen laufen von selbst“, nach einer automatischen Prüfung; bei Befehlen auf deinem eigenen Computer wird jedes Mal nachgefragt |
| Deine Daten | bleiben auf deinem Mac und gehen nur über deren eigene Programme an Anthropic oder OpenAI | werden in der Cloud gespeichert; wer Grok Bot löschen will, muss sein Cursor-Konto löschen |
| Open Source | ja, Apache-2.0 | nein |
| Computer und Handys | Mac; iPhone-App in Entwicklung | macOS, Windows, Linux, iPhone, iPad, Android, X und Slack |

## Wo Grok Bot vorne liegt {#where-grok-bot-is-ahead}

- **Arbeitet weiter, wenn dein Computer aus ist.** Die Agenten laufen in der Cloud weiter. Bei Mochi Squad muss dein Mac wach sein (siehe [Wach halten](keep-awake.md)).
- **Läuft auf jeder Plattform,** auch unter Windows, Linux und Android.
- **Keine Einrichtung.** Du musst kein Programm installieren und keinen Ordner wählen.

## Was bei Mochi Squad anders ist {#where-mochi-squad-is-different}

- **Deine Dateien bleiben auf deinem Mac.** Die Agenten arbeiten direkt in deinen Projektordnern und nicht an einer Kopie in der Cloud eines anderen Unternehmens.
- **Du wählst das Modell,** für jeden Agenten einzeln, und nutzt das Abo, das du ohnehin bezahlst.
- **Du entscheidest, was ein Agent darf.** Neue Agenten starten in einer Sandbox. Mehr dazu unter [Zugriffsstufen](access-levels.md).
- **Kostenlos und offen,** auch für die Arbeit. Mehr dazu unter [Mochi Squad bei der Arbeit](work-and-license.md).

> [!NOTE]
> Mochi Squad ist ein unabhängiges Projekt und weder mit xAI noch mit X oder Cursor verbunden. „Grok“ ist ihre Marke. Wenn du einen Fehler entdeckst, [sag uns Bescheid](feedback.md).
