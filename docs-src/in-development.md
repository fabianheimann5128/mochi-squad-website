---
title: In development
summary: What is being built for the next version and not in any download yet. Try it only if you build the app from source.
app: next (in development)
---

> [!NOTE]
> Nothing on this page is in a download yet. The signed download is still **0.2.0**; the rest of these docs describes **0.2.1**. These features live on the development branch `iphone-app` and may still change before they are released.

## Which version is which

| Version | Where you get it | What it is |
|---|---|---|
| 0.2.0 | [Download](https://github.com/fabianheimann5128/mochi-squad/releases/latest) | The signed app that updates itself |
| 0.2.1 | Build from source on `main` ([how](install.md)) | Described by these docs; comes as the next download |
| Next version | Build from source on the branch `iphone-app` | Everything below, still in development |

To try the development version, build it from that branch:

```bash
git clone -b iphone-app https://github.com/fabianheimann5128/mochi-squad.git
cd mochi-squad
./setup.sh
```

A copy you built yourself does not update itself.

## Mochi on your iPhone

Pair the iPhone app with your Mac through a QR code. Write or talk to your coordinator, answer your agents' questions, save a task as a routine and see your squad in a widget and a Live Activity.

- **Hold to talk** like a voice message: let go to send, slide left to cancel, slide up to keep talking hands-free.
- **Delivered** means the Mac has saved the message on its disk. It confirms only after that and keeps the message until it is handled. Without that confirmation the phone sends the message again by itself for up to 30 minutes; after that it shows it as not delivered, and you can send it again.
- **Read** means the history of your coordinator's program holds exactly this message (for a keyword such as `#report`: the routine has started). Without that proof the message stays *Delivered*.
- **Not passed on · again** means the Mac has the message but could not hand it on, for example because no session took it, the routine did not start, or it was too old after a restart of the Mac. *Again* sends it as a new message. A message once handed to a program is never handed on a second time by itself, also not after a restart.
- **The right squad.** After pairing, the phone sends nothing until it knows the Mac's squad. A message always goes to the squad it was written for; if that squad is no longer open on the Mac, the phone asks you to send it again or discard it.
- **Decide only on what you can read.** The phone offers "Allow" or "Do it" only when the whole question or task reached it. Long texts open with "Show all".
- **Not on the lock screen:** a question about a folder shows the full path in the notification, and you decide it in the app. A question whose start is not visible on the Mac's screen is answered on the Mac only.

### Trying the iPhone app

The iPhone app is not in the App Store yet. To try it you build both parts from the branch `iphone-app`: the Mac app with `./setup.sh` (above), and the iPhone app in Xcode from `Mobile/MochiPhone.xcodeproj`, run on the iOS Simulator or on your own iPhone, signed with your own Apple developer account.

- **Same network.** A copy you build yourself has no iCloud connection, so the phone reaches the Mac only in the same local network.
- **Away from home.** Builds with iCloud also connect through your own private iCloud. Messages between phone and Mac are encrypted end to end either way, and no Mochi Squad server is involved.

## Right-click an agent

Right-click an agent in the list:

- **New chat …** starts fresh without the old conversation. It makes the agent faster and uses less of your plan; name, role, rights and memory stay, and the old chat stays under *More chats*.
- **Edit …** and **Schedule as routine …**
- **Group** puts the agent into a group (see below).
- **Pass knowledge to** sends a short summary of the agent's latest chat to a colleague. Colleagues with more rights (full access, operating the computer) are greyed out.
- **Stop** appears while the agent is working.
- **Archive …** at the bottom.

Each of these steps first shows one sheet that says what will happen.

## Groups inside a squad

Group agents that work together, for example *Facebook* with a researcher, a reviewer and a writer.

- An agent is in at most one group. The coordinator is in none; it serves the whole squad.
- In the list a group is a heading you can fold. Right-click it to rename or dissolve it.
- Members learn at their start what their group colleagues worked on last. A colleague with more rights shares with weaker members; text never flows the other way to a more powerful one.
- In the squad chat, `@Facebook` reaches every member of the group. Group names cannot be the same as an agent's name or a word like *all*.

## Archive

An archived agent rests: it leaves the list, the squad chat and the coordinator's reach, its session ends and its routines pause. Nothing is deleted.

Open the archive with the archive symbol at the top of the list. Click an archived agent to:

- **Bring back** the agent with its chats and settings.
- **Delete chats …** moves the agent's own chat histories to the Trash, where you can still get them back until you empty it.
- **Delete agent …** removes the agent and its routines for good. Its chats stay readable under *More chats*.

## Mochi Memory in Obsidian

In the Mochi Memory window, **Connect to Obsidian** (next to the folder at the bottom) finds the vaults Obsidian knows on your Mac (a vault is an Obsidian notes folder). With several, you choose one. The memory then moves into a folder **Mochi Memory** inside the vault, and **View in Obsidian** opens it there.

A switch, off by default, decides whether agents may read your other notes in that vault:

- **Off:** agents that are not on full access can neither read nor change the vault.
- **On:** they can read it, never change it.
- The memory folder itself stays locked either way; agents save through the app.
- A change applies from each agent's next start. An agent with full access is not limited by the switch.

## Full access without questions

An agent you gave **full access** works on its own, in Claude Code and Codex alike. It is not asked to trust its folder, and the app answers the clients' start-up and permission questions for it. Real choices the client asks you, for example between two options, still reach you. The agent is told to ask you before anything that costs money; that is an instruction to the model, not a lock on your bill (see [What it costs](pricing.md)).

Your coordinator can ask for full access when it creates an agent for you. The agent starts with **Edit in the folder** (in 0.2.1: **Edit in project**) until you click **Give full access** in the app.

## Go on when a plan is used up

When an agent's plan reaches its limit, it can continue with another plan of yours instead of stopping:

- **Which plan:** first another plan of the same program (the agent keeps its model), then the other program, Claude or ChatGPT. Only plans that are signed in and, by their last known usage, below 95 %.
- **The chat goes on** with the open task; the agent's own settings stay as they are.
- **Your content goes to the other plan.** To write the summary, the plan that takes over receives the newest part of the conversation word for word, up to about 60,000 characters, once, when the switch happens. If that plan belongs to the other provider, your content goes to OpenAI instead of Anthropic or the other way round, under the account of that plan, which may be a private one. The summary is at most 6,000 characters (a chat too short to summarise goes over as it is); the old chat stays readable on your Mac, but what the summary left out is no longer in the agent's context.
- **The card says so.** Before a switch that is asked, a card in the chat names the plan, its company and the model, and says that the chat goes there word for word.
- **Your choice.** In Settings, under the plans: **Ask me** (the default), **Switch on its own** or **Wait** (the agent pauses until its own plan starts over, and nothing goes to another plan). **Switch on its own** switches without a click only to another plan of the same program, and only when that program's usage numbers confirm the limit. A switch to the other program, and so to another company, is always asked first. The box "From now on … without asking" appears only for a switch within one program and applies to all squads. For confidential work, or when company and private plans are signed in side by side, choose **Wait** or **Ask me**.
- **Back on its own.** Once its own plan starts over, the agent switches back the same way, when it is not in the middle of an answer: the chat it wrote meanwhile goes to its own plan to be summarised. Until then the chat says which plan it is working with, with **Back now** beside it. An agent you stopped comes back without any run; its next start is on its own plan with a new chat.
- **Removed plans.** Removing a plan ends every switch to it; the agent never falls back to your main sign-in silently.

Routines always stay on the agent's own plan, so nothing unattended goes to another plan. Passing knowledge to a colleague is summarised with the plan that wrote the chat. The question appears on the Mac only.

## Also new

- **Codex models right after sign-in.** A freshly signed-in Codex offers its models at once.
- **Several Claude plans**, chosen per agent, like ChatGPT plans.
- **Mochi looks after your squads.** Switch it on in Settings: it notices a failed routine, a stuck agent or a waiting question and suggests what to do. Nothing happens until you say yes.
- **Agents from the chat.** Ask your coordinator for a new agent; it creates it, and the newcomer introduces itself in the squad chat.
- **Squads.** A group of agents with its folder is now called a squad everywhere, and its shared chat the squad chat. The access level **Edit in project** is now called **Edit in the folder**.
- **Your language.** Until you pick one, the app follows your Mac.
- **Wake for routines.** Optionally the Mac wakes a minute before a routine.
