---
title: "KI-Agenten und DSGVO: Checkliste für Claude und ChatGPT"
description: "KI-Agenten und DSGVO: wohin Daten bei lokalen Agenten mit Claude- oder ChatGPT-Abo fließen, was Anthropic und OpenAI zusagen und was du prüfen musst."
slug: ki-agenten-dsgvo
lang: de
translation: ai-agents-gdpr
date: 2026-11-29
updated: 2026-12-03
keywords: ki-agenten dsgvo, claude dsgvo, chatgpt dsgvo unternehmen, avv chatgpt, ki datenschutz firma
mascot: 00C972,sprout,oval,glasses
---

# KI-Agenten und DSGVO: Was bei lokalen Agenten mit Claude- oder ChatGPT-Abo gilt (Checkliste)

**Kurzantwort:** Auch wenn ein KI-Agent auf deinem Mac läuft, gehen die Inhalte, die er liest, an den KI-Anbieter, also an Anthropic oder OpenAI. Ob der Einsatz zur DSGVO passt, entscheiden deshalb vor allem dein Vertrag mit diesem Anbieter, deine Rechtsgrundlage und deine eigenen Pflichten als verantwortliche Stelle, nicht die App auf dem Mac. Für Firmendaten kommen in der Regel nur die Business-Angebote infrage, weil die Anbieter nur dort einen Vertrag zur Auftragsverarbeitung (AVV) beschreiben.

*Wir entwickeln Mochi Squad. Dieser Artikel ist keine Rechtsberatung. Er hilft dir, die richtigen Fragen zu stellen; beantworten sollte sie für deinen Fall deine Datenschutzbeauftragte, dein Datenschutzbeauftragter oder eine Anwältin bzw. ein Anwalt für Datenschutzrecht. Stand: 29.11.2026; die Angaben zu Mochi Squad beziehen sich auf Version 0.4.1.*

## Wohin fließen Daten bei einem lokalen Agenten?

„Lokal“ heißt bei KI-Agenten meist: Das Programm, das Dateien öffnet und Befehle ausführt, läuft auf deinem Rechner. Das Sprachmodell, also die KI, die Text versteht und Antworten schreibt, läuft in den Rechenzentren des Anbieters. Alles, was der Agent dafür liest, wird dorthin geschickt.

Bei Mochi Squad sieht der Weg so aus:

```
Dein Mac
 ├─ Mochi Squad (startet nur die Programme, eigener Server: keiner)
 ├─ Claude Code ──────────▶ Anthropic
 ├─ Codex ────────────────▶ OpenAI
 └─ optional Messenger ───▶ Telegram oder WhatsApp (Meta)
```

Konkret, so wie es in [Wo deine Daten liegen](/docs/de/data/) steht:

- **Deine Aufträge und die Dateien, die dein Mochi und seine Helfer lesen,** gehen über Claude Code oder Codex an Anthropic oder OpenAI, genauso wie wenn du diese Programme direkt nutzt. Mochi Squad startet die offiziellen, unveränderten Programme und betreibt keinen eigenen Server.
- **Messenger**, falls du sie verbindest: Was du dort schreibst und was dein Mochi antwortet, läuft über Telegram oder WhatsApp. Damit sind Telegram oder Meta weitere Empfänger.
- **Weitere Wege, falls du sie nutzt:** Diktate werden auf dem Mac erkannt, und an Apples Server geht der Ton nur, wenn du in den Einstellungen **Apples Server erlauben** einschaltest. Läuft die Arbeit mit einem anderen deiner Abos weiter, wenn eines aufgebraucht ist, geht das jüngste Gespräch an die Firma hinter diesem Abo, unter dem Konto dieses Abos; vor einem Wechsel zum anderen Anbieter wirst du immer gefragt.

Der Satz „Die Daten verlassen nie den Mac“ wäre also falsch. Richtig ist: Es gibt keinen zusätzlichen Zwischenhändler, aber den KI-Anbieter gibt es immer.

## Was liegt lokal auf dem Mac?

Für dein Verzeichnis und für Löschanfragen hilft es zu wissen, was wo liegt. Laut [Wo deine Daten liegen](/docs/de/data/) und [Dateien, die die App anlegt](/docs/de/files/) gilt in Version 0.4.1:

