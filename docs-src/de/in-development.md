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
- **Zugestellt** heißt: Der Mac hat die Nachricht auf seiner Festplatte gespeichert. Erst dann bestätigt er sie, und er hebt sie auf, bis sie erledigt ist. Kommt keine Bestätigung, schickt das Handy die Nachricht bis zu 30 Minuten lang von selbst erneut; danach zeigt es sie als nicht zugestellt an, und du kannst sie noch einmal senden.
- **Gelesen** heißt: Der Verlauf des Programms deines Koordinators enthält genau diese Nachricht (bei einem Stichwort wie `#report`: Die Routine ist gestartet). Ohne diesen Beleg bleibt die Nachricht *Zugestellt*.
- **Nicht weitergegeben · nochmal** heißt: Der Mac hat die Nachricht, konnte sie aber nicht übergeben, zum Beispiel weil keine Sitzung sie angenommen hat, die Routine nicht gestartet ist oder sie nach einem Neustart des Mac zu alt war. **Nochmal** schickt sie als neue Nachricht. Eine Nachricht, die einmal an ein Programm übergeben wurde, wird nie von selbst ein zweites Mal übergeben, auch nicht nach einem Neustart.
- **Der richtige Squad.** Nach dem Koppeln sendet das Handy nichts, bis es den Squad des Mac kennt. Eine Nachricht geht immer an den Squad, für den sie geschrieben wurde. Ist dieser Squad auf dem Mac nicht mehr offen, fragt dich das Handy, ob du sie noch einmal schicken oder verwerfen möchtest.
- **Du entscheidest nur über das, was du lesen kannst.** Das Handy bietet **Erlauben** oder **Mach** nur an, wenn die ganze Frage oder Aufgabe angekommen ist. Lange Texte öffnest du mit **Alles zeigen**.
- **Nicht auf dem Sperrbildschirm:** Eine Frage zu einem Ordner zeigt in der Mitteilung den vollständigen Pfad, und du entscheidest sie in der App. Eine Frage, deren Anfang auf dem Bildschirm des Mac nicht zu sehen ist, beantwortest du nur am Mac.

### Die iPhone-App ausprobieren {#trying-the-iphone-app}

Die iPhone-App gibt es noch nicht im App Store. Zum Ausprobieren baust du beide Teile aus dem Zweig `iphone-app`: die Mac-App mit `./setup.sh` (oben) und die iPhone-App in Xcode aus `Mobile/MochiPhone.xcodeproj`, und zwar im iOS-Simulator oder auf deinem eigenen iPhone, signiert mit deinem eigenen Apple-Entwicklerkonto.

- **Im selben Netz.** Eine selbst gebaute Kopie hat keine iCloud-Verbindung. Das Handy erreicht den Mac dann nur im selben lokalen Netzwerk.
- **Unterwegs.** Fassungen mit iCloud verbinden sich zusätzlich über deine eigene private iCloud. Nachrichten zwischen Handy und Mac sind in beiden Fällen Ende-zu-Ende-verschlüsselt, und kein Server von Mochi Squad ist beteiligt.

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

Im Fenster von Mochi Memory findet **Mit Obsidian verbinden** (unten neben dem Ordner) die Obsidian-Notizordner (Vaults), die Obsidian auf deinem Mac kennt. Gibt es mehrere, wählst du einen aus. Das Gedächtnis zieht dann in einen Ordner **Mochi Memory** in diesem Vault um, und **In Obsidian ansehen** öffnet es dort.

Ein Schalter, der anfangs aus ist, legt fest, ob Agenten deine übrigen Notizen in diesem Vault lesen dürfen:

- **Aus:** Agenten ohne Vollzugriff können den Vault weder lesen noch ändern.
- **An:** Sie können ihn lesen, aber nie ändern.
- Der Gedächtnis-Ordner selbst bleibt in beiden Fällen gesperrt. Agenten speichern über die App.
- Eine Änderung gilt für jeden Agenten ab seinem nächsten Start. Einen Agenten mit Vollzugriff schränkt der Schalter nicht ein.

## Vollzugriff ohne Rückfragen {#full-access-without-questions}

Ein Agent, dem du **Vollzugriff** gegeben hast, arbeitet selbstständig, in Claude Code genauso wie in Codex. Er muss nicht bestätigen, dass er seinem Ordner vertraut, und Start- und Freigabefragen der Programme beantwortet die App für ihn. Echte Auswahlfragen des Programms bleiben bei dir. Vor kostenpflichtigen Aktionen soll der Agent dich fragen; das ist eine Anweisung an das Modell, keine Sperre für deine Rechnung (siehe [Was es kostet](pricing.md)).

Dein Koordinator kann Vollzugriff beantragen, wenn er einen Agenten für dich anlegt. Der Agent startet dann mit **Im Ordner ändern** (in 0.2.1: **Im Projekt ändern**), bis du in der App auf **Vollzugriff geben** klickst.

