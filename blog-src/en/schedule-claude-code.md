---
title: "How to Run Claude Code and Codex on a Schedule: Every Way Compared"
description: "Schedule Claude Code and Codex: cloud scheduled tasks, desktop tasks, /loop, cron, GitHub Actions and Mochi Squad routines compared, as of December 2026."
slug: schedule-claude-code
lang: en
translation: claude-code-zeitplan
date: 2026-12-03
updated: 2026-12-03
keywords: schedule claude code, run claude code automatically, claude code cron, claude code scheduled tasks, claude code routines, codex automations, codex scheduled tasks
mascot: FFAF38,beanie,focused,none
---

# How to run Claude Code and Codex on a schedule: every way compared

**In short:** Yes, both can start by themselves at fixed times. Claude Code has three schedulers of its own: cloud scheduled tasks, formerly called routines, which run on Anthropic's servers, scheduled tasks in the Claude desktop app, which run on your computer, and `/loop` inside an open session. Outside the product, cron with `claude -p` and GitHub Actions do the same job. OpenAI offers scheduled tasks in the ChatGPT desktop app and `codex exec` for scripts. Mochi Squad, a free Mac app, hands its routines to the macOS scheduler. What decides between them is where the work runs while nobody is at the computer: in the cloud the machine can be off, but the agent sees a repository and not your files, and everything local needs a computer that is on and awake.

*Disclosure: we build Mochi Squad. Every statement about Anthropic's and OpenAI's products was checked against their official pages on 3 December 2026; the links are listed under "Sources" at the end.*

## Where does the work run while you are away?

The schedule itself is the easy part, because every tool on this page can remember "weekdays at nine". The harder question is what happens at nine when you are asleep or on holiday, and there are three possible answers.

**In the provider's cloud.** The agent starts on a fresh machine at Anthropic. Your laptop can be closed or switched off, but the agent sees only what exists there, usually a repository cloned from GitHub and the services you connected.

**On a CI runner.** GitHub Actions is a cloud as well, one that belongs to your repository. The schedule lives in a workflow file, and the agent works on a checkout of the code.

**On your own computer.** The agent works in your real folders, with your files and programs. In exchange the computer has to be on and awake at the scheduled time, and each tool treats a sleeping laptop differently.

## The options at a glance

| | Work runs | Computer must be on | Sees your local files | Shortest interval | What you need |
|---|---|---|---|---|---|
| **Claude cloud scheduled tasks** | Anthropic's cloud | no | no, a fresh clone | 1 hour | Pro, Max, Ultra, Team or Enterprise; GitHub |
| **Claude desktop scheduled tasks** | your computer | yes, app open | yes | 1 hour in the form; shorter if you ask Claude | Claude desktop app |
| **`/loop` in a session** | your computer | yes, session running | yes | 1 minute | a Claude Code session |
| **cron with `claude -p`** | your computer or server | yes | yes | set by cron | a terminal; a login or token |
| **Claude Code GitHub Actions** | GitHub's runners | no | no, the repository | set in the workflow | a GitHub repository; API key or subscription token |
| **Codex scheduled tasks** | your computer, in the desktop app | yes, app open | yes | minutes inside a chat; otherwise not stated | ChatGPT desktop app |
| **cron with `codex exec`** | your computer or server | yes | yes | set by cron | Codex CLI; by default a Git repository |
| **Mochi Squad routines** | your Mac | yes, awake; the app may be closed | yes | 1 hour; 15 minutes for a watcher | Mac with macOS 14 or newer; a Claude or ChatGPT plan |

As of 3 December 2026. These products change quickly.

### Claude cloud scheduled tasks, formerly routines

Anthropic describes a cloud scheduled task as a saved Claude Code configuration: a prompt, one or more repositories and a set of connectors. It runs on infrastructure managed by Anthropic, which is why it keeps working with your laptop closed. Besides a schedule, a task can start on an HTTP request to its own endpoint or on a GitHub event.

