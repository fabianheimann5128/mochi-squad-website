---
title: Skills
summary: Teach your Mochi how you want a kind of work done. Skills come from Claude Code or Codex, from apps you get, or from you.
app: 0.7.0
---

## What a skill is

A skill is a folder with a `SKILL.md` file: instructions, and sometimes scripts, for one kind of work. Your Mochi and its helpers use a skill on their own when a task fits it. A skill works with Claude and ChatGPT alike.

Open the list with **Tools › Learned skills** in the icon bar.

A skill written after you showed a task once is kept here too. See [Show me once](show-me.md).

## Skills that come with apps {#marketplace}

An app from the [Mochi Store](marketplace.md) brings the skill your Mochi needs to use it. It appears in this list, for your Mochi and all its helpers. A skill of your own with the same name is never overwritten. The [Website Studio](marketplace.md#website-studio) comes from the store as a skill of its own. Skills you learned in earlier versions stay in the list.

## Skills from Claude Code and Codex

Every skill in these folders appears by itself and stays up to date:

- `~/.claude/skills` (shown as **Claude Code**)
- `~/.codex/skills` and `~/.agents/skills` (shown as **Codex**)

Mochi Squad checks again when it starts, when you come back to the app (at most once a minute) and when you open the Skills window. A skill you changed there is copied again; one you deleted there disappears here too.

## Add your own

Drag a skill folder or a `.zip` onto the Skills window, or click **Add skill …**. A `SKILL.md` file on its own, or a `.skill` archive, works too.

- `SKILL.md` must start with a name and a description.
- A skill may be up to 50 MB and 2,000 files.
- Adding a skill with the same name replaces the old one and keeps who may use it. That is how you update one.

## Choose who gets it {#choose-which-agents-get-it}

New skills are for everyone: your Mochi, its helpers and your permanent agents. Each skill has a menu that says **All agents**, a name, or how many have it. Tick who should have it; untick everyone for **No agent**.

## Hide or remove a skill

Click **…** next to a skill:

- For a linked skill: **Show in Finder** or **Don't use in Mochi Squad**. Hidden skills stay hidden until you click **Bring back … hidden** at the bottom of the window.
- For a skill you added: **Remove**. It is deleted at once, without asking.

## Find a skill

Type in **Search skills**. With skills from more than one place, filter by **All**, **Claude Code**, **Codex** or **Added by you**.

## Good to know

- A briefing lists up to 150 skills. Only the name and a short description are in the briefing; the skill's file is read when a task fits.
- Your Mochi and its helpers cannot change the skills you added: they read a copy. With full access they could change that copy until the app rebuilds it.
- Links inside a skill that point outside its folder are left out.

> [!WARNING]
> Whatever a skill says, your Mochi and its helpers will try to do, within their rights. Use only skills from sources you trust.