## Weiterarbeiten, wenn ein Abo aufgebraucht ist {#go-on-when-a-plan-is-used-up}

Wenn das Abo eines Agenten an sein Limit kommt, kann er mit einem anderen Abo von dir weitermachen, statt stehen zu bleiben:

- **Welches Abo:** zuerst ein anderes Abo desselben Programms (dann behält der Agent sein Modell), danach das jeweils andere Programm, Claude oder ChatGPT. Infrage kommen nur Abos, bei denen du angemeldet bist und die nach dem zuletzt bekannten Stand unter 95 % liegen.
- **Der Chat geht weiter** mit der offenen Aufgabe; die eigenen Einstellungen des Agenten bleiben, wie sie sind.
- **Deine Inhalte gehen an das andere Abo.** Um die Zusammenfassung zu schreiben, bekommt das übernehmende Abo den jüngsten Teil des Gesprächs im Wortlaut, bis zu etwa 60.000 Zeichen, einmal, beim Wechsel. Gehört dieses Abo zum anderen Anbieter, gehen deine Inhalte an OpenAI statt an Anthropic oder umgekehrt, und zwar unter dem Konto dieses Abos, das auch ein privates sein kann. Die Zusammenfassung hat höchstens 6.000 Zeichen (ein Chat, der zu kurz zum Zusammenfassen ist, geht unverändert mit); der alte Chat bleibt auf deinem Mac lesbar, aber was die Zusammenfassung weglässt, kennt der Agent nicht mehr.
- **Die Karte sagt es.** Vor einem Wechsel, der gefragt wird, nennt eine Karte im Chat das Abo, seine Firma und das Modell und sagt, dass der Chat im Wortlaut dorthin geht.
- **Du entscheidest.** In den Einstellungen wählst du unter den Abos: **Fragen** (voreingestellt), **Selbst wechseln** oder **Warten** (der Agent pausiert, bis sein eigenes Abo wieder von vorn beginnt, und nichts geht an ein anderes Abo). **Selbst wechseln** wechselt ohne Klick nur zu einem anderen Abo desselben Programms, und nur, wenn die Verbrauchszahlen dieses Programms das Limit bestätigen. Ein Wechsel zum anderen Programm und damit zu einer anderen Firma wird immer vorher gefragt. Das Häkchen „Ab jetzt ohne Nachfrage …“ gibt es nur bei einem Wechsel innerhalb eines Programms, und es gilt für alle Squads. Für vertrauliche Arbeit, oder wenn Firmen- und Privatabos nebeneinander angemeldet sind, wählst du besser **Warten** oder **Fragen**.
- **Zurück von selbst.** Sobald sein eigenes Abo wieder von vorn beginnt, wechselt der Agent auf dieselbe Weise zurück, sofern er nicht gerade mitten in einer Antwort steckt: Der Chat, den er inzwischen geschrieben hat, geht zum Zusammenfassen an sein eigenes Abo. Bis dahin steht im Chat, mit welchem Abo er arbeitet, und daneben **Jetzt zurück**. Ein gestoppter Agent kehrt ohne Lauf zurück; sein nächster Start läuft mit dem eigenen Abo in einem neuen Chat.
- **Entfernte Abos.** Entfernst du ein Abo, enden alle Wechsel dorthin; der Agent fällt nie still auf deine Hauptanmeldung zurück.

Routinen bleiben immer beim eigenen Abo des Agenten, unbeaufsichtigt geht also nichts an ein anderes Abo. Wissen weitergeben fasst mit dem Abo zusammen, das den Chat geschrieben hat. Die Frage erscheint nur auf dem Mac.

## Außerdem neu {#also-new}

- **Codex-Modelle gleich nach der Anmeldung.** Ein frisch angemeldetes Codex bietet seine Modelle sofort an.
- **Mehrere Claude-Abos**, für jeden Agenten einzeln wählbar, so wie bei ChatGPT-Abos.
- **Mochi schaut nach deinen Squads.** Wenn du das in den Einstellungen einschaltest, bemerkt Mochi eine fehlgeschlagene Routine, einen hängenden Agenten oder eine wartende Frage und schlägt vor, was zu tun ist. Es passiert nichts, bevor du Ja sagst.
- **Agenten aus dem Chat.** Bitte deinen Koordinator um einen neuen Agenten: Er legt ihn an, und der Neue stellt sich im Squad-Chat vor.
- **Squads.** Eine Gruppe von Agenten mit ihrem Ordner heißt jetzt überall Squad, und ihr gemeinsamer Chat heißt Squad-Chat. Die Zugriffsstufe **Im Projekt ändern** heißt jetzt **Im Ordner ändern**.
- **Deine Sprache.** Solange du keine auswählst, richtet sich die App nach deinem Mac.
- **Aufwachen für Routinen.** Auf Wunsch wacht der Mac eine Minute vor einer Routine auf.
