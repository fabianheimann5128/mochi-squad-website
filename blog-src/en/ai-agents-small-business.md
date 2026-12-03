---
title: AI Agents for Small Business: 10 Jobs They Can Do Today
description: Ten jobs AI agents can take on in a small business today, each with an example prompt, the access it needs and what a person should check.
slug: ai-agents-small-business
lang: en
translation: ki-agenten-kleine-unternehmen
date: 2026-11-29
updated: 2026-12-03
keywords: ai agents for small business, ai agent team, ai employees, ai agents for marketing agency, ai assistant for small business
mascot: FF781C,cat,oval,blush
---

# AI agents for small business: 10 jobs they can do today

**In short:** An AI agent is an AI that doesn't just answer but works in your files itself: it reads documents, writes drafts, sorts folders and researches on the web. For a small business, the sensible start is a few well-defined jobs, such as weekly reports, quote drafts or meeting minutes, with a person checking every result before it leaves the building.

*We build Mochi Squad. The examples refer to Mochi Squad 0.4.1, but the ideas apply to any agent built on Claude Code or Codex.*

## Chatbot, AI agent, "AI employee": what's the difference?

A **chatbot** answers whatever you paste into it, and you carry the result on from there. An **AI agent** works with tools: programs like Anthropic's Claude Code and OpenAI's Codex read and change files in a folder, run small scripts and, if you allow it, read web pages. You give it a task and it works through the steps.

"**AI employee**" is mostly a marketing term. An agent takes over individual steps of work; responsibility and decisions stay with you.

Mochi Squad is a free, open-source Mac app that starts these official programs on your own Claude or ChatGPT plan. You talk to one assistant there, your Mochi. It does small things itself and starts helpers on its own for bigger jobs.

## What access does an agent need?

Every job below names one of three access levels:

| Level | What the agent may do | Good for |
|---|---|---|
| **Look only** | reads files, changes nothing | reviewing, summarising, answering in chat |
| **Work in its folder** | creates and changes files in its folder only; also reads Downloads, Documents and Desktop and uses the web | drafts, reports, tidying folders |
| **Full access** | no protected work area, no confirmations, the whole Mac | rare exceptions only |

The first two levels run in a **protected work area**, the sandbox of Claude Code or Codex. From there nothing can be written outside the folder, and your passwords, your keychain and other apps' data can't be read. In Mochi Squad you set the level for your Mochi. Its helpers work in the same folder and get full access only when your Mochi has it, so a helper can write in the folder even while your Mochi itself is on Look only. A new Mochi starts with **Work in its folder**, and full access is something you switch on deliberately. The details are in [access levels and the protected work area](/docs/access-levels/).

## 10 jobs with a ready-made first prompt

The prompts are examples; adjust folders and formats to your work. In Mochi Squad you give each of them to your Mochi. Small jobs it does itself, and for a bigger one it starts helpers and tells you the result.

### Marketing

#### 1. Weekly report from exports

- **Example prompt:** "Read every CSV file in `exports/week48`. Write a weekly report to `reports/week48.md`: three key figures compared with last week, anything unusual, open questions. Don't invent any numbers."
- **Access:** Work in its folder.
- **A person checks:** two or three figures against the source. Set it up as an "At a time" routine and it runs every Friday on its own.

#### 2. Drafts for the blog, newsletter and social media

- **Example prompt:** "Turn `notes/trade-fair.md` into a newsletter draft of about 300 words and three short LinkedIn versions. Follow `style/tone.md`. Flag every statement that isn't in the notes."
- **Access:** Work in its folder.
- **A person checks:** tone, facts and everything flagged. Your style guide can live in a [skill](/docs/skills/), an instruction file your Mochi and its helpers pick up on their own when a task fits.

#### 3. Competitor check

- **Example prompt:** "Look at the pricing and news pages of the three companies in `competitors/list.md`. Note in `competitors/status.md` what has changed since last time, with link and date."
- **Access:** Work in its folder. In a chat that includes the web: your Mochi and its helpers search and open pages without asking. A routine needs the option "May search the web and read pages".
- **A person checks:** the links. With "Only tell me when there is something new", a Monday routine stays silent when nothing changed.

### Sales

#### 4. Quote draft

- **Example prompt:** "Using the enquiry in `enquiries/miller.txt`, the template `templates/quote.md` and `prices.csv`, write a quote draft. Use only items from the price list, and at the end list everything in the enquiry that is unclear."
- **Access:** Work in its folder.
- **A person checks:** every item, every price, deadlines and commitments. A quote never goes out unchecked.

#### 5. Lead research

