---
title: In Entwicklung
summary: Woran gerade für die nächste Version gebaut wird und was noch in keinem Download steckt. Ausprobieren kannst du es nur, wenn du die App selbst aus dem Quellcode baust.
app: next (in development)
---

> [!NOTE]
> Nichts auf dieser Seite steckt schon in einem Download. Der signierte Download ist noch **0.2.0**, der Rest dieser Anleitung beschreibt **0.2.1**. Diese Funktionen liegen im Entwicklungszweig `iphone-app` und können sich bis zur Veröffentlichung noch ändern.

## Welche Version ist welche {#which-version-is-which}

| Version | Wo du sie bekommst | Was sie ist |
|---|---|---|
| 0.2.0 | [Download](https://github.com/fabianheimann5128/mochi-squad/releases/latest) | Die signierte App, die sich selbst aktualisiert |
| 0.2.1 | Aus dem Quellcode auf `main` bauen ([so geht's](install.md)) | Wird in dieser Anleitung beschrieben und kommt als nächster Download |
| Nächste Version | Aus dem Quellcode im Zweig `iphone-app` bauen | Alles, was unten steht, noch in Entwicklung |

Wenn du die Entwicklungsversion ausprobieren möchtest, baust du sie aus diesem Zweig:

```bash
git clone -b iphone-app https://github.com/fabianheimann5128/mochi-squad.git
cd mochi-squad
./setup.sh
```

Eine selbst gebaute App aktualisiert sich nicht von selbst.

## Mochi auf deinem iPhone {#mochi-on-your-iphone}

Du koppelst die iPhone-App über einen QR-Code mit deinem Mac. Danach kannst du deinem Koordinator schreiben oder mit ihm sprechen, die Fragen deiner Agenten beantworten, eine Aufgabe als Routine speichern und deinen Squad in einem Widget und einer Live-Aktivität sehen.

- **Zum Sprechen gedrückt halten**, wie bei einer Sprachnachricht: Loslassen schickt sie ab, nach links wischen bricht ab, nach oben wischen lässt dich freihändig weitersprechen.
- **Zugestellt und gelesen.** Unter deinen Nachrichten siehst du, wann der Mac sie bekommen hat und wann dein Koordinator sie aufgegriffen hat, und zwar nur dann, wenn das wirklich passiert ist.
- **Nichts geht verloren, nichts läuft doppelt.** Der Mac hebt jede Nachricht vom Handy auf, bis sie erledigt ist. Eine Nachricht geht immer an den Squad, für den sie geschrieben wurde. Ist dieser Squad auf dem Mac nicht mehr offen, fragt dich das Handy, ob du sie noch einmal schicken oder verwerfen möchtest.
- **Du entscheidest nur über das, was du lesen kannst.** Das Handy bietet **Erlauben** oder **Mach** nur an, wenn die ganze Frage oder Aufgabe angekommen ist. Lange Texte öffnest du mit **Alles zeigen**.

## Rechtsklick auf einen Agenten {#right-click-an-agent}

Wenn du in der Liste mit der rechten Maustaste auf einen Agenten klickst, findest du:

- **Neuer Chat …** fängt frisch an, ohne das alte Gespräch. Das macht den Agenten schneller und verbraucht weniger von deinem Abo. Name, Rolle, Rechte und Gedächtnis bleiben erhalten, und der alte Chat bleibt unter *Weitere Chats*.
- **Bearbeiten …** und **Als Routine einplanen …**
- **Gruppe** steckt den Agenten in eine Gruppe (siehe unten).
- **Wissen weitergeben an** schickt einem Kollegen eine kurze Zusammenfassung des letzten Chats dieses Agenten. Kollegen mit mehr Rechten (Vollzugriff, Computer bedienen) sind ausgegraut.
- **Stoppen** erscheint, solange der Agent arbeitet.
- **Archivieren …** ganz unten.

Bei jedem dieser Schritte erklärt dir zuerst ein Fenster, was passieren wird.

## Gruppen in einem Squad {#groups-inside-a-squad}

Agenten, die zusammenarbeiten, kannst du in einer Gruppe bündeln, zum Beispiel *Facebook* mit einem Researcher, einem Reviewer und einem Autor.

- Ein Agent ist in höchstens einer Gruppe. Der Koordinator ist in keiner, denn er ist für den ganzen Squad da.
- In der Liste ist eine Gruppe eine Überschrift, die du zuklappen kannst. Mit einem Rechtsklick darauf benennst du sie um oder löst sie auf.
- Beim Start erfahren die Mitglieder, woran ihre Gruppenkollegen zuletzt gearbeitet haben. Ein Kollege mit mehr Rechten teilt mit schwächeren Mitgliedern, aber Text fließt nie in die andere Richtung zu einem mächtigeren.
- Im Squad-Chat erreichst du mit `@Facebook` jedes Mitglied der Gruppe. Eine Gruppe darf nicht so heißen wie ein Agent oder wie ein Wort wie *all*.

## Archiv {#archive}

Ein archivierter Agent ruht: Er verschwindet aus der Liste und aus dem Squad-Chat, der Koordinator erreicht ihn nicht mehr, seine Sitzung endet und seine Routinen pausieren. Gelöscht wird dabei nichts.

Das Archiv öffnest du mit dem Archiv-Symbol oben in der Liste. Klick dort auf einen archivierten Agenten, dann kannst du:

- **Zurückholen**: Der Agent kommt mit seinen Chats und Einstellungen zurück.
- **Chats löschen …** verschiebt die Chatverläufe des Agenten in den Papierkorb, wo du sie zurückholen kannst, bis du ihn leerst.
- **Agent löschen …** entfernt den Agenten und seine Routinen endgültig. Seine Chats kannst du weiter unter *Weitere Chats* lesen.

## Mochi Memory in Obsidian {#mochi-memory-in-obsidian}

Im Fenster von Mochi Memory findet **Mit Obsidian verbinden** (unten neben dem Ordner) die Tresore, die Obsidian auf deinem Mac kennt. Gibt es mehrere, wählst du einen aus. Das Gedächtnis zieht dann in einen Ordner **Mochi Memory** in diesem Tresor um, und **In Obsidian ansehen** öffnet es dort.

Ein Schalter, der anfangs aus ist, legt fest, ob Agenten deine übrigen Notizen in diesem Tresor lesen dürfen:

- **Aus:** Agenten ohne Vollzugriff können den Tresor weder lesen noch ändern.
- **An:** Sie können ihn lesen, aber nie ändern.
- Der Gedächtnis-Ordner selbst bleibt in beiden Fällen gesperrt. Agenten speichern über die App.
- Eine Änderung gilt für jeden Agenten ab seinem nächsten Start. Einen Agenten mit Vollzugriff schränkt der Schalter nicht ein.

## Vollzugriff ohne Rückfragen {#full-access-without-questions}

Ein Agent, dem du **Vollzugriff** gegeben hast, arbeitet selbstständig, in Claude Code genauso wie in Codex. Er muss nicht bestätigen, dass er seinem Ordner vertraut, und die App beantwortet die Startfragen der Programme für ihn. Jede andere Frage des Programms kommt weiter bei dir an. Der Agent fragt dich nur, bevor er etwas tut, das Geld kostet.

Dein Koordinator kann Vollzugriff beantragen, wenn er einen Agenten für dich anlegt. Der Agent startet dann mit **Im Ordner ändern**, bis du in der App auf **Vollzugriff geben** klickst.

## Weiterarbeiten, wenn ein Abo aufgebraucht ist {#go-on-when-a-plan-is-used-up}

Wenn das Abo eines Agenten an sein Limit kommt, kann er mit einem anderen Abo von dir weitermachen, statt stehen zu bleiben:

- **Welches Abo:** zuerst ein anderes Abo desselben Programms (dann behält der Agent sein Modell), danach das jeweils andere Programm, Claude oder ChatGPT. Infrage kommen nur Abos, bei denen du angemeldet bist und die nicht voll sind.
- **Der Chat geht weiter.** Das Abo, das übernimmt, fasst das Gespräch zusammen, und der Agent macht mit der offenen Aufgabe weiter. Seine eigenen Einstellungen bleiben, wie sie sind.
- **Zurück von selbst.** Sobald sein eigenes Abo wieder von vorn beginnt, wechselt der Agent zurück, sofern er nicht gerade mitten in einer Antwort steckt. Bis dahin steht im Chat, mit welchem Abo er arbeitet, und daneben **Jetzt zurück**.
- **Du entscheidest.** In den Einstellungen wählst du unter den Abos: **Fragen** (voreingestellt, mit einer Karte im Chat), **Selbst wechseln** oder **Warten**.

Routinen wechseln noch nicht, und die Frage erscheint nur auf dem Mac.

## Außerdem neu {#also-new}

- **Codex-Modelle gleich nach der Anmeldung.** Ein frisch angemeldetes Codex bietet seine Modelle sofort an.
- **Mehrere Claude-Abos**, für jeden Agenten einzeln wählbar, so wie bei ChatGPT-Abos.
- **Mochi schaut nach deinen Squads.** Wenn du das in den Einstellungen einschaltest, bemerkt Mochi eine fehlgeschlagene Routine, einen hängenden Agenten oder eine wartende Frage und schlägt vor, was zu tun ist. Es passiert nichts, bevor du Ja sagst.
- **Agenten aus dem Chat.** Bitte deinen Koordinator um einen neuen Agenten: Er legt ihn an, und der Neue stellt sich im Squad-Chat vor.
- **Squads.** Eine Gruppe von Agenten mit ihrem Ordner heißt jetzt überall Squad, und ihr gemeinsamer Chat heißt Squad-Chat.
- **Deine Sprache.** Solange du keine auswählst, richtet sich die App nach deinem Mac.
- **Aufwachen für Routinen.** Auf Wunsch wacht der Mac eine Minute vor einer Routine auf.
