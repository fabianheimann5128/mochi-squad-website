---
title: "Claude Skills Explained: What a Skill Is and How to Add One"
description: "What Claude skills are, how they differ from prompts, connectors and plugins, how to add one in Claude, Claude Code, Codex and ChatGPT, and what to check first."
slug: claude-skills-explained
lang: en
translation: claude-skills-erklaert
date: 2026-12-03
updated: 2026-12-03
keywords: claude skills, agent skills, what are claude skills, how to install claude skills, SKILL.md, claude code skills, codex skills
mascot: 00C972,sprout,happy,none
---

# Claude Skills explained: what a skill is and how to give your assistant one

**In short:** A Claude skill is a folder with a file called SKILL.md: written instructions, sometimes with scripts and reference files, that the assistant loads only when a task calls for them. In Claude's apps you add one on the Plugins page (until recently Customize), from Anthropic's directory or as a ZIP file, and in Claude Code you copy the folder into its skills folder. The format is an open standard, so OpenAI's Codex and ChatGPT use skills too. Read a skill before you switch it on, because it is instructions and sometimes code. Mochi Squad, a free Mac app, teaches your assistant a skill with one click.

*Disclosure: we build Mochi Squad. Every statement about Anthropic's and OpenAI's products was checked against their official pages on 3 December 2026; the links are listed under "Sources" at the end.*

## What a skill is

Anthropic describes a skill as a folder of instructions, with optional scripts and other files, that Claude loads when a specialised task needs them. The one file every skill must have is `SKILL.md`. It starts with a name and a description, and below that it says in ordinary sentences how a certain kind of work should be done.

A small one could look like this:

```
---
name: invoice-check
description: Checks supplier invoices against the order list. Use when the user asks to check, compare or approve invoices.
---

1. Open the order list in the folder "Orders".
2. Compare every invoice with its order: supplier, amount and date.
3. List each difference in a table. Do not change any file.
```

Next to `SKILL.md` the folder can hold reference documents, templates and scripts, which are small programs the assistant runs for steps that work better as code.

What separates a skill from a long prompt is the moment it is read. At the start of a conversation Claude knows only the name and the description of each skill. When your request matches a description, it reads that skill's `SKILL.md`, and further files in the folder are opened only if the instructions point to them. So the description decides whether a skill is used at all, and installed skills take up very little room until one is needed.

Skills pay off for work you repeat and want done the same way each time, such as a report in your format or a review checklist. Anthropic ships a few of its own, which create Excel, Word, PowerPoint and PDF files and switch on by themselves when you ask for such a document.

## Skill, prompt, connector, plugin: the differences

These terms are easy to mix up, so here they are side by side.

| | What it is | When the assistant reads it | Example |
|---|---|---|---|
| **Prompt** | What you type into the chat | Once, in this conversation | "Summarise this PDF in five points" |
| **Custom instructions, project** | Standing preferences or background knowledge | In every conversation, or in every chat of that project | "Answer in British English" |
| **Skill** | A folder with instructions and optional files | Only when a task matches its description | Your invoice check |
| **Connector (MCP server)** | A connection to an outside service | When the task needs that service | A calendar, Google Drive, an issue tracker |
| **Plugin** | A package that installs several of these at once | Each part as above | A tool's connector together with the skills that use it |

A skill tells the assistant how to do something, and a connector gives it access to something. Connectors are built on the Model Context Protocol (MCP), an open standard for linking an assistant to outside services. A skill cannot reach your calendar by itself, but it can describe how your team wants meetings booked once a calendar connector is in place.

A plugin is the packaging. In Claude's apps it bundles skills with connectors, commands and agents, so that you add them as one unit. In Claude Code a plugin can also carry small programs that run on your computer by themselves, which is why plugins come up again under safety.

## Where skills come from and how to add one

The steps below are as of 3 December 2026, and these products change quickly.

### In the Claude apps

In claude.ai or the desktop app, open **Plugins** in the sidebar. The entry was called **Customize** until recently, and Anthropic's help pages still use both names.

- **Prerequisite.** Skills run in Claude's code sandbox, so **Code execution and file creation** has to be on under **Settings › Capabilities**. On Team and Enterprise plans an owner turns it on.
- **Plans.** Anthropic's documentation names Pro, Max, Ultra, Team and Enterprise, and its help centre article lists Free as well.
- **From the directory.** Anthropic's directory lists skills next to connectors and plugins, among them partner skills made to work with that partner's connector. You select **Add** and the skill is on. Directory skills are view-only.
- **Your own, or one somebody sent you.** Pack the skill folder as a ZIP file, with the folder itself at the top level and named like the skill. The help centre describes the upload as **+**, then **+ Create skill**, then **Upload a skill**.

