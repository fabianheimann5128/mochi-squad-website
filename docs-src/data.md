---
title: Where your data is
summary: Mochi Squad keeps everything on your Mac, and no server of ours sees your work. Here is what is stored where, what leaves your Mac, and how to reset.
app: 0.7.0
---

## What leaves your Mac

- **Your tasks and the files your Mochi and its helpers read** go to Anthropic or OpenAI, through Claude Code or Codex, exactly as when you use those programs directly.
- **Dictation** on macOS 26 and newer is recognised on the Mac itself (Apple's SpeechAnalyzer); the audio stays on the Mac. On macOS 14 and 15, and for languages SpeechAnalyzer does not offer, the older recogniser also runs on the Mac. The audio goes to Apple's servers only if you switch on **Allow Apple's servers** in [Settings](settings.md). The recogniser gets the names of your squad's agents and squads and a few fixed terms, nothing else. See [Dictation](dictation-and-attachments.md#recognition).
- **Messengers**, if you connect them: what you write and what your Mochi answers there travels through Telegram or WhatsApp. Voice messages you send there are turned into text on your Mac.
- **Show me once**, if you use it: the pictures and steps you keep go to the agent's AI (Anthropic or OpenAI) after you have seen each one. See [Show me once](show-me.md).
- **The iPhone app**, if you pair it: the iPhone talks to your Mac directly in the same Wi-Fi, end-to-end encrypted, with no Mochi Squad server in between. No published version uses iCloud, so the iPhone app works only in the same network; on the go, use Telegram or WhatsApp. The iPhone keeps the recent conversation, the squad overview and your answers' receipts on the device. See [iPhone app](iphone-app.md).
- **Another plan**, if an agent switches plans when one is used up: its latest conversation goes word for word to the company of the plan that takes over, which can be the other provider. A switch to the other provider is always asked first. See [When a plan is used up](chatgpt-plans.md#go-on-when-a-plan-is-used-up).
- **Updates and logos.** The app reads the update feed from the GitHub releases of the project. A logo that is not built in is loaded once from `cdn.jsdelivr.net`.

## Apps from the Mochi Store {#store-apps}

[Store apps](marketplace.md) send data only to your Claude or ChatGPT plan, to your bank (read only) and to employers you apply to.

- **Job applications**, if you use the app: applications your Mochi sends go through your connected mail service to the employers, with what you gave it for them (CV, letter). Finding postings uses the web. With instant replies, your Mac keeps a read-only connection to your Gmail inbox (`imap.gmail.com`) with the app password you made.
- **Finance**, if you use the app: receipts are read by your Claude or ChatGPT plan, unless you choose **Read on this Mac only**; when you ask about your money, the bookings needed for the answer go to your plan as well. A bank connection goes through Enable Banking (`api.enablebanking.com`) to your bank, read only.
- **The bank sign-in comes back through our site.** After you sign in at your bank, the bank sends your browser to `mochi-squad.com/bank/` with a one-time code in the address. That page hands the code to the app on your Mac through a `mochisquad://` link and stores nothing itself; you can also paste the address into the app yourself. The code is of no use without your private key, which stays in your keychain. Like every page view, the request is in the hosting provider's server log; see the [privacy policy](/datenschutz.html).
- **Shopping**, if you use the app: your plan searches price comparison sites and shops on the web for you; price alerts open the merchants' pages every few hours while they are on.

Apart from that one page, no server of ours is involved, and none sees your work.

## Where it is stored

| What | Where |
|---|---|
| Settings, agents, routines, squad chat | `~/Library/Application Support/Mochi Squad/` |
| Chat histories of the agents | with Claude Code (`~/.claude`) or Codex (`~/.codex`) |
| Histories of **extra** Claude and ChatGPT plans, and the sign-in of extra ChatGPT plans | `~/Library/Application Support/Mochi Squad/accounts/` (Claude Code keeps the sign-in of an extra Claude plan in your keychain itself) |
| Sign-in of your main subscriptions | in the respective program; Mochi Squad stores no credentials of them |
| Mochi Memory | `~/Mochi Memory/` or the folder you chose, as Markdown notes |
| Earlier versions of the memory notes | `~/Library/Application Support/Mochi Squad/memory-history/` |
| Whiteboards | in the squad's folder, under `Whiteboards` |
| Skills you added | `~/Library/Application Support/Mochi Squad/skills/`, with a copy for the agents in `~/Library/Caches/dev.mochisquad.app/skills/` |
| Telegram bot token, Gmail app password (instant replies), keys of the iPhone pairing | in your macOS keychain, as entries of `dev.mochisquad.app.messengers` |
| Your Enable Banking key (Finance) | in your macOS keychain, as `dev.mochisquad.finance.enablebanking.dev.mochisquad.app` |
| Store apps: applications, bookings, receipts, subscriptions, watchlist and searches | `~/Library/Application Support/Mochi Squad/apps/`; what your Mochi hands over waits briefly in the squad's folder under `.mochi/apps/` |
| WhatsApp session | `~/Library/Application Support/Mochi Squad/messengers/` |
| Files you attach to a message | in the squad's folder, under `.mochi-squad/attachments` |
| Schedules of the routines | `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist` |

In [Settings](settings.md) under **Data**, **Show in Finder** next to **Your data** opens the first folder. Every file is listed in [Files the app writes](files.md).

## Resetting

1. Unlink WhatsApp in Settings first, so the device disappears from your account. Remove Telegram and the iPhone there too, disconnect instant replies in Job applications and remove the bank key in Finance, so their entries leave the keychain.
2. Quit Mochi Squad.
3. Delete the folder `~/Library/Application Support/Mochi Squad`.
4. If you created routines, delete the files `~/Library/LaunchAgents/dev.mochisquad.app.routine.*.plist`.
5. Keychain entries that are left: open Keychain Access and search for `mochisquad`.

This removes settings, agents, routines, the squad chat and the data of the store apps. It also removes the **chat histories of extra Claude and ChatGPT plans**, the sign-ins of extra ChatGPT plans and the WhatsApp session, because they live in that folder.

What stays: the histories of your main Claude and ChatGPT sign-ins, the files you attached in your squads' folders, the whiteboards in your squad folders, and your Mochi Memory notes (their earlier versions are deleted with the folder).