- **Example prompt:** "For the companies in `leads/list.csv`, research publicly available details: industry, rough size, website, one current topic. Write a table to `leads/research.md` with a source for each row. Leave a field empty if you can't find it."
- **Access:** Work in its folder, which includes the web.
- **A person checks:** sources and how current they are. Stick to company details rather than profiles of private individuals; more in [AI agents and the GDPR](/blog/ai-agents-gdpr/).

### Office

#### 6. Sort and rename a folder

- **Example prompt:** "Sort the files in `inbox/` into subfolders by client and year, and rename them as `YYYY-MM-DD_Client_Content`. Delete nothing. Log every rename in `inbox/log.md`."
- **Access:** Work in its folder; the inbox must lie inside the folder your Mochi works in.
- **A person checks:** the log. Make a backup first. A "When a folder changes" routine then files new arrivals on its own.

#### 7. Minutes from notes

- **Example prompt:** "Turn `notes/meeting-11-28.md` into minutes: attendees, decisions, action items with owner and due date. Anything ambiguous goes under 'Open'."
- **Access:** Work in its folder.
- **A person checks:** decisions and owners before the minutes go round.

#### 8. Tidy up the invoice list

- **Example prompt:** "Read `accounts/open-items.csv`. Sort by due date, flag everything more than 14 days overdue, and write a friendly reminder draft for each client to `drafts/reminders.md`."
- **Access:** Work in its folder; for an analysis in the chat only, **Look only** is enough.
- **A person checks:** that the payment hasn't already arrived. You send the reminder yourself, and no agent ever triggers payments or bookings.

### Web and data

#### 9. Small website fixes

- **Example prompt:** "In `website/`, the opening hours on the contact page are out of date. Put in the hours from `info/opening-hours.md`, check every page for broken internal links and show me each file you changed."
- **Access:** Work in its folder. In the protected work area nothing can start a local test server; you start that yourself.
- **A person checks:** the changes in a preview. Publishing stays with you.

#### 10. Clean up a data export

- **Example prompt:** "Clean `export/customers.csv`: remove duplicate rows, use YYYY-MM-DD dates, keep postcodes as text. Write the result to a new file, leave the original untouched and note how many rows you changed."
- **Access:** Work in its folder.
- **A person checks:** row counts before and after, plus a few spot checks.

## Why one assistant with helpers instead of a team of agents?

A team of agents with one role each sounds tidy, but someone has to run it: decide which agents exist, hand every task to the right one and keep track of who is waiting for an answer. In a small business that someone is you. We go through the trade-off in [One AI assistant or a team of agents](/blog/one-ai-assistant-or-many-agents/).

Since version 0.4.0 Mochi Squad therefore starts from one assistant, [your Mochi](/docs/meet-the-coordinator/). You tell it what you need. Small things it does itself. A bigger job it splits into parts and starts a [helper](/docs/helpers/) for each, on a model that fits, and parts that don't depend on each other run side by side. Your Mochi checks each report and tells you the result. You don't create, choose or write to helpers; while they work, each shows as a line under the chat.

Two tools cover what helpers don't. A job that repeats on a schedule becomes a [routine](/docs/routines/), such as the Friday report or filing new arrivals in the inbox; a routine works on its own, without helpers. A [permanent agent](/docs/agents/) is the right tool for a fixed role that should stay, such as Rita, a reviewer who may only look and checks drafts for mistakes. Your Mochi gives a permanent agent the work its role fits, and in the [squad chat](/docs/team-chat/) you can address it directly with `@Rita`.

On the go you write to your Mochi through Telegram or WhatsApp (an unofficial link); Mochi Squad has to be open and your Mac awake for that.

## What do AI agents cost a small business?

Mochi Squad itself costs nothing, at work too, with no per-seat fee, under the Apache-2.0 licence ([using Mochi Squad at work](/docs/work-and-license/)). You do need a plan from Anthropic or OpenAI that includes Claude Code or Codex. No API keys are needed.

Current prices are on the providers' own pages: [Claude pricing](https://claude.com/pricing) and [ChatGPT pricing](https://chatgpt.com/pricing). On 29 November 2026 Anthropic listed Claude Pro at $20 a month billed monthly. Prices change and vary by region.

To budget realistically:

1. **Start with one plan.** For a pilot, an entry plan is usually enough.
2. **Watch the limits.** Each plan has a five-hour and a weekly limit. Several helpers at once, routines and deep reasoning use more; the gauge in the app warns you at 80 % and 95 %.
3. **Use light models for light jobs.** For its helpers your Mochi picks a fast model for simple or bulk work on its own; for a permanent agent that only sorts files, you choose a lighter one yourself.
4. **Know the extras.** Some plans can draw on usage credits beyond the monthly price. You set that with the provider. Overview: [what it costs](/docs/pricing/).