To use a skill you describe the task as usual, or you pick one yourself by typing `/` in the message box.

What you add this way is saved to your account, so it is there on the web, on the desktop and on your phone. Claude Code loads these skills too when you sign in with the same account.

### In Claude Code

In Claude Code a skill is simply a folder on your computer. Copy it to `~/.claude/skills/` (the `~` stands for your home folder), so that the file sits at `~/.claude/skills/invoice-check/SKILL.md`, and it is available in all your projects. Claude uses a skill when it is relevant, and typing `/invoice-check` runs it directly. The Code tab of the Claude desktop app reads the same folder.

Skills also arrive inside plugins. The plugin browser opens with `/plugin`, and in the desktop app with the **+** button next to the prompt box, without the terminal. Anthropic's official marketplace is added for you, and according to Anthropic most of what it lists comes from partners and other authors.

Nothing travels the other way: skills you place in a folder stay on that machine.

### In Codex and ChatGPT

OpenAI uses the same format. Its documentation says that skills for ChatGPT and Codex build on the open agent skills standard, which Anthropic originally developed and then released as an open standard at agentskills.io.

- **Codex.** Skills as plain folders are available in the ChatGPT desktop app, the Codex CLI and the IDE extension. Codex reads your personal skills from `~/.agents/skills`. A built-in installer skill fetches curated skills from OpenAI's `openai/skills` repository. You call a skill explicitly with `$` and its name; otherwise Codex picks one when the task matches.
- **ChatGPT.** Skills that are part of a plugin are also available in ChatGPT on the web, on the desktop and on mobile. The help centre describes a **Skills** tab in the plugin directory, where you create a skill in a chat, in an editor or by uploading it. That article names Business, Enterprise, Healthcare and Edu workspaces, subject to their settings. We found no statement there about the personal plans, so look in your own account.

One caveat: Claude Code adds fields of its own to the standard, so a plain skill with a name, a description and instructions is the most portable kind.

## What to check before you install someone else's skill

A skill is text the assistant will follow, and sometimes code it will run. Anthropic names two main risks: prompt injection, where the instructions steer the assistant into something you did not ask for, and data ending up where it should not. Skills you upload or receive from someone are not reviewed by Anthropic, and its advice is to read a skill before you enable it, even when a colleague sent it. OpenAI scans skills uploaded to ChatGPT and adds that the scan does not replace your own judgement.

This routine needs no programming knowledge:

1. **Check where it comes from.** A skill from the maker of a tool you already use is a different matter than a ZIP file from a forum.
2. **Read `SKILL.md` from top to bottom.** It is plain text, and every step should fit the stated purpose. A skill for formatting reports has no reason to read your mail or to upload anything.
3. **Look for scripts.** If the folder contains code you cannot judge, treat the skill like a program from a stranger.
4. **Look for web addresses.** Anthropic warns in particular about skills that fetch content from outside, because that content can change after you checked the skill.
5. **Think about where it runs.** In chat on claude.ai a skill works inside Anthropic's code sandbox. In Claude Code it has the same network access as any other program on your computer, so what counts is what the assistant is allowed to do.
6. **Be stricter with plugins.** A plugin can contain parts that run by themselves. Claude Code shows this warning on a plugin's details page: "Plugins can run code on your computer, with access to your files and shell." Anthropic adds that it does not control what plugins contain, and that the files you reviewed can change with an update.

For companies, [AI agents and GDPR](/blog/ai-agents-gdpr/) covers what an agent reads and where that data goes.

## How Mochi Squad teaches your Mochi a skill with one click

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or newer). You talk to one assistant, your Mochi. It does small things itself and starts helpers for bigger work. Under the hood it runs Claude Code and Codex on your own Claude or ChatGPT plan, without API keys, and there is no server of ours.

A skill teaches your Mochi how you want a kind of work done, and the app has a marketplace for that:

1. Click **Skills** in the icon bar. The marketplace is a page with skills written and checked by the Mochi Squad project. For now there is one, the **Website Studio**, and it is free. More follow once they reach its level.
2. Click a skill to open its page. It shows what you get, the steps, what you need and what the helpers may do.
3. Click **Teach Mochi**. The button carries the name of your Mochi.

Your Mochi then writes in the chat what it can do now and what it needs from you to start, and it asks at most three things.

Learning a skill writes a `SKILL.md` into your skill library. Your Mochi reads it when a task fits and starts one [helper](/docs/helpers/) for each step. You can read, change or remove the skill under **Tools › Learned skills**. More in [Marketplace](/docs/marketplace/).

Measured against the checklist above:

