---
title: Projekte
summary: Ein Projekt ist ein Ordner, in dem deine Agenten arbeiten. Du kannst weitere Projekte hinzufügen, zwischen ihnen wechseln oder eins wieder entfernen.
app: 0.2.1
---

## Was ein Projekt ist {#what-a-project-is}

Jedes Projekt ist ein Ordner auf deinem Mac und hat einen eigenen Koordinator, eigene Agenten und einen eigenen Squad-Chat. Lesen dürfen alle Agenten alles in ihrem Projektordner, schreiben aber nur die, denen du es erlaubst. Wie das geht, steht unter [Zugriffsstufen](access-levels.md).

## Projekt wechseln, hinzufügen oder entfernen {#switch-add-or-remove-a-project}

Klick oben in der Chatliste auf den Namen des Projekts. Im Menü findest du:

- deine Projekte, wobei das gerade geöffnete einen Haken hat,
- **Projektordner hinzufügen …**, wenn du einen weiteren Ordner wählen willst,
- **Im Finder zeigen**, um den aktuellen Ordner zu öffnen,
- **Projekt aus Mochi Squad entfernen …**, sobald du mehr als ein Projekt hast.

Sobald du ein neues Projekt öffnest, bekommt es seinen eigenen Koordinator.

Wenn du ein Projekt entfernst, verschwinden seine Agenten und deren Routinen aus Mochi Squad. Der Ordner selbst und die Chatverläufe bleiben auf deinem Mac erhalten.

## Welche Ordner erlaubt sind {#which-folders-are-allowed}

Mochi Squad lässt keine Ordner zu, in denen Agenten an deine Zugangsdaten oder an Systemdateien herankämen. Dazu gehören:

- dein Benutzerordner selbst und alle Ordner darüber,
- `~/Library` und `~/Applications`,
- versteckte Ordner in deinem Benutzerordner, zum Beispiel `~/.ssh`, `~/.claude` oder `~/.codex`.

Nimm stattdessen einen Ordner innerhalb deines Benutzerordners, etwa `~/Mochi Squad` oder `~/Documents/My Project`.

> [!WARNING]
> Jeder Agent kann den gesamten Projektordner lesen. Leg dort deshalb nichts Geheimes ab, zum Beispiel keine `.env`-Datei mit Schlüsseln für den Live-Betrieb.
