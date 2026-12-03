---
title: "AI Computer Use on a Mac: Let an Assistant Click and Type"
description: "What AI computer use is, what Claude, ChatGPT and Mochi Squad offer for it on a Mac, where it is slow or risky, and how to use it safely. As of December 2026."
slug: ai-computer-use-mac
lang: en
translation: ki-computer-use-mac
date: 2026-12-03
updated: 2026-12-03
keywords: claude computer use mac, ai that controls my computer, ai agent control mac, chatgpt agent computer use, computer use ai safe, claude in chrome
mascot: FF3E51,antenna,wink,none
---

# AI computer use on a Mac: letting an assistant click and type for you

**In short:** Computer use means an AI assistant operates your Mac the way you do: it looks at screenshots, then moves the mouse and types. On a Mac you get it from Anthropic, in the Claude desktop app and in Claude Code, plus the Claude in Chrome extension for websites, and from OpenAI as Computer Use in the ChatGPT desktop app. Mochi Squad, a free Mac app, has no screen control of its own and lets your assistant use Claude Code's or Codex's, behind a switch that is off by default. All of them act on your real desktop and see whatever is on the screen. For most everyday work, an assistant that works on files in one folder is quicker and easier to keep in check.

*Disclosure: we build Mochi Squad. Every statement about Anthropic's, OpenAI's and Apple's products was checked against their official pages on 3 December 2026; the links are listed under "Sources" at the end.*

## What "computer use" means

An agent such as Claude Code or Codex normally works on files: it reads them, writes new ones and runs commands. Computer use adds the graphical surface of your Mac, the windows and buttons built for a person with a mouse.

It works as a loop. The app takes a picture of the screen and sends it to the model, the model answers with one action such as a click or a line of text, and the app carries it out and takes the next picture. Two things follow from that. Every step costs a round trip to the model, so the work is slow next to a person who knows the app. And the model sees everything in the screenshot, including things that have nothing to do with the task.

## What it is good for, and where it is slow or risky

**Good for:** tasks only a graphical interface can reach. Anthropic names native apps, the iOS Simulator, hardware control panels and tools without an API. OpenAI lists testing a desktop app, reproducing a visual bug and changing settings that exist only in a window.

**Slow:** Anthropic describes computer use as "the broadest and slowest" way for Claude to reach an app. According to the API documentation, Claude sometimes behaves as if a step had worked without checking.

**Risky:** screen control runs on your real desktop. The Claude Code docs warn that, unlike the sandboxed shell tool, it has access to whatever you approve.

Both vendors therefore put the screen last. Claude first tries a connector for the service, then a shell command, then the browser, and only then the screen. OpenAI likewise advises a plugin or MCP server where an app has one.

## The options on a Mac at a glance

| | Where it acts | What you need | Status, per the vendor |
|---|---|---|---|
| **Claude desktop app** | apps on your Mac, approved one by one | Pro, Max or Ultra | available; in Cowork a beta on Team and Enterprise |
| **Claude Code in the terminal** | apps on your Mac, approved per session | macOS; Pro, Max or Ultra | research preview |
| **Claude in Chrome** | websites in your Chrome, with your sign-ins | a paid Claude plan | available |
| **ChatGPT desktop app** | apps on your Mac, approved one by one; websites through an extension | Work or Codex; a supported region | available on macOS and Windows |
| **ChatGPT Work on the web** | a cloud browser at OpenAI, not your Mac | an eligible paid plan | replaces the former agent mode |
| **Mochi Squad** | apps on your Mac, through Claude Code or Codex | macOS 14 or later; a Claude or ChatGPT plan | off by default, one switch |

Everything above is as of 3 December 2026. These products change quickly.

### Anthropic: Claude

**In the Claude desktop app.** For Cowork and the Code tab you turn on **Enable computer use** in the settings and grant two macOS permissions. Claude then asks before it uses each app, and the approval lasts for the session. What it may do depends on the kind of app: browsers and trading platforms can only be looked at, terminals and code editors can be clicked but not typed into, and most other apps get full control. On macOS 15 or later, Claude works in background windows so that you can keep using the Mac. In Cowork the feature is available on Pro, Max and Ultra, and as a beta on Team and Enterprise that an owner has to switch on.

**In Claude Code in the terminal.** Anthropic labels this a research preview on macOS for Pro, Max and Ultra. You enable it once per project with `/mcp`. While Claude works, your other apps are hidden, the terminal is left out of the screenshots, and Esc stops it from anywhere.