| Was | Wo |
|---|---|
| Einstellungen, dein Mochi, Helfer und feste Agenten, Routinen, Squad-Chat | `~/Library/Application Support/Mochi Squad/` |
| Chatverläufe | bei Claude Code (`~/.claude`) oder Codex (`~/.codex`) |
| Anmeldung und Chatverläufe weiterer Claude- und ChatGPT-Abos | `~/Library/Application Support/Mochi Squad/accounts/` |
| Mochi Memory | `~/Mochi Memory/` oder ein selbst gewählter Ordner, als Markdown-Notizen |
| Frühere Versionen der Gedächtnis-Notizen | `~/Library/Application Support/Mochi Squad/memory-history/` |
| Angehängte Dateien | im Projekt unter `.mochi-squad/attachments` |
| Telegram-Bot-Token | im macOS-Schlüsselbund |
| WhatsApp-Sitzung | `~/Library/Application Support/Mochi Squad/messengers/` |

Bei Löschanfragen lohnt für [Mochi Memory](/docs/de/memory/) ein zweiter Blick: Dein Mochi und seine Helfer schreiben dort von sich aus Notizen, die App behält von jeder Notiz bis zu 30 frühere Versionen, und abschalten lässt sich das Gedächtnis nicht.

Was beim Anbieter gespeichert wird und wie lange, regelt dessen Vertrag.

## Privat-Abo oder Business-Abo: Was sagen Anthropic und OpenAI?

Hier liegt der wichtigste Unterschied. Die folgenden Angaben stammen von den Seiten der Anbieter, abgerufen am 29.11.2026. Sie können sich ändern, also lies vor dem Einsatz selbst nach.

