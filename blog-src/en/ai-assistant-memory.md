---
title: "AI Assistant Memory: How Claude, ChatGPT and Mochi Remember"
description: "AI assistant memory explained: what Claude, ChatGPT, Claude Code (CLAUDE.md), Codex (AGENTS.md) and Mochi Memory keep, where it is stored and how you delete it."
slug: ai-assistant-memory
lang: en
translation: ki-assistent-gedaechtnis
date: 2026-12-03
updated: 2026-12-03
keywords: ai assistant with memory, claude memory, chatgpt memory how it works, does claude code remember, CLAUDE.md, AGENTS.md, codex memories, mochi memory
mascot: A97EFE,headphones,shiny,glasses
---

# AI assistant memory: how Claude, ChatGPT and Mochi remember what you told them

**In short:** A language model keeps nothing between two conversations. What products call memory is text that was saved somewhere and is placed in front of the model again the next time. Claude and ChatGPT keep that text with your account on the provider's servers, and you can read, correct and delete it in the settings. Claude Code and Codex keep it as plain files on your computer: instruction files you write yourself (CLAUDE.md, AGENTS.md) and notes the program takes on its own. Mochi Squad, a free Mac app, keeps it as a folder of Markdown notes on your Mac, with earlier versions of every note. If you mostly chat, the memory built into Claude or ChatGPT is all you need.

*Disclosure: we build Mochi Squad. Every statement about Anthropic's and OpenAI's products was checked against their official pages on 3 December 2026; the links are listed under "Sources" at the end.*

## What "memory" means for an assistant

A language model carries nothing from one conversation into the next by itself. Anthropic's documentation for Claude Code says so in one sentence: each session begins with a fresh context window. Memory is a feature of the product around the model. Something is written down, and the next time part of it is loaded again, as ordinary text that the model reads before your message.

Products write down different things: standing instructions that you type yourself, notes the assistant takes while you work, and sometimes a search through earlier conversations. For each of them four questions matter: what is kept, where it is stored, who can read it, and how you correct or delete it.

One caveat applies everywhere. Loaded memory is something the model reads, and no setting enforces it. Anthropic writes that Claude treats CLAUDE.md files and auto memory as context, not as enforced configuration, so a remembered preference is usually followed and now and then overlooked.

## The options at a glance

| | What is kept | Who writes it | Where it is stored | How you correct or delete it |
|---|---|---|---|---|
| **Claude memory** (apps) | topics about you and your work, plus one memory per project | Claude, also when you ask it to | with your Claude account at Anthropic | **Settings › Your Claude**; pause or reset |
| **ChatGPT memory** | saved memories and context from past chats | ChatGPT, also when you ask it to | with your account on OpenAI's systems | **Settings › Personalization › Memory** |
| **CLAUDE.md** (Claude Code) | instructions and rules | you | files in the project or in `~/.claude` | edit the file |
| **Auto memory** (Claude Code) | preferences, corrections, project context | Claude Code | `~/.claude/projects/<project>/memory/` | `/memory`, or edit the Markdown files |
| **AGENTS.md** (Codex) | instructions and rules | you | files in the project or in `~/.codex` | edit the file |
| **Codex memories** | context from earlier work; off by default | Codex | under `~/.codex` | `/memories` per chat; **Delete Codex memories** |
| **Mochi Memory** | notes about you, your projects, decisions and recurring tasks | your Mochi, its helpers and you | `~/Mochi Memory` on your Mac | edit any note in the app; earlier versions; **Forget** |

Everything above is as of 3 December 2026. These products change quickly.

### Claude: memory, chat search and projects

In the Claude apps, memory is on by default on the Free, Pro, Max and Ultra plans; on Team and Enterprise the owner decides. According to Anthropic's help article, Claude saves memory as individual topics while you chat, rather than summarising conversations after they end.

You find it under **Settings › Your Claude**, with **Manage** next to **Your memory**: each topic can be read, edited and deleted there. Switching off **Generate memory from chats** offers **Pause memory**, which keeps what exists but stops using it, and **Reset memory**, which deletes everything for good. For a single conversation you turn memory off in the **+** menu before the first message, and an incognito chat is saved neither to your history nor to memory.

Deleting a chat does not remove the memory entries that came out of it. Sensitive subjects are left out by default and have their own switch, and some things, such as government ID numbers and financial account numbers, are never saved. Lines that Claude removes are kept for up to 30 days.

Searching earlier chats is a separate switch, **Search and reference chats**, on the paid plans. Projects add a layer: each project has its own files, instructions and memory. Inside a project Claude uses that memory together with your account memory, but not the memory of other projects. Memory is part of your data export, and importing it from other AI tools is offered as an experiment.

