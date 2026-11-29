---
title: Mochi Squad and OpenClaw
summary: A factual comparison with OpenClaw (formerly Clawdbot and Moltbot), the open-source personal agent you reach through messengers. As of 29 November 2026.
app: 0.2.1
---

OpenClaw, earlier called **Clawdbot** and then **Moltbot**, is a free, open-source personal agent that runs on your own hardware and that you reach through messengers. Statements about OpenClaw come from its [README](https://github.com/openclaw/openclaw) as of **29 November 2026**.

## At a glance

| | Mochi Squad | OpenClaw |
|---|---|---|
| Made for | A squad of named agents for your projects, in a Mac app | One personal agent you write to in your messengers |
| License and cost | Apache-2.0, free | MIT, free |
| Where it runs | Your Mac | Your computer or server: macOS, Linux, Windows (WSL2) |
| Models | Claude Code and Codex, the official programs on your own plan | Many hosted and local models, Claude and Codex among them |
| What an agent may do by default | Sandbox (read only, or edit in the folder). Full access only if you switch it on | Tools run directly on the computer for the main session unless you set up a sandbox |
| How you use it | Native Mac app with chat, console and squad chat; iPhone app in development; Telegram and WhatsApp | Messengers (WhatsApp, Telegram, iMessage, Signal, Slack, Discord and more), plus companion apps |
| Setup | Install the app, choose a folder | Install from the command line, then configure |

## Where OpenClaw is ahead

- **Many more messengers and models,** local models included.
- **More platforms,** including Linux and Windows.
- **A very large community** and many add-ons.

## Where Mochi Squad is different

- **Safe by default.** New agents start in the sandbox of Claude Code or Codex. You turn on full access per agent, on purpose. See [Access levels](access-levels.md) and the [Security model](security.md).
- **A squad you can see.** Several agents with their own jobs, a coordinator, a squad chat and a live view of what each one does. See [Computer view](context-and-computer.md).
- **No setup on the command line.** A signed Mac app that updates itself after asking.
- **The official clients.** Your agents are the unmodified Claude Code and Codex, signed in with your own plan.

> [!NOTE]
> Mochi Squad is an independent project, not affiliated with OpenClaw or its foundation. "CloudBot" is a frequent mishearing of the old name Clawdbot. Spotted a mistake? [Tell us](feedback.md).