**In Chrome.** The Claude in Chrome extension lets Claude read, click and fill in forms on websites, in your own browser and with your sign-ins. It is included in the paid plans, and Anthropic still calls it risky despite its safety classifiers.

For developers there is a computer use tool in the API, which Anthropic recommends running in a dedicated virtual machine or container with minimal privileges.

### OpenAI: ChatGPT and Codex

Anyone who searches for "ChatGPT agent" finds a product that has moved on. OpenAI's help page says agent mode is no longer available and points to **Work**, an agent inside ChatGPT for longer tasks. On the web and on the phone, Work runs in OpenAI's cloud and can use a cloud browser there, which never touches the apps on your Mac.

Control of your own computer lives in the ChatGPT desktop app. OpenAI says Computer Use is available there on macOS and Windows, with ChatGPT Work and Codex, in supported regions; the page does not list them. You set it up under **Computer use** in the app's settings, grant the same two macOS permissions and approve each app the first time, with **Always allow** to save an approval. On a Mac it can work in the background, and an optional mode called locked use lets an active task go on after the Mac locks. It cannot automate terminal apps or ChatGPT itself.

For websites the app has a built-in browser with a profile of its own, and a browser extension that works in your real browser, where you are signed in. There ChatGPT asks by default before it touches each new site.

### Mochi Squad

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or later). You talk to one assistant, your Mochi, which does small things itself and starts helpers for bigger work. Under the hood it runs the official Claude Code and Codex on your own Claude or ChatGPT plan ([what it costs](/docs/pricing/)), without API keys and without a server of ours.

It brings no screen control of its own. In your Mochi's settings there is a switch called **May operate the computer (screen, apps and browser)**, and it is off until you turn it on. A Mochi that runs on Claude Code then gets Claude Code's desktop control and controls Chrome through the Claude in Chrome extension. One that runs on Codex keeps Codex's computer control, which comes with the ChatGPT app for Mac.

Helpers never operate the computer, and neither do routines, the tasks that run on a schedule. The assistant is told to use the screen only when you ask, and never to send, buy or delete anything through it without your OK; that is an instruction to the model, which is weaker than a technical block. The docs say plainly that these tools work outside the protected work area. Details are under [Operating the computer](/docs/computer-use/).

Often the opposite direction is more useful. With [Show me once](/docs/show-me/) you do a task yourself while your Mochi watches, and it writes the task down as a skill that says for each point whether it needs the screen.

**To be honest about it:** if screen control is the main thing you want, Mochi Squad adds little. The clicking is done by Anthropic's or OpenAI's software either way, and their own apps document settings for it that the Mochi Squad docs do not describe, such as ChatGPT's locked use.

## Safety: what you are handing over

### Two macOS permissions

All of these apps ask for the same two permissions under **System Settings › Privacy & Security**. **Accessibility** lets an app click, type and scroll in other apps; Apple's help page advises granting it only to apps you know and trust. **Screen Recording**, which current macOS versions list as **Screen & System Audio Recording**, lets an app see your screen.

You give both to an app as a whole, and they stay until you take them back in the same place. Which app the assistant may touch in a given session is decided by its own approval dialogs on top.

### What the assistant can see

A screenshot contains whatever is visible. Anthropic says so directly: Claude can see any information on your screen or in the approved apps, including personal data. Its advice is to close files and apps with sensitive content first and to keep banking, health and government apps out altogether. Claude is trained to avoid typing passwords or card numbers, and Anthropic adds that these safeguards are not perfect. For a company, screenshots with customer data are also a data protection question, which [AI agents and GDPR](/blog/ai-agents-gdpr/) covers.

### Prompt injection

An assistant that reads a web page, an e-mail or a document cannot always tell your instructions from text that only claims to be one. Somebody can hide a sentence in a page that tells the assistant, for example, to fetch your bank statements. This is called prompt injection. Anthropic's API documentation says that instructions on web pages or in images can override yours in some circumstances. OpenAI tells users to treat page content as untrusted. The Mochi Squad docs list it under known limits: the rights limit the damage, but do not prevent it.

Anthropic scans for it, and both vendors have the assistant ask before sensitive steps, which lowers the risk without removing it. Screen control makes the consequences larger, because it runs on your real desktop and, in the browser, acts as you on every site you are signed in to. A sensible routine looks like this:

- Use a separate browser profile without your bank and your work accounts, as Anthropic recommends for Chrome.
- Give one narrow task at a time and name the app.
- Stay at the Mac for anything that sends, buys or deletes.