**Best for:** people who talk to Claude in the app or the browser and want it to know them without setting anything up.

### Claude Code: CLAUDE.md and auto memory

Claude Code, Anthropic's coding agent, works with files on your computer. Its documentation names two kinds.

**CLAUDE.md** holds instructions that you write and that Claude reads at the start of every session. It can live in the project (`./CLAUDE.md`, shared through version control), in your home folder for all projects (`~/.claude/CLAUDE.md`), or as `./CLAUDE.local.md` for personal notes that stay out of the repository. Anthropic recommends fewer than 200 lines per file, because longer files are followed less reliably. The command `/init` writes a first version, and in current versions a repository with an `AGENTS.md` and no `CLAUDE.md` is read through that file.

**Auto memory** is what Claude writes itself: your preferences, your corrections, and project context it cannot work out from the code. It is on by default in local sessions. The notes are Markdown files in `~/.claude/projects/<project>/memory/` with an index, `MEMORY.md`, whose first 200 lines or 25 KB are loaded at the start of a session. The docs call auto memory machine-local: the files are not shared across machines or cloud environments. The command `/memory` lists the files and holds the switch that turns auto memory off.

So "does Claude Code remember?" has a plain answer: yes, as far as these files reach. Anthropic's help article on memory in the apps does not cover Claude Code, so treat the two as separate memories.

**Best for:** developers who work in a repository and want the project's rules written down where the team can review them.

### ChatGPT: saved memories, chat history and projects

OpenAI's help article describes Memory as a combination: with it switched on, ChatGPT can draw on saved memories, past chats, your custom instructions, saved files and connected apps, depending on plan and region. **Reference chat history** is the switch that lets it use relevant earlier conversations.

The controls are under **Settings › Personalization › Memory**. A memory summary there can be corrected; OpenAI calls it a high-level view that does not contain everything ChatGPT remembers from your chats.

Saved memories are stored separately from the chat history, so deleting a chat does not delete a memory that came from it. If you turn off **Reference chat history**, the information remembered from past chats is scheduled for deletion from OpenAI's systems within 30 days, while the chats themselves stay. A temporary chat neither creates nor updates memories.

Projects have a memory setting of their own: with **project-only memory**, chats in a project refer to each other and to nothing outside it. OpenAI notes that memory features vary by plan, region, platform and workspace settings, so your screen may show fewer switches than are listed here.

**Best for:** people who use ChatGPT every day across many topics and are comfortable with the memory living in their account.

### Codex: AGENTS.md and local memories

Codex, OpenAI's coding agent, mirrors Claude Code. **AGENTS.md** is the instruction file, and Codex reads it before doing any work: a global one in `~/.codex`, then the files from the project root down to the folder you work in, with the closer files taking precedence. The combined size is capped at 32 KiB by default.

**Memories** are the automatic counterpart, and they are off by default. You switch them on in the ChatGPT desktop app under **Settings › Personalization** with **Enable Codex memories**. Codex then turns useful context from earlier chats into memory files in the background and stores them under `~/.codex`. The command `/memories` controls what the current chat may use and feed, and **Delete Codex memories** empties the store on that machine. OpenAI states that local Codex clients use a memory store separate from ChatGPT memory on the web, and advises against keeping secrets in it.

**Best for:** people who work with Codex in a repository. Start with `AGENTS.md` and switch memories on when you miss them.

### Mochi Memory: a folder of notes on your Mac

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or newer). You talk to one assistant, your Mochi, which does small things itself and starts helpers for bigger work. Under the hood these are Claude Code and Codex on your own Claude or ChatGPT plan, without API keys.

[Mochi Memory](/docs/memory/) is a folder of plain Markdown notes, in `~/Mochi Memory` unless you choose another place. The notes link to each other in the format Obsidian reads, so both apps can open the folder.

- **What is kept.** What your Mochi knows about you, your projects, your preferences and your decisions, plus the steps of tasks that come back. After the first tour it asks what you work on and stores only what you confirmed ([First launch](/docs/first-launch/)).
- **Who reads and writes it.** Your Mochi and its helpers. With the rights **Look only** an agent reads the notes and asks the app to save a line; with **Work in its folder** or **Full access** it writes them directly ([Access levels](/docs/access-levels/)).
- **How you correct it.** **Tools › Mochi Memory** opens the notes as a page where you edit any of them. Before a note changes, the app keeps the version before, the newest 30 per note, and one click puts one back.
- **What it refuses to keep.** A new line that looks like a password, key or token is taken out within seconds. The docs are frank that this is pattern matching and does not catch everything.

