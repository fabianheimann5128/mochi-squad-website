---
title: Helfer
summary: Für größere Arbeit startet dein Mochi von selbst Helfer. Du kannst ihnen zusehen und reinschauen, verwalten musst du sie nie.
app: 0.4.1
---

## Was ein Helfer ist {#what-a-helper-is}

Einen Helfer startet dein Mochi für eine Arbeit: die Texte für eine Seite, das Design, eine Recherche, einen Test. Er bekommt einen Vornamen (Nori, Yuzu, Miso …) und eine Rolle, arbeitet in deinem Ordner in einer eigenen Sitzung und berichtet deinem Mochi.

Du legst Helfer nicht an, wählst sie nicht aus und schreibst sie nicht an. Du sagst deinem Mochi, was du brauchst.

## Wie die Arbeit läuft {#how-the-work-runs}

1. Dein Mochi teilt größere Arbeit in Teile und startet für jeden Teil einen Helfer mit einem passenden Modell: ein starkes für Design, Texte und schwieriges Denken, ein schnelles für einfache Arbeit oder Masse. Modelle von Claude und ChatGPT gehen beide.
2. Teile, die nicht voneinander abhängen, laufen nebeneinander. Höchstens vier Helfer eines Ordners arbeiten gleichzeitig.
3. Ist ein Helfer fertig, geht sein Bericht von selbst an deinen Mochi.
4. Dein Mochi prüft den Bericht gegen das, was du wolltest. Fehlt etwas, schickt er den Helfer mit einem Hinweis noch einmal los. Passt es, sagt er dir das Ergebnis in ein paar Sätzen und nennt die Dateien.

## Was du siehst {#what-you-see}

- **Unter dem Chat:** Solange Helfer arbeiten, steht jeder als Zeile da, mit seinem Mochi, seinem Namen, seiner Rolle und dem, was er gerade tut. Ein Klick auf die Zeile öffnet den Chat dieses Helfers.
- **Berichte und Aufträge:** Was ein Helfer berichtet hat und was dein Mochi vergeben hat, ist je eine eingeklappte Zeile, zum Beispiel *Nori hat berichtet* mit den ersten Worten. Mit einem Klick liest du alles.
- **Fragen:** Fragt das Programm eines Helfers vor einem Schritt nach, erscheint die Karte im Chat deines Mochi. Dort beantwortest du sie.
- **Laufende Aufgaben** in der Symbolleiste listet jede offene Sitzung.

Der Mochi oben in der Symbolleiste (<kbd>⌘1</kbd>) führt aus dem Chat eines Helfers immer zurück in deinen eigenen.

## Was ein Helfer darf {#rights}

Ein Helfer arbeitet in deinem Ordner, im geschützten Arbeitsbereich. Vollzugriff bekommt er nur, wenn dein Mochi ihn hat.

- Helfer legen Dateien in deinem Ordner an und ändern sie, wie ein Agent mit **Im Squad-Ordner arbeiten**.
- Hast du deinem Mochi **Vollzugriff** gegeben, haben ihn auch seine Helfer und arbeiten ohne Rückfragen.
- Steht dein Mochi auf **Nur anschauen**, können seine Helfer trotzdem Dateien in deinem Ordner anlegen und ändern. **Nur anschauen** begrenzt, was dein Mochi selbst tut, nicht die Helfer, die er startet.
- Den Computer bedienen Helfer nie. Dieser Schalter wird nicht weitergegeben.

> [!WARNING]
> Vollzugriff für deinen Mochi gilt für alles, was seine Helfer tun, auch für die Schritte, die ein Skill aus dem Marketplace beschreibt. Gib ihn nur, wenn ihn jeder Helfer haben soll. Mehr dazu unter [Zugriffsstufen](access-levels.md).

Bei einem Helfer gibt es nichts einzustellen: keine Einstellungen, keine Routinen, kein **Bearbeiten**. In seinem Chat kannst du mitlesen und schreiben, Aufträge gibt ihm aber dein Mochi.

## Nach der Arbeit {#after-the-work}

- Die Sitzung eines Helfers schließt nach etwa zehn Minuten Ruhe. Sein Chat bleibt.
- Ein Helfer, den einen Tag lang niemand gebraucht hat, wird abgelegt. Gelöscht wird nichts: Braucht dein Mochi dieselbe Rolle wieder, kommt der Helfer mit seinem früheren Chat zurück.
- Du kannst einen Helfer selbst stoppen oder ablegen: Rechtsklick in **Helfer und Chats** und **Stoppen** oder **Ablegen …**. Dein Mochi erfährt, dass du ihn gestoppt hast.

## Helfer und Chats {#helpers-and-chats}

**Werkzeuge › Helfer und Chats** in der Symbolleiste öffnet eine Schublade über dem Chat. Dort liegt, was du selten brauchst:

- oben das Ordner-Menü (Ordner wechseln, hinzufügen oder entfernen; mehr dazu unter [Ordner](first-project.md)),
- dein Mochi, seine Helfer und deine [festen Agenten](agents.md),
- der Squad-Chat, sobald es außer deinem Mochi noch jemanden gibt (mehr dazu unter [Squad-Chat](team-chat.md)),
- **Abgelegte Agenten**: Helfer und Agenten im Archiv,
- **Weitere Chats**: frühere Unterhaltungen.

**+** oben legt einen festen Agenten an. Ein Klick neben die Schublade, auf einen Chat oder <kbd>esc</kbd> schließt sie.

## Helfer und feste Agenten {#helpers-and-permanent-agents}

| | Helfer | Fester Agent |
|---|---|---|
| Wer ihn startet | Dein Mochi, wenn Arbeit es braucht | Du legst ihn einmal an |
| Name und Rolle | Vergibt dein Mochi | Wählst du |
| Einstellungen | Keine | Aufgaben, Charakter, Modell, Rechte, Routinen |
| Danach | Wird von selbst abgelegt | Bleibt, bis du ihn archivierst |

Agenten, die du in einer früheren Version angelegt hast, sind als feste Agenten weiter da. Dein Mochi gibt ihnen die Arbeit, die zu ihrer Rolle passt.
