---
title: Sicherheitsmodell
summary: Wovor Mochi Squad dich schützt, wovor nicht, und wie du eine Sicherheitslücke meldest. Den vollständigen Text findest du in SECURITY.md.
app: 0.7.0
---

Diese Seite fasst das Wichtigste zusammen. Die vollständige und verbindliche Beschreibung steht in [SECURITY.md](https://github.com/fabianheimann5128/mochi-squad/blob/main/SECURITY.md) im Repository.

## Eine Sicherheitslücke melden {#report-a-vulnerability}

Bitte eröffne dafür kein öffentliches Issue, sondern nutze **Report a vulnerability** im Tab *Security* des [Repositorys](https://github.com/fabianheimann5128/mochi-squad/security). Eine Antwort bekommst du innerhalb weniger Tage.

## Das Wichtigste in Kürze {#in-short}

- **Von Anfang an in der Sandbox.** Agenten mit **Nur anschauen** oder **Im Squad-Ordner arbeiten** laufen in einem geschützten Arbeitsbereich, der Sandbox von Claude Code oder Codex. Dort können sie weder deine Zugangsdaten lesen noch außerhalb des Squad-Ordners schreiben, sie können die Programmeinstellungen und Git-Hooks darin nicht ändern und erreichen keine lokalen Netzwerk-Ports. Startet die Sandbox nicht, beendet sich das Programm.
- **Vollzugriff und die Bedienung des Computers schaltest du bewusst ein.** Damit fallen die Schutzmaßnahmen weg. Routinen bekommen diese Rechte nie.
- **Helfer arbeiten im Ordner, in der Sandbox.** Vollzugriff bekommen sie nur, wenn dein Mochi ihn hat: Vollzugriff für deinen Mochi geht auf die Helfer über, die er startet, auch für die Schritte, die ein Skill aus dem Mochi Store beschreibt; die Bedienung des Computers nie. Ein Helfer bekommt nie mehr Rechte als dein Mochi: Darf dein Mochi nur anschauen, schauen seine Helfer auch nur an. Nur eine laufende Sitzung deines Mochi kann Helfer starten.
- **Rückfragen landen bei dir.** Wenn ein Programm vor einer Aktion nachfragt, entscheidest du über eine Karte im Chat. Bevor deine Antwort rausgeht, prüft die App, ob die Frage noch dieselbe ist.
- **Keine Zugangsdaten.** Mochi Squad speichert weder Passwörter noch Tokens deiner Abos. Das Telegram-Token liegt in deinem Schlüsselbund.
- **Agenten können deinem Mochi keine Aufträge geben.** Das kannst nur du. Der Bericht eines Helfers erreicht ihn als Information gekennzeichnet, nicht als Anweisung. Agenten mit mehr Rechten nehmen Aufträge nur von dir oder von Agenten mit denselben Rechten an.
- **Die Werkzeuge deines Mochi** sind nur auf deinem Mac erreichbar, brauchen für jede Sitzung einen eigenen Schlüssel und lehnen Anfragen aus einem Browser ab.
- **Routinen bekommen weniger Vertrauen.** Sie laden keine Hooks und keine Tool-Server, die ein Projekt mitbringt, und ins Internet dürfen sie nur, wenn du es erlaubst.
- **Das Gedächtnis ist als Information gekennzeichnet.** Im Briefing steht bei jeder Zeile, wer sie gespeichert hat, und Agenten mit mehr Rechten bekommen nur Zeilen von dir oder von Agenten mit denselben Rechten. Den Gedächtnis-Vault selbst liest jeder Agent; Agenten mit **Im Squad-Ordner arbeiten** oder Vollzugriff schreiben seine Notizen auch direkt. In einem Obsidian-Vault ist es anders: Agenten ohne Vollzugriff schreiben dort nie Notizen und halten Dinge über die App fest, und sie lesen die Notizen nur, wenn du Agenten deine übrigen Obsidian-Notizen lesen lässt; sonst bekommen sie das Gedächtnis über ihr Briefing. Jede Notiz behält ihre früheren Versionen, und neue Zeilen, die wie ein Passwort, ein Schlüssel oder ein Token aussehen, werden entfernt. Mehr dazu unter [Mochi Memory](memory.md#secrets).
- **Einmal vormachen nimmt nur auf, solange du zusiehst.** Eine Kapsel oben am Bildschirm zeigt es die ganze Zeit; Tastenanschläge, Passwortfelder, Passwort-Apps, der Schlüsselbund und Mochi Squad selbst werden nie aufgenommen. Du siehst jedes Bild, bevor etwas an die KI des Agenten geht. Mehr dazu unter [Einmal vormachen](show-me.md).
- **Beobachter sind Vorschläge.** Nichts läuft, bevor du auf **Starten** drückst. Ein Beobachter ist eine Routine mit den Regeln für Routinen, hat die Anweisung, nie etwas zu schicken, zu kaufen, zu veröffentlichen oder zu löschen, ohne dich zu fragen, und ist von 22 bis 7 Uhr still. Mehr dazu unter [Beobachter](watchers.md).
- **Messenger erreichen nur deinen Mochi**, und zwar nur von dem einen Telegram-Konto aus, das du bestätigt hast, oder aus deinem eigenen Chat *Nachricht an mich selbst* in WhatsApp. Nachrichten von allen anderen werden ignoriert und bekommen keine Antwort.
- **Skills aus dem Mochi Store sind Text.** Einen zu lernen schreibt eine `SKILL.md` in deine Skill-Bibliothek. Dabei entstehen keine Agenten, es ändern sich keine Rechte, und nichts läuft von selbst. Der Katalog kommt nur aus dem Repository des Projekts.
- **Signierte Updates.** Der Download ist signiert und notarisiert. Ein Update wird nur installiert, wenn es die Signatur des Projekts trägt und du vorher zugestimmt hast.

## Bekannte Grenzen {#known-limits}

- **Prompt Injection.** Ein Agent, der Webseiten oder fremde Dateien liest, kann darin versteckten Anweisungen folgen. Die Rechte begrenzen den möglichen Schaden, verhindern ihn aber nicht. Wichtige Projekte solltest du deshalb mit einer Versionsverwaltung sichern.
- **Direkt geschriebene Gedächtnis-Notizen.** Ein Agent, der den Gedächtnis-Vault beschreiben darf und etwas Feindseliges liest, kann es in eine Notiz schreiben, die später andere Agenten lesen, auch solche mit mehr Rechten. Die Notizen sind als Information gekennzeichnet und nicht als Anweisung, aber das ist eine Bitte an das Modell, keine Sperre. Gib **Im Squad-Ordner arbeiten** und Vollzugriff nur Agenten, deren Quellen du vertraust, und schau in den früheren Versionen einer Notiz nach, was sich geändert hat.
- **Lesen im Ordner.** Jeder Agent kann den gesamten Ordner seines Squads lesen. Leg dort also nichts Geheimes ab.
- **Deine eigenen Tool-Server** laufen außerhalb der Sandbox.
- **Fremde Projekte** können Einstellungen für Claude Code oder Codex mitbringen. Wenn das Programm fragt, ob du einem Projekt vertraust, sag nur bei Projekten Ja, deren Herkunft du kennst.
- **Die Sandbox gehört zum Programm.** Wie gut sie schützt, hängt von deiner Version von Claude Code oder Codex ab.
- **Keine Trennung zwischen macOS-Benutzern.** Vor anderen Programmen, die unter deinem eigenen Benutzerkonto laufen, schützt Mochi Squad nicht.

Die vollständige Liste mit allen Begründungen steht in [SECURITY.md](https://github.com/fabianheimann5128/mochi-squad/blob/main/SECURITY.md#known-limits).