You create one at claude.ai/code/routines, in the desktop app, or with `/schedule` in the terminal. Each run clones the repositories anew, and Claude pushes its changes to a branch that starts with `claude/` unless your prompt says otherwise. Because nobody is there to approve steps, a run starts in auto mode, where a classifier model allows or blocks actions.

Anthropic is open about the limits. The feature is a research preview, schedules that run more often than once an hour are rejected, and a run set exactly on the hour can start several minutes late. Runs draw on your subscription the same way interactive sessions do. On Team and Enterprise plans an owner can switch the feature off for everyone.

**Best for:** code that lives on GitHub, and anything that has to run while your computer is off.

### Scheduled tasks in the Claude desktop app

The **Scheduled** page in the Code tab of the desktop app also holds local tasks. A local task runs on your machine with direct access to your files and tools, and it only fires while the app is open and the computer is awake. The form offers hourly, daily, weekdays, weekly and a custom cron expression, and it rejects anything more frequent than once an hour.

A run the computer sleeps through is skipped. When the app starts or the computer wakes, the app looks back seven days and starts exactly one catch-up run for the most recently missed time, so a task planned for nine in the morning can run at eleven at night. A setting called **Keep computer awake** prevents idle sleep, but closing the lid still puts a laptop to sleep.

Each task has its own permission mode, and a run that meets a question it may not answer waits until you open its session.

**Best for:** recurring work on local files, for people who have the Claude desktop app open anyway.

### `/loop`: polling inside an open session

`/loop 5m check the deploy` repeats a prompt every five minutes in the session you are in. Leave the interval out and Claude picks its own, between one minute and one hour.

Tasks fire only while Claude Code is running and idle, and closing the terminal stops them unless you moved the session to the background first. In current versions a recurring task expires 30 days after you created it. Anthropic's own advice is to use `/loop` for quick polling and the other two schedulers for anything durable.

**Best for:** watching a deployment or a pull request for an afternoon.

### cron and `claude -p`

Search for "Claude Code cron" and this is the classic answer. `claude -p "your prompt"` runs once without the interactive interface, prints the answer and exits with code 0 on success. Put that line into cron and you have a schedule that depends on no app at all.

```bash
# crontab entry: every weekday at 07:30
30 7 * * 1-5 cd /path/to/folder && /path/to/claude -p "Summarise the open points in notes/inbox.md" --allowedTools "Read" >> /path/to/summary.txt
```

In current versions a `-p` run starts in Manual mode unless something sets another mode, and a step that needs approval is denied, so you grant in advance what the job needs with `--allowedTools` or `--permission-mode`. The docs also point out that a `-p` session loads a project's hooks and MCP servers even in a folder you never trusted, unless you pass `--bare`. For signing in from a script, Anthropic provides `claude setup-token`, which creates a token valid for a year; an ordinary subscription login can have an end date that using Claude Code does not extend. Nothing reports the result to you either: the answer goes to standard output, and the rest is your script's job.

**Best for:** people who already keep a crontab and want one more line in it.

### Claude Code GitHub Actions

The action `anthropics/claude-code-action@v1` runs Claude Code inside a workflow of your repository. Give the workflow a `prompt` and a `schedule` trigger with a cron expression, and Claude runs on GitHub's hosted runners at that time, with the result in the workflow's run log by default. Anthropic's docs mention two GitHub rules: scheduled workflows run only from the default branch, and in public repositories GitHub disables the schedule after 60 days without activity.

You authenticate with an API key or with a subscription token from `claude setup-token`. Each run uses GitHub Actions minutes, plus API tokens or a share of your subscription.

**Best for:** teams whose work lives on GitHub and who want the schedule in the repository, reviewed like any other change.

### Codex: scheduled tasks and `codex exec`

OpenAI's page on the subject is titled "Scheduled tasks". You create and manage them in ChatGPT on the web and in the ChatGPT desktop app; the Codex CLI and the IDE extension have no such view. In the desktop app a task can work in a local project, either directly in the folder or, in a Git repository, in a separate worktree. OpenAI's instruction for that case is short: keep the computer on and the app running when a scheduled task needs local files. Tasks on the web can use uploads and connected tools but cannot work in a folder on your computer.

