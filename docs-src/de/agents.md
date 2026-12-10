---
title: Feste Agenten
summary: Ein Agent, den du selbst anlegst, mit festem Namen, Job und Charakter. Die meisten brauchen nie einen; die Arbeit machen dein Mochi und seine Helfer.
app: 0.7.0
---

## Wann du einen willst {#when-you-want-one}

Dein Mochi startet [Helfer](helpers.md) von selbst, also brauchst du keine Agenten, damit Arbeit erledigt wird. Ein fester Agent lohnt sich, wenn du jemanden willst, der bleibt: mit festem Namen, eigenen Aufgaben und eigenem Charakter und eigenen [Routinen](routines.md).

Agenten, die du in einer früheren Version angelegt hast, sind feste Agenten. Sie sind alle noch da, unter **Werkzeuge › Helfer und Chats**. Dein Mochi gibt ihnen die Arbeit, die zu ihrer Rolle passt.

## Einen anlegen {#create-one}

- Öffne **Werkzeuge › Helfer und Chats** und klick auf **+** (**Neuer fester Agent**). Ein Assistent fragt nach Name, Job, Aufgaben, Charakter, Anbieter und Modell und nach den Rechten.
- Oder bitte deinen Mochi ausdrücklich darum: *Leg eine feste Texterin namens Lena an.* Mehr dazu unter [Feste Agenten auf Wunsch](coordinator.md#creating-agents).

## Einen Agenten bearbeiten {#edit-an-agent}

Öffne den Chat des Agenten (über **Helfer und Chats**) und klick oben auf seinen Namen (**Bearbeiten**). Dort kannst du Folgendes ändern:

| Feld | Was es bedeutet |
|---|---|
| **Name** | So sprichst du ihn an. Der Name darf im Ordner nur einmal vorkommen. |
| **Job** | Seine Jobbezeichnung, die neben dem Namen steht. |
| **Aufgaben** | Was er tun soll und worauf er achten soll. |
| **Charakter** | Wenn du willst, ein paar Stichworte dazu, wie er klingen und arbeiten soll. |
| **Anbieter** | **Claude** (läuft in Claude Code) oder **ChatGPT** (läuft in Codex). |
| **Modell** | Das Modell und die Denktiefe. |
| **Claude-Abo** oder **ChatGPT-Abo** | Mit welchem deiner Abos der Agent arbeitet, wenn du für sein Programm [weitere Abos](chatgpt-plans.md) hinzugefügt hast. |
| **Rechte** | **Nur anschauen**, **Im Squad-Ordner arbeiten** (mit *Empfohlen* markiert) oder **Vollzugriff**, jeweils mit einem Satz dazu, was das bedeutet. Mehr dazu unter [Zugriffsstufen](access-levels.md). |
| **Computer** | Ob er den Computer bedienen darf. Mehr dazu unter [Den Computer bedienen](computer-use.md). |

Klick auf **Speichern**.

Deinen Mochi bearbeitest du genauso, mit einem Klick auf seinen Namen in seinem Chat. Bei einem Helfer gibt es nichts zu bearbeiten: Sein Name ist kein Knopf.

## Modelle {#models}

Dein Mochi, Helfer und feste Agenten nutzen dieselben Modelle.

**Mit Claude Code:**

- **Fable 5.2**, das leistungsstärkste,
- **Opus 5.5**, ein starker Allrounder,
- **Sonnet 5.5** und **Haiku 5.5**, die schneller sind und dein Abo weniger belasten,
- **Opus**, **Sonnet** oder **Haiku** „immer das neueste“, die jeweils dem neuesten Modell ihrer Familie folgen.

**Mit Codex:** die Modelle, die deine Codex-Installation meldet, unter ihren echten Namen. Kennt Codex seine Modelle noch nicht (direkt nach der Installation), gilt die Voreinstellung von Codex.

Für einen Helfer wählt dein Mochi das Modell, das zur Arbeit passt.

### Denktiefe {#reasoning-depth}

Neben dem Modell legst du fest, wie gründlich nachgedacht wird. Mit **Denktiefe automatisch** überlässt du das dem Programm.

- Claude-Modelle bieten **low**, **medium**, **high**, **xhigh** und **max**. Bei Haiku gibt es keine Auswahl.
- Codex-Modelle bieten die Stufen, die das jeweilige Modell meldet.

Je gründlicher nachgedacht wird, desto langsamer geht es und desto mehr verbraucht es von deinem Abo.

## Das Aussehen {#the-look}

In **Bearbeiten** gibt der Würfel-Knopf (**Aussehen würfeln**) dem Mochi ein zufälliges Aussehen. **Aussehen anpassen** öffnet ein kleines Studio, **Mochi gestalten**, mit den Tabs **Form**, **Kopf**, **Augen**, **Extra** und **Farbe**; jede Wahl siehst du sofort am Mochi, und **Überrasch mich** würfelt eine Kombination.

## Änderungen während einer laufenden Sitzung {#changes-while-a-session-runs}

Wie dein Mochi oder ein Agent eingestellt ist, steht fest, sobald seine Sitzung startet. Änderst du etwas, während eine Sitzung läuft, steht im Chat *Du hast Mira geändert. Die laufende Sitzung arbeitet noch mit den alten Einstellungen.* Klick auf **Agent neu starten**, damit die Änderung gilt. Codex beginnt beim Neustart einen neuen Chat.

Nimmst du Rechte weg, ist das anders: Die laufende Sitzung endet sofort, damit die geringeren Rechte gleich gelten.

Das Modell, die Rechte und **Bildschirm bedienen** kannst du auch direkt im [Tab „Aktivität“](context-and-computer.md#activity) der rechten Spalte umstellen.

## Einen Agenten entfernen {#remove-an-agent}

Klick in **Bearbeiten** auf den Papierkorb und bestätige mit **Agent entfernen**. Seine Routinen werden dabei mit entfernt. Seine Chatverläufe bleiben unter **Weitere Chats** erhalten. Deinen Mochi kannst du nicht entfernen.

Willst du einen Agenten nur beiseitelegen, ohne ihn zu entfernen, dann [archiviere](#archive) ihn.

## Rechtsklick auf einen Agenten {#right-click-an-agent}

Wenn du in **Helfer und Chats** mit der rechten Maustaste auf einen festen Agenten klickst, findest du:

- **Neuer Chat …** fängt frisch an, ohne das alte Gespräch. Das macht den Agenten schneller und verbraucht weniger von deinem Abo. Name, Rolle, Rechte und Gedächtnis bleiben erhalten, und der alte Chat bleibt unter **Weitere Chats**.
- **Bearbeiten …** öffnet seine Einstellungen; **Als Routine einplanen …** legt eine neue [Routine](routines.md) für ihn an.
- **Gruppe** steckt den Agenten in eine Gruppe: **Neue Gruppe …**, eine vorhandene Gruppe oder **Aus der Gruppe nehmen** (siehe unten).
- **Wissen weitergeben an** schickt einem Kollegen eine kurze Zusammenfassung des letzten Chats dieses Agenten. Kollegen mit mehr Rechten (Vollzugriff, Computer bedienen) sind ausgegraut.
- **Stoppen** erscheint, solange der Agent arbeitet.
- **Archivieren …** ganz unten.

Ein Rechtsklick auf einen Helfer bietet nur **Stoppen** und **Ablegen …**. Bei jedem dieser Schritte erklärt dir zuerst ein Fenster, was passieren wird.

## Gruppen {#groups}

Feste Agenten, die zusammenarbeiten, kannst du in einer Gruppe bündeln, zum Beispiel *Facebook* mit einem Researcher, einem Reviewer und einem Autor.

- Ein Agent ist in höchstens einer Gruppe. Dein Mochi ist in keiner.
- In der Liste ist eine Gruppe eine Überschrift, die du zuklappen kannst. Mit einem Rechtsklick darauf findest du **Gruppe umbenennen …** und **Gruppe auflösen**.
- Beim Start erfahren die Mitglieder, woran ihre Gruppenkollegen zuletzt gearbeitet haben. Ein Kollege mit mehr Rechten teilt mit schwächeren Mitgliedern, aber Text fließt nie in die andere Richtung zu einem mächtigeren.
- Im [Squad-Chat](team-chat.md) erreichst du mit `@Facebook` jedes Mitglied der Gruppe. Eine Gruppe darf nicht so heißen wie ein Agent oder wie ein Wort wie *all*.

## Archiv {#archive}

Ein archivierter Agent ruht: Er verschwindet aus der Liste und aus dem Squad-Chat, dein Mochi erreicht ihn nicht mehr, seine Sitzung endet und seine Routinen pausieren. Gelöscht wird dabei nichts. Helfer kommen nach einem Tag ohne Arbeit von selbst dorthin.

In **Helfer und Chats** öffnet die Zeile **Abgelegte Agenten** am Ende der Liste das Archiv. Klick dort auf einen archivierten Agenten, dann kannst du:

- **Zurückholen**: Der Agent kommt mit seinen Chats und Einstellungen zurück.
- **Chats löschen …** verschiebt die Chatverläufe des Agenten in den Papierkorb, wo du sie zurückholen kannst, bis du ihn leerst.
- **Agent löschen …** entfernt den Agenten und seine Routinen endgültig. Seine Chats kannst du weiter unter **Weitere Chats** lesen.
