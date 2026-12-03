---
title: "One AI Assistant or a Team of Agents: What Actually Works"
description: "One AI assistant or a team of agents? What a multi-agent setup costs you, how Claude Code and Codex handle subagents, and when one assistant is enough."
slug: one-ai-assistant-or-many-agents
lang: en
translation: ein-ki-assistent-oder-viele-agenten
date: 2026-12-03
updated: 2026-12-03
keywords: one ai assistant vs multiple agents, ai agent team, multi-agent setup, claude code subagents, claude code agent teams, codex subagents, do i need multiple ai agents
mascot: FFFFFF,none,happy,blush
---

# One AI assistant or a team of agents: what actually works

**In short:** For most work, one assistant that starts its own helpers when a job is big enough beats a team of agents you manage yourself. Claude Code and Codex already work that way, with a main agent that delegates to subagents, and Mochi Squad made the same move in version 0.4.0. A managed team costs twice: several agents use more of your plan than one, as Anthropic and OpenAI both say in their docs, and you become the one who decides which agents exist, who gets which task and what each of them is doing. A team of named agents is still the better choice when you want fixed roles that stay, with their own schedules and their own rights.

*Disclosure: we build Mochi Squad. Statements about Anthropic's and OpenAI's products were checked against their official pages on 3 December 2026; the links are under "Sources" at the end. Statements about Mochi Squad refer to version 0.4.1.*

## What "multi-agent" means

An AI agent is a model that works with tools: it reads files, runs commands, searches the web and keeps going until the task is done. A multi-agent setup is any arrangement in which several of them work for the same person, and the term covers three quite different ones.

| Arrangement | Who starts the agents | Who you talk to |
|---|---|---|
| **One assistant that delegates** | the assistant, when a job calls for it | the assistant only |
| **Several sessions side by side** | you, one at a time | each session separately |
| **A team that coordinates itself** | a lead agent, usually at your request | the lead, or any member directly |

Both vendors give the same two reasons for splitting work at all. The first is the context window, the amount of text a model can keep in view at once. Search results, logs and file contents fill it quickly, and a worker that does the noisy part in its own context and hands back a summary keeps the main conversation clean. The second is time, because parts of a job that don't depend on each other can run in parallel.

Neither reason requires agents with names and job titles. Those came with the products built on top, and with them came the cost for the person using them.

## What a team of agents costs you

**The first cost is usage.** Every additional agent sends its own requests. Anthropic's docs say that a subagent's requests count toward the same usage limits as your main conversation, and that an agent team uses significantly more tokens than a single session. For sessions you run in parallel yourself, the same docs do the arithmetic: ten agents use your allowance roughly ten times as fast as one. OpenAI writes the equivalent about Codex, where a subagent workflow consumes more tokens than a comparable run with a single agent. In an engineering article from June 2025 about its own research feature, Anthropic reported that agents used about 4 times as many tokens as a chat and multi-agent systems about 15 times as many. Those are Anthropic's figures from that time, and yours will differ.

**The second cost is your attention,** and no pricing page lists it. With a team you manage yourself, four jobs land on your desk:

- **Casting.** You decide which agents exist, and each one needs a name, a role, a model and a set of rights.
- **Dispatching.** For every task you decide who gets it, and then you have to address that agent.
- **Keeping watch.** You need to know who is working on what and who is waiting for your answer.
- **Carrying context.** What one agent found out has to reach the next one, and often you are the courier.

This work grows with the team. Anthropic's guide to agent teams suggests starting with three to five teammates, because each one adds communication and room for conflicts, and two agents that edit the same file overwrite each other's work.

## How the big tools handle it today

As of 3 December 2026:

| | Who starts the workers | Who you talk to | Status |
|---|---|---|---|
| **Claude Code subagents** | Claude, on its own or on request | the main conversation | standard |
| **Claude Code agent teams** | a lead session, on request | the lead or any teammate | experimental, off by default |
| **Claude Code agent view** | you, session by session | each session | research preview |
| **Claude Code projects** | Claude, from one conversation | that conversation | public beta |
| **Codex subagents** | Codex, on request or by instruction | the main thread | on by default |
| **ChatGPT Work subagents** | ChatGPT, on request; on its own at the Ultra level | the chat | eligible accounts |
| **Mochi Squad since 0.4.0** | your Mochi, on its own | your Mochi | current version |