- **Where the catalog comes from.** Only from the Mochi Squad repository on GitHub, and nobody else can publish there. "Checked by the project" means checked by us and not by an independent reviewer.
- **What learning changes.** It changes no rights, and nothing runs by itself. Every marketplace skill also says that nothing is published, uploaded or bought without your yes in the chat.
- **What a skill may do.** What your Mochi and its helpers may do: helpers work in your Mochi's folder and get full access only when your Mochi has it. A new Mochi starts with **Work in its folder**, which runs in the sandbox of Claude Code or Codex: it cannot write outside its folder or read credentials such as SSH keys and the keychain. With **Full access** that protection is gone, also for every helper that follows a skill. See [Access levels](/docs/access-levels/) and [Security](/docs/security/).

Skills in `~/.claude/skills`, `~/.codex/skills` and `~/.agents/skills` appear in Mochi Squad by themselves and stay up to date, and you can drag a skill folder or a `.zip` onto the Skills window. With [Show me once](/docs/show-me/) you do a task once while your Mochi watches, and it writes the task down as a skill. The details are in [Skills](/docs/skills/).

Our docs put the warning plainly: whatever a skill says, your Mochi and its helpers will try to do, within their rights. For a skill from elsewhere, go through the checklist first.

## When adding a skill by hand in Claude is all you need

Quite often it is.

- **You chat with Claude in the browser or the app and want your report format or your checklist followed.** Upload the skill to your account, and it works on every device without a further app.
- **You want Word, Excel, PowerPoint or PDF files.** Those skills are built in.
- **You already work in Claude Code or Codex.** Copy the folder into the skills folder, or install a plugin.
- **You use Windows or Linux.** Mochi Squad is a Mac app only.
- **Your whole team should get the skill inside its Claude or ChatGPT workspace.** That is what the organisation features of the Team, Business and Enterprise plans are for.

Mochi Squad fits when you want one assistant on your Mac that works in your own folders and splits bigger work among helpers, on a Claude plan, a ChatGPT plan or both. With one skill for now, its marketplace is small. If you are looking for a skill for a particular tool, Anthropic's directory with its partner skills is the better place to look.

To start without any terminal, read [Claude Code without the terminal](/blog/claude-code-without-terminal/), and for the choice between the two programs, [Claude Code vs Codex](/blog/claude-code-vs-codex/). The current version of Mochi Squad is always the signed [download for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Frequently asked questions

### What is SKILL.md?

It is the one file every skill needs: a plain text file in Markdown, a simple way of marking headings and lists. At the top it gives the skill's name and a description, and below that the instructions.

### Do I need to code to use or write a skill?

No. Many skills consist of instructions only, and you can write those the way you would brief a new colleague. Scripts are optional.

### Do Claude skills work in ChatGPT or Codex?

In principle yes, because both follow the same open format. Codex reads a skill folder on your computer, and ChatGPT takes skills as uploads or inside a plugin where your plan and workspace allow it.

## Sources

All retrieved on 3 December 2026.

- Anthropic, Skills overview: https://claude.com/docs/skills/overview
- Anthropic, Create custom skills: https://claude.com/docs/skills/how-to
- Anthropic, Connectors, skills, and plugins: https://claude.com/docs/extend/overview
- Anthropic Help Center, What are skills?: https://support.claude.com/en/articles/12512176-what-are-skills
- Anthropic Help Center, Use skills in Claude: https://support.claude.com/en/articles/12512180-use-skills-in-claude
- Anthropic Help Center, the directory: https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory
- Anthropic Help Center, the Plugins page: https://support.claude.com/en/articles/17740565-manage-plugins-skills-and-connectors-from-one-plugins-page
- Anthropic, skills in Claude Code: https://code.claude.com/docs/en/skills
- Anthropic, Claude Code Desktop: https://code.claude.com/docs/en/desktop
- Anthropic, installing plugins: https://code.claude.com/docs/en/plugins/install
- Anthropic, Anthropic's marketplaces: https://code.claude.com/docs/en/plugins/anthropic-marketplaces
- Anthropic, Plugin security and trust: https://code.claude.com/docs/en/plugins/security
- Anthropic, Agent Skills for developers: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- Agent Skills, the open format: https://agentskills.io/home
- OpenAI, Skills & Plugins: https://learn.chatgpt.com/docs/skills-and-plugins
- OpenAI, Build skills: https://learn.chatgpt.com/docs/build-skills
- OpenAI Help, Skills in ChatGPT: https://help.openai.com/en/articles/20001066-skills-in-chatgpt
- Mochi Squad docs, Skills: https://mochi-squad.com/docs/skills/
- Mochi Squad docs, Marketplace: https://mochi-squad.com/docs/marketplace/
