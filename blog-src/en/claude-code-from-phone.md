---
title: "Claude Code From Your Phone: Every Way Compared"
description: "How to use Claude Code from your phone: Remote Control, cloud sessions, Telegram channels, Codex remote access and Mochi Squad compared, as of December 2026."
slug: claude-code-from-phone
lang: en
translation: claude-code-vom-handy
date: 2026-12-02
updated: 2026-12-03
keywords: claude code from phone, control claude code from phone, claude code remote control, claude code telegram, claude code whatsapp, claude code iphone, codex from phone
mascot: 1CC3B0,cap,happy,none
---

# Claude Code from your phone: every way compared

**In short:** Yes, you can use Claude Code from your phone, in three official ways. Remote Control steers a session that runs on your own computer from the Claude app. Cloud sessions run on Anthropic's servers and keep going with your laptop closed, but work on a copy of a GitHub repository. Channels let you write to a running session through Telegram, Discord or iMessage. OpenAI offers the same two models for Codex in the ChatGPT app. Mochi Squad, a free Mac app, adds a fourth route: you write to your Mochi, the one assistant in the app, over Telegram or WhatsApp, and it does the work on your Mac and starts helpers when a job needs them.

*Disclosure: we build Mochi Squad. Every statement about Anthropic's and OpenAI's products was checked against their official pages on 2 December 2026; the links are listed under "Sources" at the end. Statements about Mochi Squad refer to version 0.4.1.*

## What "from your phone" really means

Nothing runs on the phone itself. Anthropic's own mobile page says so plainly: the app is a client for Claude Code sessions, not a place where code runs. So the real question is where the work happens while you hold the phone, and there are only two answers.

**On your own computer.** The agent works in your real folders, with your files, programs and settings. The price is that the computer has to stay on and awake. Remote Control, channels, Codex's remote access and Mochi Squad all work this way.

**In the provider's cloud.** The agent works on a fresh virtual machine. Your laptop can be closed or switched off, but the agent sees only what you put there, usually a repository from GitHub, and not the files on your computer. Claude's cloud sessions and Codex Cloud work this way.

Once you know which of the two you need, the choice gets easy.

## The options at a glance

| | Work runs | Computer must be on | New task from the phone | Sees your local files | What you need |
|---|---|---|---|---|---|
| **Claude Code Remote Control** | your computer | yes | continue a session; on demand in server mode | yes | Pro, Max, Ultra, Team or Enterprise; Claude app |
| **Claude cloud sessions** | Anthropic's cloud | no | yes | no, a repository only | Pro, Max, Ultra, Team, some Enterprise seats; GitHub |
| **Claude Code channels** | your computer | yes, session open | yes, by message | yes | Bun, a bot token (Telegram, Discord); research preview |
| **Codex remote access** | your Mac or PC | yes, app open | yes | yes | ChatGPT desktop app and mobile app |
| **Codex Cloud** | OpenAI's cloud | no | yes | no | Plus, Pro, Business, Enterprise, Edu; not Free or Go |
| **Mochi Squad** | your Mac | yes, app open | yes, to your Mochi | yes | Mac with macOS 14 or later; Telegram or WhatsApp |

Everything above is as of 2 December 2026. These products change quickly.

### Claude Code Remote Control

Remote Control connects the Claude app on iOS and Android, or claude.ai/code in a browser, to a Claude Code session on your machine. The work stays local the whole time, so the agent keeps its access to your files. According to the docs it is available on Pro, Max, Ultra, Team and Enterprise plans, not with API keys, and on Team and Enterprise an owner has to switch it on first.

You can start it from the terminal, from the Code tab of the Claude desktop app or from the VS Code extension. In a session that is already open you type `/remote-control`; the session shows a QR code, you scan it, and the conversation continues on the phone under **Code**. Permission questions are forwarded and stay open until you answer, and the app can send a push notification when a long task finishes or Claude needs a decision.

Two limits matter in practice. The computer has to stay on with Claude Code running; close the terminal or quit the desktop app and the session goes offline. And an ordinary session carries one remote connection. If you want to open new sessions from the phone, the docs describe a server mode (`claude remote-control`) that creates sessions on demand, optionally each in its own git worktree. That mode is started in the terminal.

**Best for:** people who already work in Claude Code at their desk and want to keep an eye on a running task from the sofa or the train.

### Claude cloud sessions

Cloud sessions live in the same **Code** tab of the Claude app. You pick a repository and a branch, describe the task and send it. Claude clones the repository into an isolated virtual machine managed by Anthropic, makes its changes and pushes a branch. Because nothing runs on your computer, the work continues with your laptop closed.