A task either stands alone and starts a new chat on every run, or it is scheduled inside a chat and returns there with its context. Results collect in the **Scheduled** view, which OpenAI calls your inbox. Tasks run unattended with your default sandbox settings and, where the organisation's policy allows it, without approval questions, and the page warns that full access makes background tasks riskier.

For scripts there is `codex exec`, which OpenAI lists for pipelines and scheduled jobs. It runs in a read-only sandbox unless you pass `--sandbox workspace-write`, reuses the saved sign-in of the CLI and insists on a Git repository unless you tell it otherwise. For GitHub there is `openai/codex-action@v1`, which takes an OpenAI API key as a secret. The ordinary ChatGPT chat has scheduled tasks of its own, for reminders and daily updates.

**Best for:** people who work in the ChatGPT desktop app and want the schedule next to their chats.

### Mochi Squad: routines on the macOS scheduler

Mochi Squad is a free, open-source Mac app (Apache-2.0, macOS 14 or newer). You talk to one assistant, your Mochi, which runs Claude Code or Codex on your own Claude or ChatGPT plan, without API keys. A [routine](/docs/routines/) is a task that your Mochi, or a [permanent agent](/docs/agents/) you set up, does on its own. You write the task in plain words and choose what starts it:

- **At a time**, with hour, minute and days, or **Every few hours**, from every hour to every twelve.
- **When a folder changes**, such as an inbox folder for new files.
- **When I send a keyword** such as `#report` from [Telegram or WhatsApp](/docs/messengers/).
- **With a start link** that you open from Shortcuts, Raycast or a script, described under [Start links](/docs/start-links/).

The time and folder triggers are handed to the scheduler of macOS, so they run even when Mochi Squad is closed; a keyword needs the app open, and a start link opens it. The result comes as a Mac notification, appears in the agent's chat and, with Telegram or WhatsApp connected, goes to your phone; results of runs that finished while the app was closed are delivered at the next launch. Tick **Only tell me when there is something new** and a run that found nothing stays silent. If you would rather describe a condition than a schedule, ask your Mochi for a [watcher](/docs/watchers/): "tell me when the price falls below 200 €" becomes a proposal card, and nothing runs until you press **Start**.

A sleeping Mac runs nothing, and Mochi Squad cannot change that. What it offers is **Wake this Mac for routines**: the Mac wakes a minute before each routine with a fixed time and goes back to sleep afterwards. Without that setting the routine runs as soon as the Mac is awake. A closed MacBook on battery sleeps regardless and is not woken. The details are in [Keeping the Mac awake](/docs/keep-awake/).

**To be honest about it:** a routine may do less than a chat. It always runs in the sandbox, never with full access and never operating the computer, and it reaches the web only if you tick **May search the web and read pages**; the levels are explained under [Access levels](/docs/access-levels/). It loads no hooks or tool servers that a project brings along and no [connected services](/docs/connectors/), so it cannot reach your calendar or mail through a connector. A run is stopped after three hours, and there is no cloud behind it: when the Mac is off, the routine waits.

## Which way fits whom?

- **Your computer will be off or asleep:** Claude cloud scheduled tasks, or GitHub Actions.
- **The work needs files on your computer and you want no terminal:** scheduled tasks in the Claude desktop app or in the ChatGPT desktop app, or routines in Mochi Squad.
- **You want to keep an eye on something for the next few hours:** `/loop`.
- **The schedule should be reviewed like code:** GitHub Actions.
- **You already run cron jobs:** `claude -p` or `codex exec`.
- **You want the result as a message on your phone, a start by keyword, or one place for agents on Claude and on ChatGPT:** Mochi Squad.

**When Mochi Squad is not the right pick:** if the task has to run while your Mac is switched off, the vendor's cloud is the better choice. The same goes if you use Windows or Linux, because Mochi Squad is a Mac app, if the job should react to GitHub events, or if it needs a connector such as your calendar. And if you only use Claude Code and the Claude desktop app is open all day anyway, its built-in scheduled tasks cover a daily job without a second app.

