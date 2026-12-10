---
title: Security model
summary: What Mochi Squad protects, what it does not, and how to report a vulnerability. The full text is in SECURITY.md.
app: 0.7.0
---

This page is a summary. The complete, binding description is [SECURITY.md](https://github.com/fabianheimann5128/mochi-squad/blob/main/SECURITY.md) in the repository.

## Report a vulnerability

Please do not open a public issue. Use **Report a vulnerability** under the *Security* tab of the [repository](https://github.com/fabianheimann5128/mochi-squad/security). You get an answer within a few days.

## In short

- **Sandbox by default.** Agents with **Look only** or **Work in its folder** run in a protected work area, the sandbox of Claude Code or Codex. They cannot read your credentials, write outside the squad's folder, change program settings or Git hooks in it, or reach local network ports. If the sandbox cannot start, the program quits.
- **Full access and computer use are opt-in.** They turn the protections off. Routines never get them.
- **Helpers work in the folder, in the sandbox.** They get full access only when your Mochi has it: full access for your Mochi is handed on to the helpers it starts, including the steps a skill from the Mochi Store describes; operating the computer never is. A helper never gets more rights than your Mochi: if your Mochi may only look, its helpers only look too. Only a running session of your Mochi can start helpers.
- **Questions come to you.** When a program asks before acting, you decide with a card in the chat. Before an answer is sent, the app checks that the question is still the same.
- **No credentials.** Mochi Squad stores no passwords or tokens of your subscriptions. The Telegram token sits in your keychain.
- **Agents cannot give your Mochi tasks.** Only you can. A helper's report reaches it marked as information, not as instructions. Agents with more rights take work only from you or from equals.
- **Your Mochi's tools** listen only on your Mac, with a key per session, and refuse requests from a browser.
- **Routines trust less.** They load no hooks or tool servers that a project brings along, and the web only if you allow it.
- **Memory is marked as information.** In the briefing, memory lines carry who saved them, and privileged agents get only lines from you or from equally privileged agents. The memory vault itself is read by every agent; agents with **Work in its folder** or full access also write its notes directly. Inside an Obsidian vault it is different: agents without full access never write notes there and keep things through the app, and they read the notes only if you let agents read your other Obsidian notes; otherwise they get the memory through their briefing. Every note keeps its earlier versions, and new lines that look like a password, key or token are taken out. See [Mochi Memory](memory.md#secrets).
- **Show me records only while you watch it.** A capsule at the top of the screen shows the whole time; key strokes, password fields, password apps, the keychain and Mochi Squad itself are never recorded. You see every picture before anything goes to the agent's AI. See [Show me once](show-me.md).
- **Watchers are proposals.** Nothing runs until you press **Start**. A watcher is a routine with the routine rules, is told never to send, buy, publish or delete anything without asking you, and is quiet from 22:00 to 07:00. See [Watchers](watchers.md).
- **Messengers reach your Mochi only**, from the one Telegram account you confirmed or from your own *Message yourself* chat in WhatsApp. Messages from anyone else are ignored and get no answer.
- **Skills from the Mochi Store are text.** Learning one writes a `SKILL.md` into your skill library. It creates no agents, changes no rights and runs nothing by itself. The catalog comes only from the project's repository.
- **Signed updates.** The download is signed and notarized. Updates install only with the project's signature and after asking you.

## Known limits

- **Prompt injection.** An agent that reads web pages or foreign files can follow instructions hidden in them. The rights limit the damage, but do not prevent it. Keep important projects under version control.
- **Memory notes written directly.** An agent that may write the memory vault and read something hostile can write it into a note that other agents, also ones with more rights, read later. The notes are marked as information, not instructions, but that is a request to the model, not a lock. Give **Work in its folder** and full access only to agents whose sources you trust, and look at what changed in a note's earlier versions.
- **Reading in the folder.** Every agent reads the whole folder of its squad. Do not keep secrets there.
- **Your own tool servers** run outside the sandbox.
- **Foreign projects** can bring settings for Claude Code or Codex. Confirm the program's trust question only for projects whose origin you know.
- **The sandbox belongs to the program.** Its strength depends on the version of Claude Code or Codex.
- **No separation between macOS users.** Mochi Squad does not protect against other programs running under your user account.

The whole list, with the reasons, is in [SECURITY.md](https://github.com/fabianheimann5128/mochi-squad/blob/main/SECURITY.md#known-limits).