The catch is in the same sentence: the session sees the repository, not your machine. Anthropic's quickstart answers "uses your local config" with no, repo only. Cloning and pull requests need GitHub. Cloud sessions are included in Pro, Max, Ultra and Team, and in Enterprise for premium and Chat + Claude Code seats.

**Best for:** code that already lives on GitHub, and tasks that should finish while your computer is off.

### Claude Code channels: Telegram, Discord and iMessage

Channels are the official answer to "Claude Code Telegram". A channel is a plugin that pushes messages into a running Claude Code session, and Claude replies through the same chat. Telegram, Discord and iMessage are included; Anthropic labels the whole feature a research preview and warns that the syntax may change.

Setting up Telegram takes six steps in the terminal: create a bot with BotFather, install the plugin, configure the token, restart Claude Code with the `--channels` flag, send the bot a message and pair your account with the code it answers. Each channel plugin needs the Bun runtime. The plugins check senders against an allowlist, so strangers who find your bot are ignored.

Things to know before you rely on it: messages only arrive while the session is open, so an always-on setup needs a terminal that never closes. A channel can forward permission questions only if it declares that ability; otherwise the session waits for you at the computer. The docs also warn that anyone who can reply through the channel can approve tool use. There is no official WhatsApp channel on Anthropic's list.

**Best for:** developers who are comfortable in the terminal and want to nudge one long-running session by message.

### Codex from your phone

OpenAI mirrors both models. **Codex Cloud** runs tasks on OpenAI-managed computers, can be started from the ChatGPT mobile app and keeps working while your computer sleeps. It is included in Plus, Pro, Business, Enterprise and Education accounts, not in Free or Go, and a cloud environment has to be created on desktop or web before you can pick it on mobile.

**Remote access** is the local counterpart. In the ChatGPT desktop app on macOS or Windows you open Settings, then Connections, and allow control of this computer; a QR code pairs your phone. From then on you can start new chats in your projects, approve commands and get notified when a task needs you. OpenAI says setup starts from the app and cannot be done from the Codex CLI, and that remote access stops while the computer sleeps, is offline or the app is closed. Availability depends on rollout and, in a workspace, on your admin.

**Best for:** people who work with Codex and already have the ChatGPT app on both devices.

### Mochi Squad: write to your Mochi in Telegram or WhatsApp

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or later) that runs the official Claude Code and Codex on your own Claude or ChatGPT plan. In the app you talk to one assistant, [your Mochi](/docs/meet-the-coordinator/). From the phone you don't steer a single session. You write to **your Mochi**, which does small things itself, starts [helpers](/docs/helpers/) for bigger work and answers you in the messenger, also when a helper did the work.

- **Telegram** uses a bot you create yourself, through Telegram's official bot interface. Setup happens in the app's settings with a token and a QR code, without the terminal. Only your linked account can write to your Mochi.
- **WhatsApp** links your Mac as a device of your own account and uses only your *Message yourself* chat.
- **Voice messages** are turned into text on your Mac. **Photos and files** you send are saved as attachments on your Mac, and files an answer names can be sent back to your phone.
- **Questions with a clear yes or no** reach the messenger too: as **Allow** and **No** buttons on Telegram, as a numbered reply on WhatsApp.
- **Routines** can start on a keyword such as `#report`, and their results arrive on the phone.

Mochi Squad runs no server. The Mac asks Telegram for new messages itself, so no port is opened and nothing is reachable from outside. The details are in [Telegram and WhatsApp](/docs/messengers/).

**To be honest about it:** the WhatsApp connection uses an unofficial library, because WhatsApp offers no official way to do this for private accounts. WhatsApp's terms don't allow that, there is a small risk that a number gets blocked, and it needs Node.js. Telegram is the route we recommend. There is also a Mochi [iPhone app](/docs/iphone-app/), but it is not in the App Store yet: today you build it yourself with Xcode, and a self-built copy reaches the Mac only in the same Wi-Fi.

## Which option fits whom?

- **You started a task at your desk and want to follow it on the go:** Remote Control for Claude Code, remote access for Codex.
- **Your computer will be off:** Claude cloud sessions or Codex Cloud. Nothing else on this list works without a running machine.
- **You live in the terminal and want Claude in Telegram or Discord:** channels.
- **You don't want a terminal at all, or you want to hand over a bigger job that gets split among several helpers:** Mochi Squad with Telegram.
- **You need the files on your computer, not a repository:** any of the local routes. Cloud sessions and Codex Cloud can't reach them.

**When Mochi Squad is not the right pick:** if you use Windows or Linux (a version for them is not available yet), if tasks must run while your Mac is asleep or switched off, or if you want a polished phone app from the App Store today. In those cases the official apps from Anthropic and OpenAI are the better choice.