## What a schedule does to your plan

A scheduled run uses your plan like any other session, and a job that fires every fifteen minutes around the clock adds up. Anthropic notes that the advertised limits of Pro, Max and Ultra assume ordinary, individual usage, so keep schedules proportionate. What each plan includes is listed under [What it costs](/docs/pricing/).

## Step by step: a daily routine in Mochi Squad

1. **Install Mochi Squad**, as described under [Download and install](/docs/install/). The current version is always the signed [download for Mac](https://github.com/fabianheimann5128/mochi-squad/releases/latest/download/MochiSquad.dmg).
2. **Open the right column** in your Mochi's chat and choose the **Activity** tab.
3. **Click New routine** and write under **Task** what should happen each time.
4. **Choose At a time** under **When** and set the hour, the minute and the days.
5. **Click Create routine.** It is active straight away, and **Test run** starts it once now.
6. **Decide about sleep.** In Settings under **This Mac**, turn on **Wake this Mac for routines** if the Mac may be asleep at that time.

## FAQ

### Can Claude Code run on a schedule while my computer is off?

Yes, in two ways: as a cloud scheduled task on Anthropic's servers, or in GitHub Actions with a `schedule` trigger. Both work on a repository and not on the files on your computer.

### Is there a cron command in Claude Code?

Inside a session, `/loop` and the tools `CronCreate`, `CronList` and `CronDelete` schedule prompts for as long as the session lives. `/schedule` creates a cloud task. For real cron you put `claude -p` into a crontab line.

### What happened to Claude Code routines?

They were renamed to scheduled tasks. The old name is still in the address claude.ai/code/routines and in the `/routines` alias for `/schedule`.

### What are Codex automations?

The feature that OpenAI's docs now call scheduled tasks: recurring tasks in the ChatGPT desktop app and on the web. The docs page still carries "automations" in its address, and the help centre still uses the word.

### What happens when my computer is asleep at the scheduled time?

A local task in the Claude desktop app is skipped and caught up once after waking. A Mochi Squad routine runs as soon as the Mac is awake, or the Mac is woken a minute before if you allowed that.

### Do I need an API key?

Not for the built-in schedulers, which run on your subscription. `claude -p` with `--bare` ignores the subscription login and needs an API key, the Claude GitHub Action takes either an API key or a subscription token, and OpenAI's GitHub Action is set up with an API key. Mochi Squad uses no API keys.

### Can I do this without the terminal?

Yes, with the desktop apps from Anthropic and OpenAI and with Mochi Squad. More on that in [Claude Code without the terminal](/blog/claude-code-without-terminal/). If you want to reach a running agent from outside instead, see [Claude Code from your phone](/blog/claude-code-from-phone/).

## Sources

All retrieved on 3 December 2026.

- Anthropic, Run prompts on a schedule (`/loop` and the comparison of scheduling options): https://code.claude.com/docs/en/scheduled-tasks
- Anthropic, Automate work with scheduled tasks (cloud, formerly routines): https://code.claude.com/docs/en/routines
- Anthropic, Schedule recurring tasks in Claude Code Desktop: https://code.claude.com/docs/en/desktop-scheduled-tasks
- Anthropic, Run Claude Code programmatically (`claude -p`): https://code.claude.com/docs/en/headless
- Anthropic, Authentication: https://code.claude.com/docs/en/authentication
- Anthropic, Claude Code GitHub Actions: https://code.claude.com/docs/en/github-actions
- Anthropic, Legal and compliance: https://code.claude.com/docs/en/legal-and-compliance
- OpenAI, Scheduled tasks: https://learn.chatgpt.com/docs/automations
- OpenAI, Non-interactive mode: https://learn.chatgpt.com/docs/non-interactive-mode
- OpenAI, Codex GitHub Action: https://learn.chatgpt.com/docs/github-action
- OpenAI Help, Scheduled tasks in ChatGPT: https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt
- Mochi Squad docs, Routines: https://mochi-squad.com/docs/routines/
