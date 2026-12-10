---
title: FAQ
summary: Short answers to the questions people ask most.
app: 0.7.0
---

## Does Mochi Squad cost anything?

No. The app is free and open source under the Apache License 2.0, at work and in companies too, with no per-seat fee. You need a Claude or ChatGPT plan for your Mochi to run on.

## Can I use it at work?

Yes, for free, as an employee, a freelancer or a company. See [Using Mochi Squad at work](work-and-license.md).

## Do I need an API key?

No. Mochi Squad uses Claude Code and Codex with the subscription you sign in with.

## Do I need both Claude and ChatGPT?

No. One is enough. Your Mochi and its helpers can run on either.

## Is this allowed with my subscription?

See [Your subscription](subscriptions.md).

## Does Mochi Squad see my data?

No. No server of ours sees your work, and your files are stored on your Mac. What your Mochi and its helpers read and write goes to Anthropic or OpenAI through their own programs, as when you use them directly. Messengers, dictation and the apps from the Mochi Store add their own ways if you use them; the bank sign-in of the Finance app passes through a page on our site that forwards a code to your Mac. See [Where your data is](data.md).

## Can it break things on my Mac? {#can-agents-break-things-on-my-mac}

With **Look only** and **Work in its folder** your Mochi and its helpers work in a protected work area, the sandbox of Claude Code or Codex: they cannot write outside the squad's folder or read your credentials. With **Full access** your Mochi can do anything your user account can, and so can the helpers it starts. See [Access levels](access-levels.md).

## Do I have to create agents? {#how-many-agents-can-i-have}

No. You talk to one Mochi, and it starts [helpers](helpers.md) on its own when work needs them, at most four at the same time. If you want an agent with a fixed name and job, you can still set up [permanent agents](agents.md). At most 8 sessions run at the same time.

## What happened to my agents?

Nothing. Agents you created in an earlier version are still there as permanent agents, under **Tools › Helpers and chats**. Your Mochi gives them the work their role fits.

## Do routines run when the app is closed?

Routines at a time, every few hours or on a folder change do. Keyword routines need the app open; a start link opens it. The Mac must be awake. When a routine or watcher has something to tell you and the app is closed, Mochi Squad opens in the background, tells you on the Mac and on your phone, and closes again. See [Routines](routines.md).

## Which version is the download?

| Version | Where you get it |
|---|---|
| 0.7.0 | The signed [download](install.md), and the source code on `main` |

The iPhone app is not part of the download. See the next question.

## Is there an iPhone app?

Yes, but not in the App Store. You build it yourself with Xcode from the source code and run it in the iOS Simulator or on your own iPhone. A copy you build yourself reaches the Mac only in the same Wi-Fi. See [iPhone app](iphone-app.md). Telegram and WhatsApp work without building anything: see [Telegram and WhatsApp](messengers.md).

## Does it work on Windows or Linux?

No. Mochi Squad is a Mac app for macOS 14 or newer. A Windows version is not available yet, and neither is one for Linux.

## Which languages does it speak?

The interface comes in English and German; until you choose one, it follows your Mac. Agents answer in whatever language you write to them.

## Can I use it without internet?

No. The agents' models run at Anthropic or OpenAI.

## Can I see what is being done? {#can-i-see-what-an-agent-does}

Yes. While your Mochi works, the chat shows its steps live in plain words, and each answer keeps an *N steps* summary ([Watch the work](chat.md#live-steps)). Helpers at work show as lines under the chat, and their reports are folded lines you can open ([Helpers](helpers.md)). The **Activity** tab of the [right column](context-and-computer.md) and the **Running tasks** page show what is running right now.

## How do I update?

It updates itself, after asking: a round button with a **1** in the icon bar says a new version is out. See [Updates](updates.md).

## How do I remove everything?

See [Resetting](data.md#resetting).
