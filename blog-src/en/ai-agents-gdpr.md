---
title: "AI Agents and GDPR: A Checklist for Claude and ChatGPT"
description: "AI agents and GDPR: where data goes when local agents use a Claude or ChatGPT plan, what Anthropic and OpenAI commit to, and what you still have to check."
slug: ai-agents-gdpr
lang: en
translation: ki-agenten-dsgvo
date: 2026-11-29
updated: 2026-12-03
keywords: ai agents gdpr, is claude gdpr compliant, chatgpt gdpr business, local ai agent data privacy
mascot: 00C972,sprout,oval,glasses
---

# AI agents and GDPR: what applies when local agents use Claude or ChatGPT (checklist)

**In short:** Even when an AI agent runs on your Mac, the content it reads is sent to the AI provider, Anthropic or OpenAI. Whether your use fits the GDPR therefore depends mainly on your contract with that provider, your legal basis and your own duties as the controller, not on the app on your Mac. For business data, the business plans are usually the only option, because those are the only plans for which the providers describe a data processing agreement (DPA).

*We build Mochi Squad. This article is not legal advice. It helps you ask the right questions; for your own case, take them to your data protection officer or a lawyer who specialises in data protection. As of 29 November 2026; statements about Mochi Squad refer to version 0.4.1.*

## Where does data go with a local agent?

With AI agents, "local" usually means that the program that opens files and runs commands sits on your computer. The language model, the AI that understands text and writes the answers, runs in the provider's data centres. Everything the agent reads for a task is sent there.

With Mochi Squad, the path looks like this:

```
Your Mac
 ├─ Mochi Squad (only starts the programs, own server: none)
 ├─ Claude Code ──────────▶ Anthropic
 ├─ Codex ────────────────▶ OpenAI
 └─ optional messenger ───▶ Telegram or WhatsApp (Meta)
```

In detail, as described in [where your data is](/docs/data/):

- **Your tasks and the files your Mochi and its helpers read** go to Anthropic or OpenAI through Claude Code or Codex, exactly as when you use those programs directly. Mochi Squad starts the official, unmodified programs and runs no server of its own.
- **Messengers**, if you connect them: what you write there and what your Mochi answers travels through Telegram or WhatsApp, which makes Telegram or Meta additional recipients.
- **Other paths, if you use them:** dictation is recognised on the Mac, and the audio goes to Apple's servers only if you switch on **Allow Apple's servers** in the settings. If work continues on another of your plans when one is used up, the latest conversation goes to the company behind that plan, under that plan's account; before a switch to the other provider you are always asked.

So "your data never leaves your Mac" would be wrong. What is true: there is no extra middleman, but the AI provider is always involved.

## What is stored locally?

For your records and for deletion requests, it helps to know what lives where. According to [where your data is](/docs/data/) and [files the app writes](/docs/files/), version 0.4.1 stores:

| What | Where |
|---|---|
| Settings, your Mochi, helpers and permanent agents, routines, squad chat | `~/Library/Application Support/Mochi Squad/` |
| Chat histories | with Claude Code (`~/.claude`) or Codex (`~/.codex`) |
| Sign-in and chat histories of extra Claude and ChatGPT plans | `~/Library/Application Support/Mochi Squad/accounts/` |
| Mochi Memory | `~/Mochi Memory/` or a folder you chose, as Markdown notes |
| Earlier versions of the memory notes | `~/Library/Application Support/Mochi Squad/memory-history/` |
| Attached files | in the project, under `.mochi-squad/attachments` |
| Telegram bot token | in your macOS keychain |
| WhatsApp session | `~/Library/Application Support/Mochi Squad/messengers/` |

[Mochi Memory](/docs/memory/) deserves a second look for deletion requests: your Mochi and its helpers write notes there on their own, the app keeps up to 30 earlier versions of each note, and there is no switch to turn the memory off.

What the provider stores, and for how long, is governed by its own contract.

## Personal plan or business plan: what do Anthropic and OpenAI say?

This is the key difference. The details below come from the providers' own pages, checked on 29 November 2026. They can change, so read them yourself before you roll anything out.