### Claude Code

Anthropic's docs list five ways for Claude Code to work on several things at once: subagents, agent view, agent teams, dynamic workflows and projects.

**Subagents** are the everyday form. A subagent is a worker inside one session that does a side task in its own context and returns a summary. Claude decides when to delegate, based on your request and on each subagent's description, and you can also ask for one by name. Custom ones are Markdown files in a `.claude/agents/` folder. In normal use you don't address subagents, because they report to the conversation that started them.

**Agent teams** are a team in the narrow sense. One session acts as the lead, the teammates are full Claude Code sessions that share a task list and message each other directly, and you can talk to any teammate without going through the lead. Anthropic marks the feature as experimental. It is disabled by default and switched on with an environment variable. The same page says that for sequential tasks, edits to the same file or work with many dependencies, a single session or subagents are more effective.

**Agent view**, a research preview opened with `claude agents` in the terminal, is the side-by-side arrangement: one screen for background sessions that you dispatch yourself. **Projects**, in public beta on the paid plans, go the other way: in one ongoing conversation Claude starts parallel sessions called threads, in Anthropic's cloud unless you ask for your own computer.

### Codex and the ChatGPT app

OpenAI describes one model for both of its agents: Codex and ChatGPT Work, the mode of the ChatGPT app for delegating everyday work, can start specialised agents in parallel and collect their results in one response. Current Codex releases have this enabled by default.

Who triggers it differs. Local Codex delegates when you ask for it directly, or when your `AGENTS.md` file or a skill requests it. In ChatGPT Work you ask as well, with one exception: at an intelligence level called Ultra, which OpenAI limits to eligible accounts and supported models, ChatGPT may delegate on its own. Work's subagents run in OpenAI's hosted environment.

Custom agents are TOML files in a `.codex/agents/` folder, and every Codex subagent inherits the sandbox and approval settings of the session that started it. OpenAI's page describes workers that report back to the main thread; a team of peers that talk among themselves is not something it covers.

### What the two have in common

Both vendors have arrived at the same default: you talk to one agent, it hands parts of the work to workers, and the workers report back to it. A team whose members coordinate among themselves exists at Anthropic, switched off and labelled experimental. And both say in their docs that several agents work best on tasks that are independent of each other.

## Why Mochi Squad went from a squad to one Mochi

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or newer) that runs the real Claude Code and Codex programs on your own Claude or ChatGPT plan, without API keys. Up to version 0.3.4 it was built the way its name suggests: you created agents, each with a name, a job and a chat of its own in a list, and a coordinator sat beside them. That is the managed team from above, with all four jobs on your desk.

Version 0.4.0, released on 3 December 2026, turns this around. You talk to one assistant, [your Mochi](/docs/meet-the-coordinator/), which is what earlier versions called the coordinator. The docs sum up the change in one sentence: you never have to pick an agent.

- **Small things it does itself,** such as answering a question, reading a file, writing a short text or changing a file in your folder.
- **For bigger work it starts [helpers](/docs/helpers/).** It splits the job into parts and starts one helper per part, each on a model that fits: a strong one for design, writing and hard thinking, a fast one for simple or bulk work. Claude and ChatGPT models both work. Independent parts run side by side, with at most four helpers of a folder working at the same time.
- **It checks before it reports.** A helper's report goes to your Mochi, which compares it with what you asked for and sends the helper back with a note if something is missing. Otherwise you get the result in a few sentences and the names of the files.
- **You can look in, but you don't have to.** While helpers work, each shows as a line under the chat with its name, its role and what it is doing right now. A click opens its chat.
- **The housekeeping happens by itself.** A helper that nobody needed for a day is put away and comes back with its earlier chat when the same role is needed again. Your Mochi's chat sums itself up when it gets long, and what matters for longer is kept in [Mochi Memory](/docs/memory/).

Measured against the four jobs, casting and dispatching are now your Mochi's work, keeping watch is optional, and the context travels through one assistant that remembers it. The [marketplace](/docs/marketplace/) follows the same idea: a skill describes how one kind of work is done, as the steps of a small team, and your Mochi starts one helper per step.

Two limits come with this.