The chat does not have to carry the memory: when it gets long, your Mochi sums it up and goes on fresh ([Tidying up long chats](/docs/tidy-up/)).

**To be honest about it:** there is no switch that turns Mochi Memory off. An agent that may write the notes and has read a hostile web page can carry something from it into a note that other agents read later; the notes are marked as information, which the docs call a request to the model, not a lock. The [security model](/docs/security/) lists these limits.

**Best for:** people who want to read their assistant's memory as files, with a history of its changes, shared by helpers on Claude and on ChatGPT models.

## Where each one stores what it remembers

The table falls into two groups, and the difference matters for privacy.

**With your account, on the provider's servers.** The memory of the Claude apps and of ChatGPT belongs to your account and is kept on the provider's systems. Deleting it takes time: both help pages mention periods of up to 30 days. Whether chats and what is remembered from them may be used for training depends on your plan and on one setting: **Model Improvement** on Claude's consumer plans, **Improve the model for everyone** in personal ChatGPT accounts. Business plans have other defaults, which [AI agents and GDPR](/blog/ai-agents-gdpr/) goes through.

**As files on your computer.** CLAUDE.md, auto memory, AGENTS.md, Codex memories and Mochi Memory are files in your home folder or in your project. You can open and delete them yourself, and they do not follow you to another device. A project's CLAUDE.md or AGENTS.md is usually committed, though, so everyone with access to the repository reads it. And a local file is still read by a model in a data centre: whatever is loaded into a session goes to Anthropic or OpenAI with the rest of the conversation, which [Where your data is](/docs/data/) states for every file your Mochi reads. Mochi Squad runs no server of its own, so no copy of your notes is with us.

## When the built-in memory is all you need

- **You chat, in the app or in the browser.** The memory of Claude or ChatGPT is already there and needs no setup.
- **You code in one repository.** A short CLAUDE.md or AGENTS.md, together with the notes Claude Code takes by itself, covers most projects.
- **You want a memory you can switch off.** Claude and ChatGPT both let you turn memory off and offer a chat that leaves it out. Mochi Memory has no off switch.
- **You are not on a Mac.** Mochi Squad runs on macOS 14 or newer only.

Mochi Memory earns its place in a narrower case: you hand an assistant real work on your Mac over weeks, you want to read and correct what it has learned, and helpers on Claude and on ChatGPT models should share the same notes. If that describes you, [install Mochi Squad](/docs/install/) and read [Meet your Mochi](/docs/meet-the-coordinator/); the current version is always the signed [download for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## FAQ

### Does Claude remember previous conversations?

In the Claude apps it does when memory is on, which is the default on Free, Pro, Max and Ultra. Searching the text of earlier chats is a separate feature on the paid plans.

### Does Claude Code remember between sessions?

Each session starts with a fresh context window. What carries over is in files: the CLAUDE.md files you wrote and, with auto memory on, the notes in `~/.claude/projects/<project>/memory/`. According to the docs, these notes are not shared across machines or cloud environments.

### Is CLAUDE.md the same as AGENTS.md?

They do the same job for different programs: Markdown files with instructions that are read before the work starts. Codex reads AGENTS.md. Claude Code reads CLAUDE.md and, in current versions, uses a repository's AGENTS.md when there is no CLAUDE.md.

### How does ChatGPT memory work?

ChatGPT keeps saved memories and can refer to earlier chats. Both are managed under **Settings › Personalization › Memory**. Deleting a chat does not delete a saved memory that came from it.

### Can I turn Mochi Memory off?

No, there is no switch for it. You can edit and delete notes, and agents leave out the folder `09 Archiv`. If you reset the app by deleting its data folder, the notes in `~/Mochi Memory` stay, and only their earlier versions are deleted with that folder.

## Sources

All retrieved on 3 December 2026.

- Anthropic, How Claude remembers your project: https://code.claude.com/docs/en/memory
- Anthropic Help, Chat search and memory: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
- Anthropic Help, Import and export your memory: https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude
- Anthropic Help, What are projects?: https://support.claude.com/en/articles/9517075-what-are-projects
- Anthropic Privacy Center, model training on consumer plans (updated 16 Mar 2026): https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
- OpenAI Help, Memory in ChatGPT: https://help.openai.com/en/articles/8590148-memory-in-chatgpt
- OpenAI Help, Projects in ChatGPT: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
- OpenAI, Custom instructions with AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- OpenAI, Memories: https://learn.chatgpt.com/docs/customization/memories
- Mochi Squad docs: https://mochi-squad.com/docs/memory/ , https://mochi-squad.com/docs/data/ , https://mochi-squad.com/docs/security/
