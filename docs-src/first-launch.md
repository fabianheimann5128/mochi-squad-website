---
title: First launch
summary: The first time you open Mochi Squad, it sets itself up in two short steps. Here is what each one asks, and what you see afterwards.
app: 0.4.1
---

## Started from the disk image?

If you open Mochi Squad straight from the disk image or from Downloads, it first asks whether to move itself into the Applications folder. Click **Move**: updates only work from there. See [Move to Applications](install.md#move-to-applications).

## Apple's command line tools

Mochi Squad's helper scripts run on the Python that comes with Apple's free command line tools. If your Mac does not have them, the first screen says so.

1. Click **Install command line tools**.
2. Follow the installer that macOS opens. It usually takes a few minutes.
3. Mochi Squad continues by itself once the tools are there.

If you closed Apple's window by mistake, click **Open the installer again**.

## Step 1: language, your name and a folder {#step-2-your-first-project}

- Choose **English** or **Deutsch** at the top. You can change it later in [Settings](settings.md).
- **What is your name?** Your first name. Your Mochi uses it when it talks to you. It is filled in from your Mac account.
- **The folder.** Your Mochi works in a folder: code, a collection of texts, whatever you like. Mochi Squad suggests `~/Mochi Squad` and creates it for you. Click **Change** to choose another one. You can add more folders later.

Some folders are not allowed, such as your whole home folder or `~/Library`. See [Folders](first-project.md#which-folders-are-allowed).

Click **Continue**.

## Step 2: sign in with your subscription {#step-3-sign-in-with-your-subscription}

You see one row for **Claude Code** and one for **Codex**. Each row shows its state:

| State | What to do |
|---|---|
| not installed yet · one click | Click **Install**. The program's official installer runs in a small window, without an admin password, and the sign-in follows. If the installer does not work, **Open the guide** in that window opens the program's install page. |
| installed · sign in with your … plan | Click **Sign in**. See [Signing in](sign-in.md). |
| signed in | Nothing. It is ready. |

Next to the state you see the installed version, for example *signed in · 2.1.332*. If that version is too old for the model your Mochi uses, a card under the row says so and offers **Update now**. See [Claude Code or Codex is out of date](troubleshooting.md#client-out-of-date).

One program is enough. While this step is open, Mochi Squad checks every few seconds, so a program you install or sign in to now shows up by itself. A line below says which program your Mochi will run with: Claude Code if you are signed in there, otherwise Codex.

Click **Let's go**.

## What you see next

The main window opens with your Mochi's chat. There are only two parts:

- **The icon bar** on the left. It is all the navigation there is. See [The icon bar](#the-icon-bar).
- **The chat** with your Mochi. There is no chat list.

On demand, a **right column** with the tabs **Activity** and **Library** opens beside the chat (the chip button at the top right, **Under the hood**), and a [whiteboard](whiteboard.md) can stand beside the chat.

## The icon bar {#the-icon-bar}

The narrow bar on the far left holds round buttons. Hover over one to see what it does.

At the top:

- **Your Mochi** (<kbd>⌘1</kbd>): one click takes you back to your chat, from any page and from a helper's chat.
- **Skills**: the [marketplace](marketplace.md), where you teach your Mochi something new with one click.
- **Running tasks**: a page with every open session, those waiting for you first, each with what it is doing, **Open chat** or **Answer**, and a button to stop it. A small number on the button counts the running sessions.
- **Requests**: appears only while your Mochi waits for your word on full access for a permanent agent.
- **Tools**: a small menu with **Mochi Memory** ([Mochi Memory](memory.md)), **Connected services** ([Connected services](connectors.md)), **Learned skills** ([Skills](skills.md)), **Watchers** ([Watchers](watchers.md)) and **Helpers and chats** ([Helpers](helpers.md#helpers-and-chats)).

Settings, Mochi Memory, the marketplace and running tasks open as pages that fill the window. The Mochi at the top of the bar always leads back to your chat.

At the bottom:

- A round button with a **1** when a new version of Mochi Squad is out. See [Updates](updates.md).
- The plan gauge. See [Plan usage](plan-usage.md).
- **Help** (the speech bubble with a question mark): **What's new?**, **Documentation** (one page that explains every part of the app; <kbd>⌘F</kbd> searches), **Show the tour again**, **Suggest a feature** and **Report a bug**. See [Feedback](feedback.md).
- The gear: [Settings](settings.md).

## The tour and getting to know each other {#the-tour}

A short tour points at your Mochi, the skills, the tools and the settings. **Skip tour** ends it early; **Show the tour again** (in the Help menu and in Settings under **General**) starts it anew.

After the tour your Mochi writes first. It asks what you do and what you are working on, one question at a time.

- It offers to look around so that you do not have to explain everything: your folder, Documents and Desktop, a website you name, or a connected service such as your calendar. It asks before each source and looks only at what you agreed to.
- It then shows a short summary of what it understood. You confirm or correct it.
- Only what you confirmed goes into [Mochi Memory](memory.md).
- Last, it suggests one thing it could do for you right now, and a skill from the [marketplace](marketplace.md) if one fits your work. In 0.4.1 the marketplace has one skill, the Website Studio.

A connected service is read by a [helper](helpers.md), not by your Mochi itself. See [Meet your Mochi](meet-the-coordinator.md#connected-services).

Next: [Meet your Mochi](meet-the-coordinator.md) or [your first task](first-agent.md).