**Rights are shared.** Helpers work in your Mochi's folder, inside the same sandbox, also when your Mochi itself is set to **Look only**. If your Mochi has **Full access**, its helpers have it too and work without asking, and the docs warn that this covers everything they do, including the steps a marketplace skill describes. A new Mochi starts with **Work in its folder**, inside the sandbox of Claude Code or Codex, and for most work that is the level to keep. See [Access levels](/docs/access-levels/).

**A helper has no settings.** You can't give a single helper narrower rights, a fixed model or a schedule. For that you need the other kind of agent.

## When managing named agents yourself is the better choice

The squad has not disappeared. Agents you set up in earlier versions are still there as [permanent agents](/docs/agents/), you can create new ones, and in the [squad chat](/docs/team-chat/) you still write `@Mira` to reach one agent and `@all` to reach everyone. The docs say that most people never need one. These are the cases in which you do, in Mochi Squad and elsewhere:

- **The job comes back and belongs to a role.** A permanent agent has its own [routines](/docs/routines/), which start at a set time or when a folder changes, for example. Helpers have none, and a routine of your Mochi runs without its tools, so it starts no helpers.
- **Different jobs need different rights.** A reviewer that may only read is safer than a helper that inherits whatever your Mochi is allowed. A permanent agent has a level of its own, and the **Reviewer** template starts with **Look only**.
- **You want a fixed voice, model or plan.** A permanent agent has its tasks, a character, a provider and a model, and it can run on a particular plan if you have several. For a helper, your Mochi decides.
- **You want independent opinions and want to hear each of them.** A writer on a Claude model and a reviewer on a ChatGPT model, each addressed directly, need named agents. Anthropic recommends its agent teams for the same kind of work, research and review above all.
- **You have several unrelated tasks and want to steer each one.** Then sessions side by side are the right tool, such as agent view in Claude Code.

**When Mochi Squad is not the right pick at all:** if you use Windows or Linux, because it is a Mac app; if the work has to continue while your computer is off, which Claude's projects can do in the cloud; or if you live in the terminal and want to define each worker's tools in a file yourself. Then Claude Code and Codex, used directly, are the better choice. We compare the two in [Claude Code vs Codex](/blog/claude-code-vs-codex/).

## A rule of thumb

1. Start with one assistant and let it decide when to delegate.
2. Add a named agent when a job returns on a schedule or needs rights that differ from your assistant's.
3. Use a self-coordinating team only where independent views are the point of the exercise, and keep it small.
4. If you spend more time routing tasks than reading results, you have more agents than the work needs.

To try the one-assistant model, [download Mochi Squad for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg) and give your Mochi [a first task](/docs/first-agent/).

## FAQ

### Do I need a multi-agent setup?

Usually not one you build yourself. Claude Code and Codex can delegate to subagents inside a normal session, and in Mochi Squad your Mochi starts helpers on its own. Managing a team yourself pays off for recurring roles and for jobs that need rights of their own.

### Are Claude Code subagents the same as agent teams?

No. Subagents work inside one session and report back to it. An agent team consists of several full sessions with a lead, a shared task list and direct messages between teammates, and it is experimental and disabled by default.

### Does it cost more to run several agents?

In usage, yes. Anthropic and OpenAI both say that workflows with several agents consume more than a single agent doing the same job. There is no separate fee, because the agents draw on the limits of the same plan. In Mochi Squad, the gauge in the app warns you at 80 % and 95 % of a limit. See [Plan usage](/docs/plan-usage/).

## Sources

All retrieved on 3 December 2026.

- Anthropic, Run agents in parallel: https://code.claude.com/docs/en/agents
- Anthropic, Create custom subagents: https://code.claude.com/docs/en/sub-agents
- Anthropic, Agent teams: https://code.claude.com/docs/en/agent-teams
- Anthropic, Agent view: https://code.claude.com/docs/en/agent-view
- Anthropic, Projects: https://code.claude.com/docs/en/claude-projects
- Anthropic, How we built our multi-agent research system (13 June 2025): https://www.anthropic.com/research/multi-agent-research-system
- OpenAI, Subagents: https://learn.chatgpt.com/docs/agent-configuration/subagents
- OpenAI, Get started with ChatGPT Work: https://learn.chatgpt.com/docs/get-started-with-work
- Mochi Squad docs, What's new: https://mochi-squad.com/docs/in-development/
- Mochi Squad docs, Helpers: https://mochi-squad.com/docs/helpers/
- Mochi Squad docs, Permanent agents: https://mochi-squad.com/docs/agents/