| | Personal plan | Business offering |
|---|---|---|
| **Claude** | Free, Pro, Max: chats and coding sessions, including from Claude Code, are used for training if you turn on *Model Improvement* in your privacy settings, and also when flagged for safety review or sent as feedback ([Anthropic, updated 16 Mar 2026](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)) | Claude for Work (Team, Enterprise) and the API: no training on inputs and outputs by default, except for feedback ([Anthropic, updated 18 Aug 2026](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)). The DPA with Standard Contractual Clauses is automatically part of the Commercial Terms ([Anthropic](https://privacy.claude.com/en/articles/7996862-i-am-a-commercial-customer-how-do-i-view-your-data-processing-addendum-dpa)) |
| **ChatGPT / Codex** | Free, Plus, Pro: data sharing is on by default; turn off *Improve the model for everyone* under Data controls. This also covers Codex ([OpenAI Data Controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq)) | ChatGPT Business, Enterprise and the API: no training by default. OpenAI can sign a Data Processing Addendum, requested through a form ([OpenAI, updated 8 Jan 2026](https://openai.com/enterprise-privacy/)) |

Two things follow. First, training is only one question. For the GDPR, what matters most is whether there is a contract under Art. 28. On the pages checked here, both providers describe a DPA only for their business offerings. Second, which terms apply depends on the plan, not on the app you use it with. The mapping is in [Mochi Squad at work](/docs/work-and-license/).

## Checklist before you start

Go through these points before an agent sees personal data, meaning anything that relates to an identifiable person: names, email addresses, customer numbers, employee records.

1. **What data does the agent actually see?** Write down which folders and kinds of data each agent gets. Often the task works without personal data at all.
2. **Legal basis (Art. 6 GDPR).** Every processing of personal data needs one, such as a contract with the person or a legitimate interest you have weighed against theirs.
3. **Contract with the provider (Art. 28 GDPR).** If a service provider processes data on your behalf, you need a DPA. Check whether your plan comes with one.
4. **Transfers to third countries (Art. 44 ff. GDPR).** Check where the provider processes data and on what basis data goes to the US, for example. According to its help page, Anthropic's DPA includes Standard Contractual Clauses.
5. **Information duties (Art. 13 and 14 GDPR).** Art. 13 applies when you collect data from the person directly, Art. 14 when it comes from elsewhere. A new recipient belongs in your privacy notice.
6. **Records of processing activities (Art. 30 GDPR).** Add the use as its own activity: purpose, categories of data, recipients, retention. The exemption for organisations under 250 employees in Art. 30(5) is narrow and does not apply to processing that is more than occasional.
7. **Data protection impact assessment (Art. 35 GDPR).** It is required where processing is likely to result in a high risk to people, for example with new technologies, large amounts of sensitive data or systematic evaluation of people. Decide with your data protection officer whether that applies, and write the result down.
8. **Data subject rights (Art. 15 to 22 GDPR).** When someone asks for access or erasure, you need to know where their data is: in your projects, in the Claude Code or Codex histories, and at the provider.
9. **Technical and organisational measures (Art. 32 GDPR).** Access rights, disk encryption, screen lock, backups, and the settings in the next section.
10. **AI Act: literacy and transparency.** Art. 4 requires deployers, including companies that use AI, to take measures that support the AI literacy of their staff; since the Digital Omnibus amendment it explicitly does not require a guaranteed level for any individual ([Art. 4, consolidated text](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)). The transparency duties in Art. 50 have applied since 2 August 2026 ([Art. 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113)). Deployers who publish deepfakes, or AI-generated text meant to inform the public on matters of public interest, must disclose it, unless a person with editorial responsibility has reviewed the text ([Art. 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)).
11. **Employees and works councils.** If agents process staff data or evaluate work, employee representatives may have a say, depending on your country.

## What controls does Mochi Squad give you?

An app cannot settle legal questions, but it can limit what an agent sees and does. In Mochi Squad you set this for your Mochi, and a permanent agent has a level of its own ([access levels and the protected work area](/docs/access-levels/)):

- **Look only:** reads files, changes nothing and asks you in the chat when it needs more. A blank new permanent agent starts here.
- **Work in its folder:** may write only inside its folder, and also reads your Downloads, Documents and Desktop and uses the web without asking. A new Mochi starts here.
- **Full access:** no protected work area, no confirmations. You switch it on deliberately, and routines never get it.

Helpers work in the same folder as your Mochi and get full access only when your Mochi has it. So a helper can write in the folder even while your Mochi itself is on Look only.

With the first two levels, the work runs in the sandbox of Claude Code or Codex, a walled-off environment that the app calls the protected work area. Mochi Squad sets it up so that the agent cannot read your credentials, the keychain or browser and mail data, among other places, and cannot reach local network services. One limit matters a lot for data protection, and [the security model](/docs/security/) states it plainly: every agent reads the whole project folder. Reading does not end there, though. With **Work in its folder** the file tools also read your Downloads, Documents and Desktop, and commands can read other places on the Mac that are not locked. So the folder limits what can be changed, and it is not a reliable limit on what can be read. An agent that reads foreign web pages or files can also follow instructions hidden in them ("prompt injection"); its rights limit the damage but do not prevent it.

**Use messengers with care.** Telegram uses its official bot interface. The WhatsApp link runs through an unofficial library that WhatsApp's terms do not allow ([Telegram and WhatsApp](/docs/messengers/)). For customer or employee data, that is one more recipient and one more risk. Keep messenger tasks free of personal content.

## What not to put in an agent's folder

- Passwords, API keys, credentials and key files
- Health data, personnel files, job applications and other special categories under Art. 9
- Customer data, as long as there is no DPA with the provider and the legal basis is unclear
- Anything you are bound to keep confidential by contract or professional duty
- Full database exports when the agent only needs a small slice

Better: one project folder per task, holding only the files that task needs. The same care applies to Downloads, Documents and Desktop, which the usual level may read.

## When Mochi Squad is not the right choice

If your company needs centrally managed accounts and fixed rules for every device, the admin features of Anthropic's and OpenAI's business plans are the more important building block; Mochi Squad is a Mac app in which each person works with their own Mochi. Windows and Linux are not supported yet. And if data must not leave the building at all, a cloud model does not fit, whatever app you use.

If it does fit: [read the security model](/docs/security/), [download Mochi Squad](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) and give your Mochi [a first task](/docs/first-agent/) in a folder without personal data. How to start without the terminal is in [Claude Code without the terminal](/blog/claude-code-without-terminal/); good first tasks are in [AI agents for small businesses](/blog/ai-agents-small-business/).

## FAQ

### Is Mochi Squad GDPR compliant?

That question cannot be answered for a piece of software on its own. The GDPR applies to the controller, meaning you or your company. Whether your use meets the requirements depends on your data, your legal basis and your contract with Anthropic or OpenAI.

### Do I need a DPA with Mochi Squad?

Mochi Squad runs no server and never sees what your Mochi and its helpers work on; the data goes straight to the AI provider through the official programs. The DPA you need is therefore mainly with Anthropic or OpenAI. Whether your situation needs anything else is a question for your data protection officer.

### Is Claude GDPR compliant? Is ChatGPT?

No provider can make your use compliant for you. What they offer for business plans is a DPA and no training by default, as linked in the table above. Whether that is enough depends on your data, your legal basis and your other duties.

### Will my data be used for training?

It depends on the plan and your settings. On ChatGPT Free, Plus and Pro, data sharing is on by default; on Claude Free, Pro and Max, the *Model Improvement* setting decides. For business plans, both providers say they do not train on your data by default.

### Can I use my personal Claude or ChatGPT plan for customer data?

On the pages checked, both providers describe a DPA only for their business offerings. Without an Art. 28 contract, processing on your behalf lacks the required basis. Clarify this with your data protection officer first.

### Is the WhatsApp link suitable for business data?

Probably not: it is unofficial, Meta is an additional recipient, and WhatsApp does not allow this kind of connection. Keep sensitive content in the app on your Mac.

## Sources

All checked on 29 November 2026; the Mochi Squad docs on 3 December 2026, for version 0.4.1.

- Anthropic, training on consumer plans (updated 16 Mar 2026): https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- Anthropic, training on commercial products (updated 18 Aug 2026): https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
- Anthropic, DPA for commercial customers (updated 16 Mar 2026): https://privacy.claude.com/en/articles/7996862-i-am-a-commercial-customer-how-do-i-view-your-data-processing-addendum-dpa
- Anthropic, Data Processing Addendum: https://www.anthropic.com/legal/data-processing-addendum
- OpenAI, Enterprise privacy (updated 8 Jan 2026): https://openai.com/enterprise-privacy/
- OpenAI, Data Controls FAQ: https://help.openai.com/en/articles/7730893-data-controls-faq
- European Commission, AI Act Art. 4, Art. 50 and Art. 113 (consolidated text as at 27 Jul 2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 , https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 , https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- European Commission, Regulatory framework for AI (updated 27 Nov 2026): https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- GDPR, Regulation (EU) 2016/679: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Mochi Squad docs: https://mochi-squad.com/docs/data/ , https://mochi-squad.com/docs/files/ , https://mochi-squad.com/docs/security/ , https://mochi-squad.com/docs/access-levels/ , https://mochi-squad.com/docs/memory/ , https://mochi-squad.com/docs/messengers/