## What rules should a small business set?

- **As little access as possible.** Your Mochi starts with Work in its folder, and for the jobs above that is enough. Keep full access off when the work reads foreign web pages or files: every helper your Mochi starts would have it too. In Mochi Squad, routines never run with full access anyway.
- **Drafts, not sending.** Anything that goes to clients, authorities or the public is sent by a person.
- **Never automatic:** payments, promises to clients, contracts, deleting, publishing.
- **Back up before the first tidy-up.**
- **Decide what belongs in the folder.** Whatever your Mochi and its helpers read goes to Anthropic or OpenAI. With Work in its folder they can also read Downloads, Documents and Desktop. Keep personnel data and anything confidential out until that's settled.

## When is Mochi Squad not the right fit?

- **You work on Windows or Linux.** Mochi Squad is macOS 14 or later only for now. OpenAI says its [Codex app](https://openai.com/index/introducing-the-codex-app/) is also available on Windows.
- **Jobs should run while your computer is off.** Anthropic offers [cloud scheduled tasks](https://code.claude.com/docs/en/desktop-scheduled-tasks) that, according to its docs, run even then, but without access to your local files.
- **You need ready-made links to a CRM, accounting or email sending.** Mochi Squad brings none of its own. Services can be added as connected services in Claude Code or Codex, but you set those up and take responsibility for them.
- **You'd rather not work in folders at all.** Then a chat in the browser is simpler. For ways to use Claude Code without the command line, see [Claude Code without a terminal](/blog/claude-code-without-terminal/).

## How to run a 30-day pilot

1. **Week 1:** Give your Mochi a reading job and let it summarise a folder of documents. Use a copy of the folder if the originals must not change.
2. **Week 2:** Take one job from the list that writes a file, and set up a [routine](/docs/routines/) for it.
3. **Week 3:** Try a bigger job and watch how your Mochi splits it among helpers. If you want every draft checked by a second pair of eyes, add a permanent reviewer on Look only.
4. **Week 4:** Take stock. Throughout the pilot, note which results you used as they were and which you corrected. That's the only way to know whether it pays off for you.

Want to try it? [Download Mochi Squad for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) and start with [your first task](/docs/first-agent/).

## FAQ

### Will an AI agent replace staff?

No. An agent takes over single steps such as drafts, summaries or research. It makes mistakes and carries no responsibility; a person checks and decides.

### What does it cost?

Mochi Squad is free, for companies too. The only cost is your Claude or ChatGPT plan with Claude Code or Codex. Prices are on Anthropic's and OpenAI's pages, and depending on the plan, usage credits can come on top.

### Which jobs should I keep away from agents?

Anything that creates an obligation or can't be undone: payments, promises to clients, contracts, deleting data and publishing.

### Can agents send emails?

Mochi Squad has no email feature of its own. Your Mochi writes drafts as files and you send them. If you add a mail service as a connected service in Claude Code, helpers on a Claude model get tools outside the protected work area. They ask before each use, as long as your Mochi doesn't have full access. We suggest keeping sending manual.

### Does it run at night?

Yes. Routines at a set time, every few hours or on folder changes run through the macOS scheduler, even with the app closed. The Mac has to be awake, though; a closed MacBook on battery goes to sleep.

### What about data protection?

Mochi Squad runs no server of its own. What your Mochi and its helpers read goes to Anthropic or OpenAI through their official programs. If you use a messenger, what you write there and what your Mochi answers also travels through Telegram or WhatsApp (Meta). What that means under the GDPR is covered in [AI agents and the GDPR](/blog/ai-agents-gdpr/); it isn't legal advice.

## Sources

All checked on 29 November 2026; the Mochi Squad docs on 3 December 2026, for version 0.4.1.

- Mochi Squad, home page: https://mochi-squad.com/
- Mochi Squad docs (your Mochi, helpers, permanent agents, access levels, routines, squad chat, connected services, messengers, pricing, work and licence, data): https://mochi-squad.com/docs/
- Anthropic, Claude pricing: https://claude.com/pricing
- OpenAI, ChatGPT pricing: https://chatgpt.com/pricing
- OpenAI, Using Codex with your ChatGPT plan: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI, Introducing the Codex app: https://openai.com/index/introducing-the-codex-app/
- Anthropic, Scheduled tasks in Claude Code Desktop: https://code.claude.com/docs/en/desktop-scheduled-tasks