### Why a folder is usually the better tool

Most work people want to hand over is file work at heart: a report from a pile of PDFs, or a folder of invoices sorted and renamed. An agent that works on files reads the PDF as text instead of looking at a picture of it, and writes the result in one step instead of typing it into a window. If you have never used such an agent, [Claude Code without the terminal](/blog/claude-code-without-terminal/) compares the apps for it.

The bigger difference is that file work can be confined. In Mochi Squad the level **Work in its folder**, which a new Mochi starts with, runs in a protected work area, the sandbox of Claude Code or Codex: the assistant writes only inside its folder and cannot read your credentials or your browser's data. Screen control has no such boundary. See [Access levels](/docs/access-levels/) and the [security model](/docs/security/).

For a calendar or e-mail, a connector is the middle way: the assistant talks to that one service and never sees your screen. In Mochi Squad these are the [connected services](/docs/connectors/). So the order both vendors recommend is also ours: files and commands first, then a connector, then the browser extension, and the screen for what is left.

## Which option fits whom?

- **You have a Claude plan:** the Claude desktop app, or Claude Code if you work in the terminal.
- **You have a ChatGPT plan, or a task must go on while the Mac is locked:** Computer Use in the ChatGPT desktop app.
- **The task consists of websites only:** a browser extension, ideally in a separate profile.
- **Nothing should touch your Mac:** ChatGPT Work with its cloud browser.
- **You mainly want file work in your own folders and screen control now and then:** Mochi Squad.

**When Mochi Squad is not the right pick:** if you use Windows or Linux, because it is a Mac app; if a screen task should run on a schedule, because its routines never operate the computer; or if you want fine control over which apps the assistant may use. In those cases the apps from Anthropic and OpenAI are the better choice.

## Step by step: switching it on in Mochi Squad

1. **Install Mochi Squad** and sign in with your plan. See [Install](/docs/install/).
2. **Open your Mochi's settings** with a click on its name at the top of the chat and turn on **May operate the computer (screen, apps and browser)**. If a session is running, the change applies after a restart.
3. **Allow the two permissions** when macOS asks for **Accessibility** and **Screen Recording**.
4. **Ask for it in so many words.** A harmless first test: "Open the Calculator app and work out 17 times 23."

With Claude, Chrome is opened for you if it is installed; with Codex you need the ChatGPT app for Mac. The current version is always the signed [download for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).

## FAQ

### Can Claude control my Mac?

Yes. In the Claude desktop app and in Claude Code, Claude can take screenshots and use mouse and keyboard in the apps you approve, on Pro, Max and Ultra plans. For websites there is the Claude in Chrome extension.

### What happened to ChatGPT agent?

OpenAI's help page says agent mode is no longer available and points to Work. On your own Mac, the counterpart is Computer Use in the ChatGPT desktop app.

### Is AI computer use safe?

It is the riskiest way to let an assistant work, because it acts on your real desktop with everything on the screen in view and can be misled by text on a page. For a narrow task in a harmless app while you watch, the risk is small. It grows quickly once a browser with your bank or work accounts is involved.

## Sources

All retrieved on 3 December 2026.

- Anthropic, Computer use in Claude Code: https://code.claude.com/docs/en/computer-use
- Anthropic, Claude Code Desktop: https://code.claude.com/docs/en/desktop
- Anthropic Help Center, Let Claude use your computer in Cowork: https://support.claude.com/en/articles/14128542
- Anthropic Help Center, Getting started with Claude in Chrome: https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome
- Anthropic Help Center, Use Claude in Chrome safely: https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
- Anthropic, Computer use tool (API): https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool
- OpenAI, Computer Use in the ChatGPT desktop app: https://learn.chatgpt.com/docs/computer-use
- OpenAI, Browser extension: https://learn.chatgpt.com/docs/chrome-extension
- OpenAI, Browser: https://learn.chatgpt.com/docs/browser
- OpenAI Help, ChatGPT agent: https://help.openai.com/en/articles/11752874-chatgpt-agent
- OpenAI Help, ChatGPT Work and Codex: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex
- Apple, Allow accessibility apps to access your Mac: https://support.apple.com/guide/mac-help/allow-accessibility-apps-to-access-your-mac-mh43185/mac
- Apple, Control access to screen and system audio recording on Mac: https://support.apple.com/guide/mac-help/control-access-screen-system-audio-recording-mchld6aa7d23/mac
- Mochi Squad docs, Operating the computer: https://mochi-squad.com/docs/computer-use/