## Step by step: Telegram with Mochi Squad

1. **Install Mochi Squad** and finish the first launch. Your Mochi is there from the first start, so you don't create an agent. See [Install](/docs/install/) and [First launch](/docs/first-launch/).
2. **Open Settings › Phone & messengers** and click **Set up** next to Telegram.
3. **Create your bot.** Click **Open BotFather**, send `/newbot` and pick any name. BotFather answers with a token.
4. **Paste the token** into **Bot token** and click **Connect**. The token is stored in your Mac's keychain.
5. **Scan the code** with your phone and press **Start** in the chat with your bot.
6. **Confirm your account** in the window on the Mac with **Yes, link it**.

From now on, a message to your bot is a message to your Mochi. For answers at any hour, turn on **Keep this Mac awake while Mochi Squad is open**, described under [Keeping the Mac awake](/docs/keep-awake/). The current version is always the signed [download for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## Security: your phone becomes a key

Every route on this list turns your phone into a way of giving orders to an agent on a computer. That deserves a moment of thought.

- **Lock the phone.** Whoever holds your unlocked phone, or controls your Telegram or WhatsApp account, can give tasks with everything the agent is allowed to do.
- **Give the agent only the rights it needs.** In Mochi Squad a message from your phone reaches your Mochi and nobody else, with the rights you gave it. You choose between **Look only**, **Work in its folder** and **Full access**; a new Mochi starts with **Work in its folder**, and the first two levels run in the sandbox of Claude Code or Codex. Helpers work in the same folder, and full access for your Mochi covers them too. See [Access levels](/docs/access-levels/). In Remote Control, Anthropic does not let you pick the mode without any permission checks from the app.
- **Remember where messages travel.** With a messenger, your tasks and the answers also pass through Telegram or Meta. With Remote Control, the transcript is stored on Anthropic's servers while connected. What that means for a company is covered in [AI agents and GDPR](/blog/ai-agents-gdpr/).

## Frequently asked questions

### Is there a Claude Code app for the iPhone?

Not a separate one. Claude Code sits in the **Code** tab of the regular Claude app for iOS and Android, which shows your cloud sessions and your Remote Control sessions.

### Can I start a new Claude Code session from my phone?

A cloud session, yes: pick a repository and send the task. For a session on your own computer, Remote Control is built around continuing one you started there; its server mode can create sessions on demand. With Mochi Squad, every message to your Mochi can be a new task: it does small things itself and starts helpers for bigger ones.

### Does my computer have to stay on?

For everything that works with your local files, yes: Remote Control, channels, Codex remote access and Mochi Squad. Only cloud sessions and Codex Cloud run without it.

### Does Claude Code work with WhatsApp?

Anthropic lists official channels for Telegram, Discord and iMessage, not for WhatsApp. Mochi Squad connects WhatsApp through an unofficial library, with the risks described above.

### Do I need an API key?

No. Remote Control and cloud sessions run on your Claude plan, Codex on your ChatGPT plan, and Mochi Squad starts the official programs with the plan you already have. What each plan includes is listed under [What it costs](/docs/pricing/).

### Is controlling my computer from the phone safe?

Remote Control makes outbound connections only and opens no ports on your machine, according to Anthropic. Mochi Squad fetches messages itself and runs no server. In both cases the bigger risk is an unlocked phone combined with an agent that may do everything.

### Can I do this without the terminal?

With Mochi Squad and with the desktop apps from Anthropic and OpenAI, yes. Channels are set up in the terminal. More on that in [Claude Code without the terminal](/blog/claude-code-without-terminal/).

## Sources

All retrieved on 2 December 2026.

- Anthropic, Remote Control: https://code.claude.com/docs/en/remote-control
- Anthropic, Claude Code on mobile: https://code.claude.com/docs/en/mobile
- Anthropic, Claude Code on the web (cloud sessions): https://code.claude.com/docs/en/claude-code-on-the-web
- Anthropic, cloud sessions quickstart: https://code.claude.com/docs/en/web-quickstart
- Anthropic, Channels: https://code.claude.com/docs/en/channels
- Anthropic, Channels reference: https://code.claude.com/docs/en/channels-reference
- OpenAI, ChatGPT and Codex on mobile: https://learn.chatgpt.com/docs/mobile
- OpenAI, Remote connections: https://learn.chatgpt.com/docs/remote-connections
- OpenAI, Codex Cloud: https://learn.chatgpt.com/docs/cloud
- OpenAI Help, Using Codex with your ChatGPT plan: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI Help, ChatGPT Work and Codex: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
- Mochi Squad docs, Telegram and WhatsApp: https://mochi-squad.com/docs/messengers/
