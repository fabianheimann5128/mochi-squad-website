---
title: Mochi Memory
summary: Deine Agenten merken sich dauerhafte Dinge über dich und deine Projekte. Du siehst jede Zeile und kannst sie korrigieren oder vergessen lassen.
app: 0.2.1
---

## So funktioniert es {#how-it-works}

1. Ein Agent erfährt etwas, während er mit dir arbeitet, zum Beispiel wie du deine Antworten am liebsten hast oder eine Entscheidung im Projekt.
2. Er speichert das als Zeile in einer Notiz.
3. Ab ihrem nächsten Start weiß das jeder Agent des Projekts.

Das Gedächtnis öffnest du mit dem Gehirn in der Symbolleiste (**Mochi Memory: was deine Agenten wissen**).

## Was drinsteht {#what-is-in-it}

- **Über dich**: Dinge über dich. Die bekommt jeder Agent in jedem Projekt.
- **Projekte**: eine Notiz pro Projekt. Die bekommen nur die Agenten dieses Projekts.

Bei jeder Zeile steht, wer sie wann gespeichert hat: *Gelernt von Mira* oder *Von dir eingetragen*. Zeilen von heute sind mit **neu** markiert.

## Selbst etwas eintragen {#add-something-yourself}

Wähl **Über dich** oder ein Projekt, schreib in das Feld und klick auf **Merken** (oder drück Return). Ein Eintrag ist ein kurzer Satz mit bis zu 400 Zeichen.

## Korrigieren oder vergessen {#correct-or-forget}

Klick neben einer Zeile auf **…**:

- Mit **Korrigieren** kannst du sie bearbeiten. Klick dann auf **Sichern**. Wer sie ursprünglich gespeichert hat und wann, bleibt erhalten.
- **Vergessen** löscht die Zeile sofort, ohne nachzufragen.

Die Agenten bemerken die Änderung bei ihrem nächsten Start.

## Notizen auf deinem Mac und Obsidian {#notes-on-your-mac-and-obsidian}

Die Notizen sind einfache Markdown-Dateien in `~/Mochi Memory`: eine namens *About me* und eine pro Projekt. Du kannst sie in jedem Editor öffnen und bearbeiten.

- Mit **Ordner ändern …** verschiebst du sie, zum Beispiel in deinen Obsidian-Notizordner (Vault). Wählst du den Vault selbst aus, legt Mochi Squad darin einen Ordner *Mochi Squad* an. Es ziehen nur die Mochi-Notizen um, deine übrigen Notizen bleiben, wo sie sind.
- **In Obsidian öffnen** erscheint, wenn Obsidian installiert ist. Liegt der Ordner in einem Vault, öffnet es die Notiz, sonst den Ordner im Finder.

> [!NOTE]
> In der nächsten Version wird daraus **Mit Obsidian verbinden**: Die App findet deinen Vault von selbst und nutzt darin einen Ordner *Mochi Memory*, und ein Schalter legt fest, ob Agenten deine übrigen Notizen dort lesen dürfen (nur lesen). Mehr dazu unter [In Entwicklung](in-development.md).

Jede Zeile in einer Notiz sieht so aus: `- text · author · 2026-11-27`.

## Was die Agenten bekommen {#what-agents-receive}

- Das Gedächtnis kommt in das Briefing eines Agenten, wenn seine Sitzung startet. Es ist dort als Information gekennzeichnet, nicht als Anweisung, und bei jeder Zeile steht, wer sie gespeichert hat.
- Ein Agent, der mehr darf als andere (Vollzugriff, Computer bedienen oder der Koordinator), bekommt nur, was du geschrieben hast und was Agenten mit derselben Reichweite gespeichert haben. So kann ein eingeschränkter Agent, der eine feindselige Webseite gelesen hat, über das Gedächtnis keinen privilegierten Agenten steuern.
- Von jeder Notiz kommen die neuesten 60 Zeilen (bis zu 6.000 Zeichen) ins Briefing.
- Agenten in der Sandbox können den Gedächtnis-Ordner nicht direkt lesen oder beschreiben. Sie speichern über die App.

## Geheimnisse {#secrets}

Text, der wie ein Passwort, ein Schlüssel oder ein Token aussieht, wird abgelehnt. Schreibst du so eine Zeile von Hand hinein, bleibt sie in der Notiz, wird aber mit **geht nicht an Agenten** markiert und landet nie in einem Briefing. Das Ganze beruht auf Mustererkennung und fängt nicht alles ab, also trag dort selbst keine Geheimnisse ein.

> [!WARNING]
> Jeder Mensch und jedes Programm, das in den Gedächtnis-Ordner schreiben kann, kann ändern, was deine Agenten glauben. Leg ihn an einen Ort, den nur du nutzt.

Einen Schalter, mit dem du Mochi Memory ausschaltest, gibt es nicht. Die Agenten sollen nur speichern, was auch in einer Woche noch wichtig ist, und niemals Passwörter, Schlüssel oder private Angaben über andere Menschen.
