---
title: Herunterladen und installieren
summary: So kommt Mochi Squad auf deinen Mac. Das dauert eine Minute, und du brauchst dafür kein Terminal.
app: 0.2.1
---

## Was du brauchst {#what-you-need}

- Einen Mac mit macOS 14 (Sonoma) oder neuer. Es läuft auf Macs mit Apple silicon genauso wie auf Intel-Macs.
- Claude Code mit einem Claude-Abo, in dem es enthalten ist (Pro, Max, Ultra oder ein Team- oder Enterprise-Platz), oder Codex mit einem ChatGPT-Abo (Plus, Pro, Business, Enterprise oder Edu; Free und Go mit engen Limits). Eins von beiden reicht. Mehr dazu unter [Was es kostet](pricing.md#your-plan-what-you-may-already-pay).
- Apples Befehlszeilenwerkzeuge. Falls sie fehlen, installiert die App sie beim ersten Start für dich.
- Nur wenn du WhatsApp nutzen willst: [Node.js](https://nodejs.org) 20 oder neuer.

Mochi Squad selbst ist kostenlos, und API-Schlüssel brauchst du keine.

## Installieren {#install}

1. [Lade Mochi Squad herunter](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg). Ältere Versionen findest du auf der [Release-Seite](https://github.com/fabianheimann5128/mochi-squad/releases).
2. Öffne das Disk-Image.
3. Zieh **Mochi Squad** in den Ordner **Programme**.
4. Starte Mochi Squad aus dem Programme-Ordner.

Das Disk-Image ist mit der Developer ID des Maintainers signiert und von Apple notarisiert. Deshalb öffnet macOS die App, ohne vor einem unbekannten Entwickler zu warnen.

> [!NOTE]
> Der Download enthält Version **0.2.0**, diese Doku beschreibt aber schon **0.2.1**. Die neue Version bekommst du heute nur, wenn du die App selbst aus dem Quellcode baust (siehe unten); als Download folgt sie als Nächstes. Was gerade noch entsteht, steht unter [In Entwicklung](in-development.md).

## Den Download prüfen {#check-the-download}

Beim Öffnen prüft macOS die Signatur von selbst. Wenn du lieber selbst nachsehen willst, kopier die App in den Programme-Ordner und gib dann im Terminal ein:

```bash
spctl --assess --verbose "/Applications/Mochi Squad.app"
```

In der Ausgabe sollte *accepted* und *source=Notarized Developer ID* stehen. Auf der [Release-Seite](https://github.com/fabianheimann5128/mochi-squad/releases) findest du außerdem für jede Datei eine SHA-256-Prüfsumme, und gebaut wird die App aus dem öffentlichen Quellcode.

Weiter geht es mit dem [ersten Start](first-launch.md).

## Die App selbst aus dem Quellcode bauen {#build-it-from-source-instead}

Wenn du die App lieber selbst baust, brauchst du Apples Befehlszeilenwerkzeuge mit Swift 6 oder neuer.

```bash
git clone https://github.com/fabianheimann5128/mochi-squad.git
cd mochi-squad
./setup.sh
```

`setup.sh` prüft, ob alles da ist, baut die App, legt sie unter `~/Applications/Mochi Squad.app` ab und startet sie. Beim ersten Mal dauert das ein paar Minuten. Für ein Update beendest du die App, holst dir mit `git pull` den neuen Stand und startest `./setup.sh` noch einmal.

> [!NOTE]
> Eine selbst gebaute App sucht nicht von allein nach Updates. Das kann nur der signierte Download.

## Deinstallieren {#uninstall}

Beende die App und zieh sie in den Papierkorb. Wenn auch ihre Daten verschwinden sollen, folge der Anleitung unter [Zurücksetzen](data.md#resetting).
