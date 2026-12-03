---
title: Ordner
summary: Dein Mochi arbeitet in einem Ordner, den die App Squad nennt. Du kannst weitere hinzufügen, zwischen ihnen wechseln oder einen entfernen.
app: 0.4.1
---

## Was ein Squad ist {#what-a-project-is}

Ein Squad ist ein Ordner auf deinem Mac, in dem dein Mochi arbeitet. Jeder Ordner hat seinen eigenen Chat mit deinem Mochi, eigene Helfer und, wenn du welche angelegt hast, eigene feste Agenten. Dein Mochi heißt in allen gleich.

Dein Mochi und seine Helfer dürfen alles im Ordner lesen. Mit den üblichen Rechten legen sie dort auch Dateien an und ändern sie. Mehr dazu unter [Zugriffsstufen](access-levels.md).

Den meisten reicht ein Ordner. Mehrere lohnen sich, wenn du Dinge trennen willst, zum Beispiel Arbeit und Privates oder einen Ordner je Kunde.

## Ordner wechseln, hinzufügen oder entfernen {#switch-add-or-remove-a-project}

Öffne in der Symbolleiste **Werkzeuge › Helfer und Chats** und klick oben in der Schublade auf den Namen des Ordners. Im Menü findest du:

- deine Ordner, wobei der gerade geöffnete einen Haken hat,
- **Squad hinzufügen …**, wenn du einen weiteren Ordner wählen willst,
- **Im Finder öffnen**, um den aktuellen Ordner zu öffnen,
- **Squad aus Mochi Squad entfernen …**, sobald du mehr als einen hast.

Sobald du einen neuen Ordner öffnest, bekommt er seinen eigenen Chat mit deinem Mochi.

Wenn du einen Ordner aus Mochi Squad entfernst, verschwinden seine Helfer, Agenten und deren Routinen aus der App. Der Ordner selbst und die Chatverläufe bleiben auf deinem Mac erhalten.

## Welche Ordner erlaubt sind {#which-folders-are-allowed}

Mochi Squad lässt keine Ordner zu, in denen dein Mochi an deine Zugangsdaten oder an Systemdateien herankäme. Dazu gehören:

- dein Benutzerordner selbst und alle Ordner darüber,
- `~/Library` und `~/Applications`,
- versteckte Ordner in deinem Benutzerordner, zum Beispiel `~/.ssh`, `~/.claude` oder `~/.codex`.

Nimm stattdessen einen Ordner innerhalb deines Benutzerordners, etwa `~/Mochi Squad` oder `~/Documents/My Project`.

> [!WARNING]
> Dein Mochi, jeder Helfer und jeder Agent kann den gesamten Ordner lesen. Leg dort deshalb nichts Geheimes ab, zum Beispiel keine `.env`-Datei mit Schlüsseln für den Live-Betrieb.
