---
title: Chat
summary: Talk to your Mochi, see the files it names, watch its helpers work and answer questions with a click.
app: 0.6.0
---

## Write to your Mochi {#write-to-an-agent}

The window shows one chat: your Mochi's. Type in **Message …** and press <kbd>⌘↩</kbd> or the send button. If no session is open, your message starts one; your Mochi continues its last chat. The Mochi at the top of the icon bar (<kbd>⌘1</kbd>) brings you back here from anywhere.

The same applies in the chat of a helper or a permanent agent, which you open from **Tools › Helpers and chats**.

Your message appears in the chat at once. Below it you see how far it got:

- *Waiting until … is free*: the agent's program cannot take input right now, for example while it starts. Mochi Squad tries again every second and keeps the order of your messages.
- *Handing over …*: the message is being typed into the session.
- *Delivered*: the message was really submitted to the session.
- *Not delivered: the session ended*, *Not delivered: Mochi Squad was quit first* or *Not delivered: … now runs another session, so it was not handed over there*, with **Send again** and **Remove** next to it. A message is never handed to another session than the one you typed it for.

Once the agent has read it, *Read at …* stands small under your message; *Queued at …* means the program only queued it while it was busy. What you typed but did not send, and attached files, stay when you open another chat.

On a new task your Mochi first confirms in one sentence what it will do, and on longer work it gives short updates. Routines stay quiet.

The agent's answers stand on the background like a page; only your own messages have a bubble. Markdown tables appear as real tables and scroll sideways when they are wide.

## Files in the chat {#files-in-the-chat}

When an answer names a file, the chat shows it under the message: pictures as thumbnails that open large, videos and audio with a player, the first page of a PDF, the first rows of a CSV, TSV or Excel table, and the first lines of text and code. Each file has **Quick Look** (also the space bar), **Show in Finder**, **Open on the whiteboard** (see [Whiteboard](whiteboard.md)) and, for ordinary documents and media, **Open with default app**.

- Only files that exist are shown, and only from the squad's folder or the agent's own session folder. Nothing from other squads, Mochi Memory, your Obsidian vault or protected folders such as `.ssh`, `.claude` or `.codex`.
- Large files, files on a network volume and cloud files that are not downloaded get **Load preview** instead of a preview of their own.
- Apps, scripts, web pages and links are never opened with a click.

## Watch the agent work {#live-steps}

While an agent works, a block *… is working …* stands in the chat instead of the three dots. It shows its last three steps in plain words, such as *reads BRIEFING.md*, *searches the web: …* or *runs a command: …*. **All · N** opens the full list. Keys, tokens and passwords in a step are shown as •••.

When the answer is there, a folded *N steps* summary stays below it; click it to see what the agent did. New answers appear about a tenth of a second after the program writes them.

## Helpers in the chat {#helpers}

For bigger work your Mochi starts [helpers](helpers.md).

- While a helper works, it shows as a line under the chat: its Mochi, name and role, and what it is doing right now. Click the line to open the helper's chat.
- What your Mochi handed to a helper, and what the helper reported, are one folded line each (*Task from …*, *… reported*) with the first words. Click it to read all of it.
- Your Mochi checks each report and tells you the result in its own words.

## Answering questions {#answering-questions}

Claude Code and Codex sometimes ask before they act. Mochi Squad shows the question in the chat.

Everyday steps (reading, a command in the protected work area, a look on the web) ask in one quiet line with **Allow** and **No**; **Details** shows the program's own wording. Deleting files, administrator rights and changes outside the squad keep the full card:

- ***… needs your permission***: read what is planned, then click **Allow** or **Deny**. Some questions offer more, such as **Allow and don't ask again** or **Always allow for this session**. The program's own wording is shown small below.
- ***… has a question***: choose one of the answers.
- ***…'s program shows a notice***: click **Continue**.

Before an answer is sent, Mochi Squad checks that the program still shows the same question; if it changed, nothing is sent.

A helper's question appears in your Mochi's chat, so you answer it there. While another chat or a page is open, a banner at the top of the window says who is waiting for your OK.

## The program behind the chat {#the-console}

Every session runs in the real Claude Code or Codex program. You do not see it and do not need to: sign-in, questions and errors all show up in the chat. The switch between **Chat** and **Program output** of earlier versions is gone.

When a program waits for you to sign in, Mochi Squad opens a window of its own for it; **Show program output** there shows what the program itself writes. See [Sign in](sign-in.md).

## Running tasks {#running-tasks}

**Running tasks** in the bar on the left (the pulse line, with the number of open sessions) opens a page with every open session of all squads: who works on what (*Getting started …*, the latest step, *Waits for your answer to a question*, *Finished*), how long it has been running, **Open chat** or **Answer**, and a stop button (**Stop …**). The chat history is kept when you stop a session; it starts again with the next message. A stopped session is taken off the list with **×** (**Remove from the list**). The Mochi at the top of the icon bar, or the **×** at the top (**Back to the chat**), takes you back to your chat.

At most 8 sessions run at the same time.

If you change an agent while its session runs, the chat says *You changed Mira. The running session still works with the old settings.* with **Restart agent**.

## Earlier chats

- **Load earlier messages** at the top of a chat shows older messages.
- **More chats** in **Tools › Helpers and chats** holds older conversations: chats you [tidied up](tidy-up.md), older chats of an agent (each agent keeps its last 8 in its own chat), chats of removed agents, and chats you held in Claude Code or Codex outside Mochi Squad. Those can only be read here.

## Quitting with open sessions

When you quit while sessions are open, Mochi Squad asks:

- **Keep running in the background**: the app stays open and is only hidden. Open sessions keep working, including those with full access. Click the Dock icon to bring it back.
- **Quit**: the sessions close; the chat histories are kept.
