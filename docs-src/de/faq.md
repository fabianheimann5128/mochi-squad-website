---
title: Häufige Fragen
summary: Kurze Antworten auf die Fragen, die uns am häufigsten gestellt werden.
app: 0.7.0
---

## Kostet Mochi Squad etwas? {#does-mochi-squad-cost-anything}

Nein. Die App ist kostenlos und Open Source unter der Apache License 2.0. Das gilt auch für die Arbeit und für Unternehmen, und es fällt keine Gebühr pro Person an. Du brauchst nur ein Claude- oder ChatGPT-Abo, mit dem dein Mochi arbeitet.

## Darf ich es bei der Arbeit nutzen? {#can-i-use-it-at-work}

Ja, und zwar kostenlos, egal ob du angestellt bist, als Freelancer arbeitest oder ein Unternehmen hast. Mehr dazu unter [Mochi Squad bei der Arbeit](work-and-license.md).

## Brauche ich einen API-Schlüssel? {#do-i-need-an-api-key}

Nein. Mochi Squad nutzt Claude Code und Codex mit dem Abo, mit dem du dich dort anmeldest.

## Brauche ich Claude und ChatGPT? {#do-i-need-both-claude-and-chatgpt}

Nein, eins von beiden reicht. Dein Mochi und seine Helfer können mit beiden arbeiten.

## Ist das mit meinem Abo erlaubt? {#is-this-allowed-with-my-subscription}

Das erklären wir unter [Dein Abo](subscriptions.md).

## Sieht Mochi Squad meine Daten? {#does-mochi-squad-see-my-data}

Nein. Kein Server von uns sieht deine Arbeit, und deine Dateien liegen auf deinem Mac. Was dein Mochi und seine Helfer lesen und schreiben, geht über die Programme von Anthropic oder OpenAI an diese Anbieter, genauso wie wenn du die Programme direkt nutzt. Messenger, Diktat und die Apps aus dem Mochi Store kommen als eigene Wege dazu, wenn du sie nutzt; die Bank-Anmeldung der App Finanzen läuft über eine Seite auf unserer Website, die einen Code an deinen Mac weitergibt. Mehr dazu unter [Wo deine Daten liegen](data.md).

## Kann er auf meinem Mac etwas kaputt machen? {#can-agents-break-things-on-my-mac}

Mit **Nur anschauen** und **Im Squad-Ordner arbeiten** arbeiten dein Mochi und seine Helfer in einem geschützten Arbeitsbereich, der Sandbox von Claude Code oder Codex. Dort können sie nichts außerhalb des Squad-Ordners schreiben und deine Zugangsdaten nicht lesen. Mit **Vollzugriff** darf dein Mochi dagegen alles, was auch dein Benutzerkonto darf, und die Helfer, die er startet, dürfen es dann auch. Mehr dazu unter [Zugriffsstufen](access-levels.md).

## Muss ich Agenten anlegen? {#how-many-agents-can-i-have}

Nein. Du sprichst mit einem Mochi, und er startet von selbst [Helfer](helpers.md), wenn Arbeit sie braucht, höchstens vier gleichzeitig. Wenn du einen Agenten mit festem Namen und Job willst, kannst du weiterhin [feste Agenten](agents.md) anlegen. Gleichzeitig laufen höchstens 8 Sitzungen.

## Was ist mit meinen Agenten passiert? {#what-happened-to-my-agents}

Nichts. Agenten, die du in einer früheren Version angelegt hast, sind als feste Agenten weiter da, unter **Werkzeuge › Helfer und Chats**. Dein Mochi gibt ihnen die Arbeit, die zu ihrer Rolle passt.

## Laufen Routinen, wenn die App geschlossen ist? {#do-routines-run-when-the-app-is-closed}

Routinen, die zu einer bestimmten Uhrzeit, alle paar Stunden oder bei einer Änderung im Ordner starten, laufen auch dann. Routinen mit Stichwort brauchen die geöffnete App, aber ein Start-Link öffnet sie für dich. In jedem Fall muss dein Mac wach sein. Hat eine Routine oder ein Beobachter dir etwas zu sagen, während die App geschlossen ist, öffnet sich Mochi Squad im Hintergrund, sagt es dir auf dem Mac und auf dem Handy und schließt sich wieder. Mehr dazu unter [Routinen](routines.md).

## Welche Version ist der Download? {#which-version-is-the-download}

| Version | Wo du sie bekommst |
|---|---|
| 0.7.0 | Der signierte [Download](install.md) und der Quellcode auf `main` |

Die iPhone-App steckt nicht im Download. Siehe die nächste Frage.

## Gibt es eine iPhone-App? {#is-there-an-iphone-app}

Ja, aber nicht im App Store. Du baust sie selbst mit Xcode aus dem Quellcode und lässt sie im iOS-Simulator oder auf deinem eigenen iPhone laufen. Eine selbst gebaute Kopie erreicht den Mac nur im selben WLAN. Mehr dazu unter [iPhone-App](iphone-app.md). Telegram und WhatsApp funktionieren, ohne dass du etwas baust: siehe [Telegram und WhatsApp](messengers.md).

## Läuft es unter Windows oder Linux? {#does-it-work-on-windows-or-linux}

Nein. Mochi Squad ist eine Mac-App und braucht macOS 14 oder neuer. Eine Windows-Version gibt es noch nicht, eine für Linux auch nicht.

## Welche Sprachen spricht es? {#which-languages-does-it-speak}

Die Oberfläche gibt es auf Deutsch und Englisch; solange du keine Sprache wählst, richtet sie sich nach deinem Mac. Dein Mochi antwortet in der Sprache, in der du ihm schreibst.

## Kann ich es ohne Internet nutzen? {#can-i-use-it-without-internet}

Nein, denn die Modelle laufen bei Anthropic oder OpenAI.

## Kann ich sehen, was gerade getan wird? {#can-i-see-what-an-agent-does}

Ja. Während dein Mochi arbeitet, zeigt der Chat seine Schritte live in Klartext, und unter jeder Antwort bleibt eine Zusammenfassung *N Schritte* ([Bei der Arbeit zusehen](chat.md#live-steps)). Helfer bei der Arbeit stehen als Zeilen unter dem Chat, und ihre Berichte sind eingeklappte Zeilen zum Aufklappen ([Helfer](helpers.md)). Was gerade läuft, zeigen auch der Tab **Aktivität** der [rechten Spalte](context-and-computer.md) und die Seite **Laufende Aufgaben**.

## Wie bekomme ich Updates? {#how-do-i-update}

Die App aktualisiert sich selbst, fragt dich aber vorher: Ein runder Knopf mit einer **1** in der Symbolleiste sagt dir, dass eine neue Version da ist. Mehr dazu unter [Updates](updates.md).

## Wie entferne ich alles wieder? {#how-do-i-remove-everything}

Wie das geht, steht unter [Zurücksetzen](data.md#resetting).
