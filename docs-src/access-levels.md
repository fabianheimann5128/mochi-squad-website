---
title: Access levels and the protected work area
summary: Decide what your Mochi may touch. Its helpers work in the folder and get full access only when your Mochi has it. Two levels run in a protected work area (the sandbox of Claude Code or Codex); full access is something you switch on deliberately.
app: 0.7.0
---

## The three levels

| Level | What the agent may do |
|---|---|
| **Look only** | Reads files, but never in protected areas, and changes nothing. Asks you in the chat when it needs more. A blank new permanent agent starts here. |
| **Work in its folder** | Creates and changes files in the squad's folder, reads your Downloads, Documents and Desktop and uses the web without asking. Everything else on your Mac stays protected. The app marks it *Recommended*. A new Mochi starts here. |
| **Full access** | No protected work area and no confirmations: it can read, change and delete every file and app on this Mac. |

A Mochi you already had before version 0.4 keeps the rights it has.

**Helpers work in the squad's folder, in the protected work area.** They get full access only when your Mochi has it; then they have it too. A helper never gets more rights than your Mochi: if your Mochi may only look, its helpers only look too, and your Mochi tells you when a task needs more rights. Operating the computer is never handed on. See [Helpers](helpers.md#rights).

The templates of the wizard for a [permanent agent](agents.md) bring their own level: **Developer**, **Researcher** and **Writer** start with **Work in its folder**, **Reviewer** with **Look only**. You can change it before you create the agent.

Within its level an agent does not ask: reading, and with **Work in its folder** also writing inside the squad's folder, happen without a question.

Set the level in the settings (a click on the name at the top of the chat, under **Rights**) or in the [Activity tab](context-and-computer.md#activity) under **Rights**. A helper has no setting of its own.

## What the protected work area locks {#what-the-sandbox-locks}

With **Look only** and **Work in its folder**, the agent runs in the sandbox of Claude Code or Codex, which the app calls the protected work area. Mochi Squad sets it up so that:

- it cannot write outside the squad's folder, and with **Look only** not inside it either,
- it cannot change the program settings and Git hooks in the project (`.claude/`, `.codex/`, `.git/hooks/`, `.git/config`), so it cannot give itself more rights,
- it cannot read your credentials and other apps' data: `~/.ssh`, `~/.aws`, `~/.claude`, `~/.codex`, the keychain, `~/Library/Application Support`, browser and mail data and more,
- it cannot reach services on `localhost` or open ports,
- if the sandbox cannot start, the program quits instead of working unprotected.

Mochi Memory follows its own rules: what agents may read and write there is explained under [Mochi Memory](memory.md).

When the program wants to do something that needs your OK, it asks in the chat. See [Chat](chat.md#answering-questions).

## What the protected work area gets in the way of {#what-the-sandbox-gets-in-the-way-of}

These limits are on purpose, but they block some everyday things:

- **Git setup.** `git init` or `git remote add` fail, because they change `.git/config`. Run them yourself.
- **Local servers and tests that open a port.** An agent in the protected work area cannot start a development server. Do that yourself, or give the agent full access for it.
- **Reading outside the squad's folder.** File tools read the squad's folder, and with **Work in its folder** also Downloads, Documents and Desktop. Commands in the protected work area can read outside it, except at the locked places.

## Full access

Full access turns all of the above off. Claude Code runs in `bypassPermissions` mode, Codex with `danger-full-access`. The agent can then read your credentials, change the app's data and plant things for other agents.

> [!WARNING]
> Full access for your Mochi also covers every helper it starts, including the steps a skill from the Mochi Store describes. Use it only if you trust that completely, and think twice when the work reads foreign web pages or files. Routines never run with full access.

### Full access without questions {#full-access-without-questions}

An agent with full access works on its own, in Claude Code and Codex alike. It is not asked to trust its folder, and the app answers the programs' start-up and permission questions for it. Real choices the program asks you, for example between two options, still reach you. The agent is told to ask you before anything that costs money; that is an instruction to the model, not a lock on your bill (see [What it costs](pricing.md)).

Your Mochi can ask for full access when it [creates a permanent agent](coordinator.md#creating-agents) for you. The agent starts with **Work in its folder** until you click **Give full access** in the app. Open requests wait under **Requests** in the bar on the left while the app runs: one per agent, at most 20 (the oldest give way), gone when the app quits.

## Rights between agents

Whether a helper gets full access follows your Mochi: only if your Mochi's settings say full access now and its running session really has it. Otherwise the helper gets your Mochi's level: **Work in its folder** or, if your Mochi is set to **Look only**, **Look only**. A helper that still runs with more rights than your Mochi hands on now gets no new task until it has been restarted.

A permanent agent with full access or computer use takes work only from you, or from a colleague who may do the same. A restricted agent cannot hand it a task, mention it into the squad chat or send it agent post. An answer to someone who wrote within the last half hour is always possible.

Between **Look only** and **Work in its folder** there is no such barrier.

## Web access

- In a chat, every agent searches the web without asking, in Claude Code and Codex alike.
- An agent with **Work in its folder** or full access also opens web pages without asking. A Claude agent with **Look only** asks you before it opens a page, since a page can carry instructions.
- A routine may use the web only if you tick **May search the web and read pages**. See [Routines](routines.md).

The full model is in [Security](security.md).