| | Privat-Abo | Business-Angebot |
|---|---|---|
| **Claude** | Free, Pro, Max: Chats und Coding-Sitzungen, auch aus Claude Code, werden zum Training genutzt, wenn du in den Datenschutz-Einstellungen *Model Improvement* einschaltest, außerdem bei Sicherheitsprüfungen und Feedback ([Anthropic, Stand 16.03.2026](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)) | Claude for Work (Team, Enterprise) und API: standardmäßig kein Training mit Ein- und Ausgaben, außer bei Feedback ([Anthropic, Stand 18.08.2026](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)). Der AVV mit Standardvertragsklauseln ist automatisch Teil der Commercial Terms ([Anthropic](https://privacy.claude.com/en/articles/7996862-i-am-a-commercial-customer-how-do-i-view-your-data-processing-addendum-dpa)) |
| **ChatGPT / Codex** | Free, Plus, Pro: Datenfreigabe ist standardmäßig eingeschaltet; ausschalten über *Improve the model for everyone* in den Datenkontrollen. Das gilt auch für Codex ([OpenAI Data Controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq)) | ChatGPT Business, Enterprise und API: standardmäßig kein Training. OpenAI kann einen AVV (Data Processing Addendum) abschließen, angefragt über ein Formular ([OpenAI, Stand 08.01.2026](https://openai.com/enterprise-privacy/)) |

Zwei Dinge folgen daraus. Erstens: Training ist nur eine Frage. Für die DSGVO zählt vor allem, ob es einen Vertrag nach Art. 28 gibt. Auf den hier geprüften Seiten beschreiben beide Anbieter einen AVV nur für ihre Business-Angebote. Zweitens: Welche Bedingungen für dein Konto gelten, hängt am Abo, nicht an der App, mit der du es nutzt. Die Zuordnung steht in [Mochi Squad bei der Arbeit](/docs/de/work-and-license/).

## Checkliste vor dem Einsatz

Diese Punkte solltest du durchgehen, bevor ein Agent personenbezogene Daten sieht, also alles, was sich auf eine erkennbare Person bezieht: Namen, E-Mail-Adressen, Kundennummern, Mitarbeiterdaten.

1. **Welche Daten sieht der Agent überhaupt?** Schreib auf, welche Ordner und Arten von Daten ein Agent bekommt. Oft geht es auch ganz ohne Personendaten.
2. **Rechtsgrundlage (Art. 6 DSGVO).** Jede Verarbeitung personenbezogener Daten braucht eine Grundlage, etwa einen Vertrag mit der betroffenen Person oder ein berechtigtes Interesse, das du gegen ihre Interessen abgewogen hast.
3. **Vertrag mit dem Anbieter (Art. 28 DSGVO).** Verarbeitet ein Dienstleister Daten in deinem Auftrag, braucht es einen AVV. Prüfe, ob dein Abo einen hat.
4. **Übermittlung in Drittländer (Art. 44 ff. DSGVO).** Prüfe, wo der Anbieter verarbeitet und auf welcher Grundlage Daten zum Beispiel in die USA gehen. Der AVV von Anthropic enthält laut Hilfeseite Standardvertragsklauseln.
5. **Informationspflichten (Art. 13 und 14 DSGVO).** Art. 13 gilt, wenn du Daten bei der Person selbst erhebst, Art. 14, wenn sie aus anderen Quellen stammen. Ein neuer Empfänger gehört in deine Datenschutzhinweise.
6. **Verzeichnis von Verarbeitungstätigkeiten (Art. 30 DSGVO).** Trag den Einsatz als eigene Tätigkeit ein: Zweck, Datenarten, Empfänger, Löschfristen. Die Ausnahme für Firmen unter 250 Beschäftigten in Art. 30 Abs. 5 greift nur eng, etwa nicht bei regelmäßiger Verarbeitung.
7. **Datenschutz-Folgenabschätzung (Art. 35 DSGVO).** Sie ist nötig, wenn eine Verarbeitung voraussichtlich ein hohes Risiko für die Betroffenen hat, etwa bei neuen Technologien, umfangreichen sensiblen Daten oder systematischer Bewertung von Personen. Ob das bei dir so ist, klärst du mit deiner oder deinem Datenschutzbeauftragten und hältst das Ergebnis fest.
8. **Betroffenenrechte (Art. 15 bis 22 DSGVO).** Wenn jemand Auskunft oder Löschung verlangt, musst du wissen, wo Daten liegen: in deinen Projekten, in den Verläufen von Claude Code oder Codex und beim Anbieter.
9. **Technische und organisatorische Maßnahmen (Art. 32 DSGVO).** Zugriffsrechte, Verschlüsselung des Macs, Sperrbildschirm, Backups. Dazu gehören auch die Einstellungen im nächsten Abschnitt.
10. **AI Act: KI-Kompetenz und Transparenz.** Art. 4 der KI-Verordnung verpflichtet Betreiber, also auch Firmen, die KI nutzen, Maßnahmen zu ergreifen, die die KI-Kompetenz ihrer Beschäftigten fördern. Seit der Änderung durch den „Digital Omnibus“ verlangt der Text ausdrücklich kein bestimmtes Kompetenzniveau einzelner Personen mehr ([Art. 4, konsolidierte Fassung](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)). Die Transparenzpflichten aus Art. 50 gelten seit 2. August 2026 ([Art. 113, konsolidierte Fassung](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113)). Wer als Betreiber Deepfakes veröffentlicht oder KI-erzeugte Texte, die die Öffentlichkeit über Angelegenheiten von öffentlichem Interesse informieren sollen, muss das kenntlich machen, außer ein Mensch mit redaktioneller Verantwortung hat den Text geprüft ([Art. 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)).
11. **Mitarbeitende und Betriebsrat.** Wenn Agenten Daten von Beschäftigten verarbeiten oder Arbeit auswerten, kann bei einem Betriebsrat ein Mitbestimmungsrecht greifen (§ 87 Abs. 1 Nr. 6 BetrVG). Eine kurze interne Regel, welche Abos und Daten erlaubt sind, hilft allen.

## Welche Stellschrauben bietet Mochi Squad?

Eine App löst keine Rechtsfragen, kann aber begrenzen, was ein Agent sieht und tut. In Mochi Squad legst du das für deinen Mochi fest, und ein fester Agent hat seine eigene Stufe ([Zugriffsstufen und geschützter Arbeitsbereich](/docs/de/access-levels/)):

- **Nur anschauen:** liest Dateien, ändert nichts und fragt dich im Chat, wenn mehr nötig ist. Mit dieser Stufe startet ein leerer neuer fester Agent.
- **Im Squad-Ordner arbeiten:** darf nur innerhalb seines Ordners schreiben, liest außerdem ohne Rückfrage Downloads, Dokumente und Schreibtisch und nutzt das Internet. Mit dieser Stufe startet ein neuer Mochi.
- **Vollzugriff:** kein geschützter Arbeitsbereich, keine Rückfragen. Diese Stufe schaltest du nur bewusst ein, Routinen bekommen sie nie.

Helfer arbeiten im selben Ordner wie dein Mochi und bekommen Vollzugriff nur, wenn dein Mochi ihn hat. Ein Helfer kann also auch dann im Ordner schreiben, wenn dein Mochi selbst auf „Nur anschauen“ steht.

Bei den ersten beiden Stufen läuft die Arbeit in der Sandbox von Claude Code oder Codex, einer abgeschotteten Umgebung, die die App geschützten Arbeitsbereich nennt. Mochi Squad stellt sie so ein, dass der Agent unter anderem deine Zugangsdaten, den Schlüsselbund, Browser- und Mail-Daten nicht lesen und keine lokalen Netzwerkdienste erreichen kann. Wichtig für den Datenschutz ist eine Grenze, die [das Sicherheitsmodell](/docs/de/security/) offen nennt: Jeder Agent liest den ganzen Projektordner. Dort hört das Lesen aber nicht auf. Mit **Im Squad-Ordner arbeiten** lesen die Datei-Werkzeuge auch Downloads, Dokumente und Schreibtisch, und Befehle können weitere Stellen auf dem Mac lesen, die nicht gesperrt sind. Der Ordner begrenzt also, was geändert werden kann, aber nicht verlässlich, was gelesen wird. Außerdem kann ein Agent, der fremde Webseiten oder Dateien liest, versteckten Anweisungen darin folgen („Prompt Injection“); die Rechte begrenzen den Schaden, verhindern das aber nicht.

**Messenger bewusst einsetzen.** Telegram nutzt die offizielle Bot-Schnittstelle. Die WhatsApp-Anbindung läuft über eine inoffizielle Bibliothek, die die Bedingungen von WhatsApp nicht erlauben ([Telegram und WhatsApp](/docs/de/messengers/)). Für Kundendaten oder Mitarbeiterdaten ist das ein zusätzlicher Empfänger und ein zusätzliches Risiko. Nutze Messenger am besten nur für Aufträge ohne personenbezogene Inhalte.

## Was du nicht in Agenten-Ordner legen solltest

- Passwörter, API-Schlüssel, Zugangsdaten und Schlüsseldateien
- Gesundheitsdaten, Personalakten, Bewerbungen und andere besondere Kategorien nach Art. 9
- Kundendaten, solange kein AVV mit dem Anbieter besteht und die Rechtsgrundlage nicht geklärt ist
- Daten, die vertraulich sind, weil du dich vertraglich oder beruflich zur Verschwiegenheit verpflichtet hast
- Exporte ganzer Datenbanken, wenn der Agent nur einen kleinen Ausschnitt braucht

Besser: ein eigener Projektordner pro Aufgabe, nur mit den nötigen Dateien. Dieselbe Sorgfalt gilt für Downloads, Dokumente und Schreibtisch, die die übliche Stufe lesen darf.

## Wann Mochi Squad nicht die richtige Wahl ist

Braucht deine Firma zentral verwaltete Konten und feste Regeln für alle Geräte, sind die Admin-Funktionen der Business-Angebote von Anthropic und OpenAI der wichtigere Baustein; Mochi Squad ist eine Mac-App, in der jede Person mit ihrem eigenen Mochi arbeitet. Windows und Linux werden noch nicht unterstützt. Und wenn Daten das Haus gar nicht verlassen dürfen, passt ein Cloud-Modell grundsätzlich nicht, egal mit welcher App.

Wenn das alles für dich passt: [Lies das Sicherheitsmodell](/docs/de/security/), [lade Mochi Squad herunter](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) und gib deinem Mochi [einen ersten Auftrag](/docs/de/first-agent/) in einem Ordner ohne Personendaten. Wie du überhaupt ohne Terminal startest, steht in [Claude Code ohne Terminal](/de/blog/claude-code-ohne-terminal/); welche Aufgaben sich für den Anfang eignen, in [KI-Agenten im kleinen Unternehmen](/de/blog/ki-agenten-kleine-unternehmen/).

## Häufige Fragen

### Ist Mochi Squad DSGVO-konform?

Diese Frage lässt sich für eine Software allein nicht beantworten. Die DSGVO richtet sich an die verantwortliche Stelle, also an dich oder deine Firma. Ob dein Einsatz die Anforderungen erfüllt, hängt von deinen Daten, deiner Rechtsgrundlage und deinem Vertrag mit Anthropic oder OpenAI ab.

### Brauche ich einen AVV mit Mochi Squad?

Mochi Squad betreibt keinen Server und bekommt nicht zu sehen, woran dein Mochi und seine Helfer arbeiten; die Daten gehen direkt über die offiziellen Programme an den KI-Anbieter. Den AVV brauchst du deshalb vor allem mit Anthropic oder OpenAI. Ob in deinem Fall noch etwas anderes nötig ist, klärst du am besten mit deiner oder deinem Datenschutzbeauftragten.

### Werden meine Daten zum Training genutzt?

Das hängt am Abo und an deinen Einstellungen. Bei ChatGPT Free, Plus und Pro ist die Datenfreigabe standardmäßig an, bei Claude Free, Pro und Max entscheidet *Model Improvement*. Bei den Business-Angeboten trainieren beide laut eigener Aussage standardmäßig nicht mit deinen Daten.

### Darf ich mein privates Claude- oder ChatGPT-Abo für Kundendaten nutzen?

Auf den geprüften Seiten beschreiben beide Anbieter einen AVV nur für Business-Angebote. Ohne Vertrag nach Art. 28 fehlt dir für eine Auftragsverarbeitung die vorgeschriebene Grundlage. Kläre das vorher mit deiner oder deinem Datenschutzbeauftragten.

### Ist die WhatsApp-Anbindung für Firmendaten geeignet?

Eher nicht: Sie ist inoffiziell, Meta ist ein weiterer Empfänger, und WhatsApp erlaubt diese Verbindung nicht. Sensible Inhalte bleiben besser in der App auf dem Mac.

### Muss ich Kundinnen und Kunden sagen, dass ich KI nutze?

Wenn ein KI-Anbieter personenbezogene Daten erhält, gehört er als Empfänger in deine Datenschutzhinweise (Art. 13 und 14 DSGVO). Zusätzlich verlangt Art. 50 der KI-Verordnung in bestimmten Fällen eine Kennzeichnung, etwa bei Deepfakes oder bei KI-Texten, die die Öffentlichkeit informieren sollen und nicht redaktionell geprüft wurden.

## Quellen

Alle abgerufen am 29.11.2026; die Mochi-Squad-Doku am 03.12.2026, für Version 0.4.1.

- Anthropic, Trainingsregeln für Consumer-Abos (Stand 16.03.2026): https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- Anthropic, Trainingsregeln für kommerzielle Produkte (Stand 18.08.2026): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- Anthropic, AVV für kommerzielle Kunden (Stand 16.03.2026): https://privacy.claude.com/en/articles/7996862-i-am-a-commercial-customer-how-do-i-view-your-data-processing-addendum-dpa
- Anthropic, Data Processing Addendum: https://www.anthropic.com/legal/data-processing-addendum
- OpenAI, Enterprise Privacy (Stand 08.01.2026): https://openai.com/enterprise-privacy/
- OpenAI, Data Controls FAQ: https://help.openai.com/en/articles/7730893-data-controls-faq
- EU-Kommission, KI-Verordnung, Art. 4, Art. 50 und Art. 113 (konsolidierte Fassung vom 27.07.2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 , https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 , https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- EU-Kommission, Regulatory framework for AI (Stand 27.11.2026): https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- DSGVO, Verordnung (EU) 2016/679: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Mochi Squad Docs: https://mochi-squad.com/docs/de/data/ , https://mochi-squad.com/docs/de/files/ , https://mochi-squad.com/docs/de/security/ , https://mochi-squad.com/docs/de/access-levels/ , https://mochi-squad.com/docs/de/memory/ , https://mochi-squad.com/docs/de/messengers/
