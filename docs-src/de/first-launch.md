---
title: Der erste Start
summary: Wenn du Mochi Squad zum ersten Mal öffnest, richtet sich die App in zwei kurzen Schritten ein. Hier erfährst du, was dich dabei erwartet und was du danach siehst.
app: 0.4.1
---

## Vom Disk-Image gestartet? {#started-from-the-disk-image}

Öffnest du Mochi Squad direkt vom Disk-Image oder aus „Downloads“, fragt die App zuerst, ob sie sich in den Programme-Ordner verschieben soll. Klick auf **Verschieben**: Nur von dort aus funktionieren Updates. Mehr dazu unter [In den Programme-Ordner verschieben](install.md#move-to-applications).

## Apples Befehlszeilenwerkzeuge {#apples-command-line-tools}

Die Hilfsskripte von Mochi Squad brauchen Python, und das bringen Apples kostenlose Befehlszeilenwerkzeuge mit. Falls sie auf deinem Mac fehlen, siehst du das gleich auf dem ersten Bildschirm.

1. Klick auf **Befehlszeilenwerkzeuge installieren**.
2. Folge dem Installationsprogramm, das macOS dann öffnet. Meistens ist es nach ein paar Minuten fertig.
3. Sobald die Werkzeuge installiert sind, macht Mochi Squad von allein weiter.

Falls du Apples Fenster versehentlich geschlossen hast, klick auf **Installationsfenster erneut öffnen**.

## Schritt 1: Sprache, dein Name und ein Ordner {#step-2-your-first-project}

- Wähl oben **English** oder **Deutsch**. Die Sprache kannst du später jederzeit in den [Einstellungen](settings.md) ändern.
- **Wie heißt du?** Hier trägst du deinen Vornamen ein, damit dein Mochi weiß, wie er dich nennen soll. Die App übernimmt ihn aus deinem Benutzerkonto auf dem Mac.
- **Der Ordner.** Dein Mochi arbeitet in einem Ordner. Das kann Code sein, eine Sammlung von Texten oder alles andere, was du möchtest. Mochi Squad schlägt dir `~/Mochi Squad` vor und legt den Ordner für dich an. Mit **Ändern** nimmst du einen anderen. Weitere Ordner kannst du später hinzufügen.

Ein paar Ordner sind tabu, zum Beispiel dein ganzer Benutzerordner oder `~/Library`. Mehr dazu unter [Ordner](first-project.md#which-folders-are-allowed).

Klick dann auf **Weiter**.

## Schritt 2: mit deinem Abo anmelden {#step-3-sign-in-with-your-subscription}

Hier siehst du je eine Zeile für **Claude Code** und für **Codex**, und jede zeigt dir, wie weit das Programm schon ist:

| Zustand | Was du tun musst |
|---|---|
| noch nicht installiert · ein Klick | Klick auf **Installieren**. Der offizielle Installer des Programms läuft in einem kleinen Fenster, ohne Admin-Passwort, und danach folgt die Anmeldung. Klappt der Installer nicht, öffnet **Anleitung öffnen** in diesem Fenster die Seite, auf der du das Programm installieren kannst. |
| installiert · mit deinem …-Abo anmelden | Klick auf **Anmelden**. Wie das geht, steht unter [Anmelden](sign-in.md). |
| angemeldet | Nichts, das Programm ist startklar. |

Neben dem Zustand steht die installierte Version, zum Beispiel *angemeldet · 2.1.332*. Ist diese Version zu alt für das Modell deines Mochi, sagt das eine Karte unter der Zeile und bietet **Jetzt aktualisieren** an. Mehr dazu unter [Claude Code / Codex ist veraltet](troubleshooting.md#client-out-of-date).

Ein Programm reicht völlig. Solange dieser Schritt offen ist, schaut Mochi Squad alle paar Sekunden nach. Wenn du also jetzt ein Programm installierst oder dich anmeldest, erscheint das ganz von selbst. Eine Zeile darunter sagt, mit welchem Programm dein Mochi läuft: mit Claude Code, wenn du dort angemeldet bist, sonst mit Codex.

Klick dann auf **Los geht's**.

## Was du danach siehst {#what-you-see-next}

Jetzt öffnet sich das Hauptfenster mit dem Chat deines Mochi. Es hat nur zwei Teile:

- **Die Symbolleiste** links. Sie ist die ganze Navigation. Mehr dazu unter [Die Symbolleiste](#the-icon-bar).
- **Den Chat** mit deinem Mochi. Eine Chatliste gibt es nicht.

Bei Bedarf öffnet sich neben dem Chat eine **rechte Spalte** mit den Tabs **Aktivität** und **Bibliothek** (der Chip-Knopf oben rechts, **Unter der Haube**), und neben dem Chat kann ein [Whiteboard](whiteboard.md) stehen.

## Die Symbolleiste {#the-icon-bar}

Die schmale Leiste ganz links enthält runde Knöpfe. Fährst du mit der Maus darüber, steht da, was der Knopf tut.

Oben:

- **Dein Mochi** (<kbd>⌘1</kbd>): Ein Klick bringt dich zurück in deinen Chat, von jeder Seite und aus dem Chat eines Helfers.
- **Skills**: der [Marketplace](marketplace.md), in dem du deinem Mochi mit einem Klick etwas Neues beibringst.
- **Laufende Aufgaben**: eine Seite mit allen offenen Sitzungen, wer auf dich wartet zuerst, jeweils mit dem, was gerade passiert, **Chat öffnen** oder **Antworten** und einem Knopf zum Anhalten. Eine kleine Zahl am Knopf zählt die laufenden Sitzungen.
- **Anfragen**: erscheint nur, solange dein Mochi auf dein Wort zum Vollzugriff für einen festen Agenten wartet.
- **Werkzeuge**: ein kleines Menü mit **Mochi Memory** ([Mochi Memory](memory.md)), **Verbundene Dienste** ([Verbundene Dienste](connectors.md)), **Gelernte Skills** ([Skills](skills.md)), **Beobachter** ([Beobachter](watchers.md)) und **Helfer und Chats** ([Helfer](helpers.md#helpers-and-chats)).

Einstellungen, Mochi Memory, Marketplace und laufende Aufgaben öffnen sich als Seiten, die das ganze Fenster füllen. Der Mochi oben in der Leiste führt immer zurück in deinen Chat.

Unten:

- Ein runder Knopf mit einer **1**, wenn eine neue Version von Mochi Squad da ist. Mehr dazu unter [Updates](updates.md).
- Die Abo-Anzeige. Mehr dazu unter [Abo-Verbrauch](plan-usage.md).
- **Hilfe** (die Sprechblase mit Fragezeichen): **Was ist neu?**, **Dokumentation** (eine Seite, die jeden Teil der App erklärt; <kbd>⌘F</kbd> sucht), **Tour noch einmal zeigen**, **Funktion vorschlagen** und **Fehler melden**. Mehr dazu unter [Feedback](feedback.md).
- Das Zahnrad: die [Einstellungen](settings.md).

## Die Tour und das Kennenlernen {#the-tour}

Eine kurze Tour zeigt dir deinen Mochi, die Skills, die Werkzeuge und die Einstellungen. **Tour überspringen** beendet sie vorher; **Tour noch einmal zeigen** (im Hilfe-Menü und in den Einstellungen unter **Allgemein**) startet sie neu.

Nach der Tour schreibt dein Mochi zuerst. Er fragt, was du machst und woran du gerade arbeitest, eine Frage nach der anderen.

- Er bietet an, sich umzusehen, damit du nicht alles erklären musst: in deinem Ordner, in Dokumente und auf dem Schreibtisch, auf einer Webseite, die du nennst, oder in einem verbundenen Dienst wie deinem Kalender. Er fragt vor jeder Quelle und sieht sich nur an, wozu du Ja gesagt hast.
- Danach zeigt er dir kurz, was er verstanden hat. Du bestätigst oder korrigierst es.
- Nur was du bestätigt hast, kommt ins [Mochi Memory](memory.md).
- Zum Schluss schlägt er eine Sache vor, die er gleich für dich tun könnte, und einen Skill aus dem [Marketplace](marketplace.md), wenn einer zu deiner Arbeit passt. In 0.4.1 gibt es im Marketplace einen Skill, das Website-Studio.

Einen verbundenen Dienst liest ein [Helfer](helpers.md), nicht dein Mochi selbst. Mehr dazu unter [Dein Mochi](meet-the-coordinator.md#connected-services).

Als Nächstes kannst du [deinen Mochi kennenlernen](meet-the-coordinator.md) oder ihm [den ersten Auftrag geben](first-agent.md).
