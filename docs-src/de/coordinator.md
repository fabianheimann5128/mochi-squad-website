---
title: Der Koordinator und seine Werkzeuge
summary: Was der Koordinator mit seinen eingebauten Werkzeugen sehen und tun kann, und wo seine Grenzen liegen.
app: 0.2.1
---

## Seine Werkzeuge {#its-tools}

Der Koordinator spricht über einen kleinen Tool-Server auf deinem Mac mit Mochi Squad. Er hat sieben Werkzeuge:

| Werkzeug | Was es tut |
|---|---|
| `list_projects` | Listet die Projektordner in Mochi Squad auf. |
| `overview` | Zeigt jedes Projekt: Agenten, woran sie arbeiten, offene Sitzungen, Routinen und die letzten Läufe der Routinen. Nur lesend. |
| `list_agents` | Listet die Agenten eines Projekts auf. |
| `start_named_agent` | Gibt einem bestimmten Agenten eine Aufgabe. Dabei setzt es die offene Sitzung des Agenten fort oder startet eine neue. |
| `list_jobs` | Listet die laufenden Sitzungen aller Projekte und ihren Zustand auf. |
| `list_chats` | Listet die gespeicherten Chats eines Projekts auf. |
| `read_chat` | Liest die letzten Nachrichten eines gespeicherten Chats. |

Außer diesem lädt ein Koordinator keine weiteren Tool-Server.

## Was du ihn fragen kannst {#what-you-can-ask-it}

- *Woran arbeiten gerade alle?*
- *Bitte Otto, die README zu aktualisieren, und sag mir Bescheid, wenn er fertig ist.*
- *Was hat die Morgen-Routine gefunden?*
- *Lies den Chat von gestern mit Mira und fass ihn zusammen.*

## Grenzen {#limits}

- Er verteilt höchstens 24 Aufgaben pro halbe Stunde und Projekt, und dieses Kontingent teilt er sich mit den Nachrichten der Agenten selbst.
- Einem Agenten mit Vollzugriff oder Computerbedienung kann er nur dann eine Aufgabe geben, wenn er selbst dasselbe darf. Sonst bittet er dich, diesem Agenten direkt zu schreiben.
- Er legt keine Agenten an. Gibt es keinen passenden Agenten, schlägt er dir vor, einen anzulegen.
- Was er in Dateien tun darf, richtet sich nach seiner eigenen [Zugriffsstufe](access-levels.md). Standardmäßig liest er nur.

## Vom Handy aus {#from-your-phone}

Eine Nachricht aus [Telegram oder WhatsApp](messengers.md) erreicht den Koordinator eines Projekts und sonst niemanden, und zwar mit den Rechten, die du ihm gegeben hast. Wer dein entsperrtes Handy hat, kann ihm Aufgaben geben, also wähl seine Zugriffsstufe mit Bedacht.

## Sicherheit {#security}

Jede Sitzung des Koordinators bekommt ihren eigenen Schlüssel für den Tool-Server. Er wird beim Start der Sitzung erzeugt und an ihrem Ende wieder entzogen. Der Server lauscht nur auf deinem Mac und lehnt Anfragen aus einem Browser ab. Einzelheiten findest du unter [Sicherheit](security.md).
