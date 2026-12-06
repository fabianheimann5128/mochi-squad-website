---
title: Helpers
summary: Your Mochi starts helpers on its own for bigger work. You can watch them and look in, but you never have to manage them.
app: 0.6.0
---

## What a helper is

A helper is started by your Mochi for one piece of work: the texts for a page, the design, a research, a test. It gets a first name (Nori, Yuzu, Miso …) and a role, works in your folder in a session of its own, and reports back to your Mochi.

You do not create helpers, choose them or write to them. You tell your Mochi what you need.

## How the work runs

1. Your Mochi splits bigger work into parts and starts one helper per part, each on a model that fits: a strong one for design, writing and hard thinking, a fast one for simple or bulk work. Claude and ChatGPT models both work.
2. Parts that do not depend on each other run side by side. At most four helpers of a folder work at the same time.
3. When a helper has finished, its report goes to your Mochi by itself.
4. Your Mochi checks the report against what you asked for. If something is missing, it sends the helper back with a note. If it is good, it tells you the result in a few sentences and names the files.

## What you see

- **Under the chat:** while helpers work, each shows as a line with its Mochi, its name, its role and what it is doing right now. Click the line to open that helper's chat.
- **Reports and tasks:** what a helper reported and what your Mochi handed out are one folded line each, for example *Nori reported* with the first words. Click it to read all of it.
- **Questions:** if a helper's program asks before a step, the card appears in your Mochi's chat. You answer it there.
- **Running tasks** in the icon bar lists every open session.

The Mochi at the top of the icon bar (<kbd>⌘1</kbd>) always leads back from a helper's chat to your own.

## What a helper may do {#rights}

A helper works in your folder, in the protected work area. It gets full access only when your Mochi has it.

- Helpers create and change files in your folder, like an agent with **Work in its folder**.
- If you gave your Mochi **Full access**, its helpers have full access too and work without asking.
- If you set your Mochi to **Look only**, its helpers can still create and change files in your folder. **Look only** limits what your Mochi does itself, not the helpers it starts.
- Helpers never operate the computer. That switch is not handed on.

> [!WARNING]
> Full access for your Mochi covers everything its helpers do, including the steps a skill from the marketplace describes. Give it only if every helper should have it too. See [Access levels](access-levels.md).

A helper has nothing to set up: no settings, no routines, no **Edit**. In its chat you can read along and write, but your Mochi is the one that gives it tasks.

## After the work

- A helper's idle session closes after about ten minutes. Its chat stays.
- A helper nobody needed for a day is put away. Nothing is deleted: when your Mochi needs the same role again, the helper comes back with its earlier chat.
- You can stop a helper or put it away yourself: right-click it in **Helpers and chats** and choose **Stop** or **Put away …**. Your Mochi is told that you stopped it.

## Helpers and chats {#helpers-and-chats}

**Tools › Helpers and chats** in the icon bar opens a drawer over the chat. It holds what you rarely need:

- the folder menu at the top (switch, add or remove a folder; see [Folders](first-project.md)),
- your Mochi, its helpers and your [permanent agents](agents.md),
- the squad chat, once there is someone besides your Mochi (see [Squad chat](team-chat.md)),
- **Put away**: helpers and agents in the archive,
- **More chats**: earlier conversations.

**+** at the top creates a permanent agent. A click beside the drawer, on a chat, or <kbd>esc</kbd> closes it.

## Helpers and permanent agents

| | Helper | Permanent agent |
|---|---|---|
| Who starts it | Your Mochi, when work needs it | You create it once |
| Name and role | Given by your Mochi | Chosen by you |
| Settings | None | Tasks, character, model, rights, routines |
| Afterwards | Put away by itself | Stays until you archive it |

Agents you set up in an earlier version are still there as permanent agents. Your Mochi gives them the work their role fits.
