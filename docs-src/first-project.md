---
title: Folders
summary: Your Mochi works in a folder, which the app calls a squad. Add more, switch between them, or remove one.
app: 0.5.0
---

## What a squad is {#what-a-project-is}

A squad is a folder on your Mac that your Mochi works in. Each folder has its own chat with your Mochi, its own helpers and, if you set some up, its own permanent agents. Your Mochi has the same name in all of them.

Your Mochi and its helpers may read everything inside the folder. With the usual rights they also create and change files there. See [Access levels](access-levels.md).

Most people need one folder. More make sense when you want to keep things apart, for example work and private, or one folder per customer.

## Switch, add or remove a folder {#switch-add-or-remove-a-project}

Open **Tools › Helpers and chats** in the icon bar and click the folder's name at the top of the drawer. The menu shows:

- your folders, with a tick next to the open one,
- **Add squad …** to choose another folder,
- **Show in Finder** to open the current folder,
- **Remove squad from Mochi Squad …**, when you have more than one.

A new folder gets its own chat with your Mochi as soon as you open it.

Removing a folder from Mochi Squad removes its helpers, agents and their routines from the app. The folder itself and the chat histories stay on your Mac.

## Which folders are allowed

Mochi Squad refuses folders where your Mochi could reach your credentials or system files:

- your home folder itself, or any folder above it,
- `~/Library` and `~/Applications`,
- hidden folders in your home folder, such as `~/.ssh`, `~/.claude` or `~/.codex`.

Choose a folder inside your home folder instead, such as `~/Mochi Squad` or `~/Documents/My Project`.

> [!WARNING]
> Your Mochi, every helper and every agent can read the whole folder. Do not keep secrets there, such as a `.env` file with production keys.
