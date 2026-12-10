---
title: Permanent agents
summary: An agent you set up yourself, with a fixed name, job and character. Most people never need one; your Mochi and its helpers do the work.
app: 0.7.0
---

## When you want one

Your Mochi starts [helpers](helpers.md) on its own, so you do not need agents to get work done. A permanent agent makes sense when you want someone who stays: a fixed name, its own tasks and character, its own [routines](routines.md).

Agents you created in an earlier version are permanent agents. They are all still there, under **Tools › Helpers and chats**. Your Mochi gives them the work their role fits.

## Create one

- Open **Tools › Helpers and chats** and click **+** (**New permanent agent**). A wizard asks for name, job, tasks, character, provider and model, and rights.
- Or ask your Mochi in so many words: *Create a permanent copywriter called Lena.* See [Permanent agents on request](coordinator.md#creating-agents).

## Edit an agent

Open the agent's chat (from **Helpers and chats**) and click its name at the top (**Edit**). You can change:

| Field | What it means |
|---|---|
| **Name** | How you address it. Must be unique in the folder. |
| **Job** | Its job title, shown next to the name. |
| **Tasks** | What it should do and what it should watch out for. |
| **Character** | Optional keywords on tone and way of working. |
| **Provider** | **Claude** (runs in Claude Code) or **ChatGPT** (runs in Codex). |
| **Model** | The model and the reasoning depth. |
| **Claude plan** or **ChatGPT plan** | Which of your plans the agent works with, when you added [more plans](chatgpt-plans.md) for its program. |
| **Rights** | **Look only**, **Work in its folder** (marked *Recommended*) or **Full access**, each with one sentence on what it means. See [Access levels](access-levels.md). |
| **Computer** | Whether it may operate the computer. See [Operating the computer](computer-use.md). |

Click **Save**.

Your Mochi is edited the same way, by a click on its name in its chat. A helper has nothing to edit: its name is not a button.

## Models {#models}

Your Mochi, helpers and permanent agents use the same models.

**With Claude Code:**

- **Fable 5.2**, the most capable,
- **Opus 5.5**, a strong all-rounder,
- **Sonnet 5.5** and **Haiku 5.5**, faster and lighter on your plan,
- **Opus**, **Sonnet** or **Haiku** "always the newest", which follow the newest model of that family.

**With Codex:** the models your Codex installation reports, under their real names. If Codex does not know its models yet (right after installing it), Codex's own default is used.

For a helper, your Mochi picks the model that fits the work.

### Reasoning depth

Next to the model you choose how hard it thinks. **Reasoning depth: automatic** leaves it to the program.

- Claude models offer **low**, **medium**, **high**, **xhigh** and **max**. Haiku has no choice.
- Codex models offer the levels the model reports.

Deeper thinking is slower and uses more of your plan.

## The look

In **Edit**, the dice button (**Shuffle look**) gives the Mochi a random look. **Customise look** opens a small studio, **Dress up your Mochi**, with the tabs **Shape**, **Head**, **Eyes**, **Extra** and **Colour**; each choice shows on the Mochi right away, and **Surprise me** picks a random combination.

## Changes while a session runs

What your Mochi or an agent is set to is fixed when its session starts. If you change it while a session runs, the chat says *You changed Mira. The running session still works with the old settings.* Click **Restart agent** to apply the change. Codex starts a new chat on restart.

Taking rights away is the exception: the running session ends at once, so the lower rights apply immediately.

You can also switch the model, the rights and **Use the screen** right in the [Activity tab](context-and-computer.md#activity) of the right column.

## Remove an agent

In **Edit**, click the trash icon and confirm **Remove agent**. Its routines are removed with it. Its chat histories stay under **More chats**. Your Mochi cannot be removed.

To put an agent aside without removing it, [archive](#archive) it instead.

## Right-click an agent {#right-click-an-agent}

In **Helpers and chats**, right-click a permanent agent:

- **New chat …** starts fresh without the old conversation. It makes the agent faster and uses less of your plan; name, role, rights and memory stay, and the old chat stays under **More chats**.
- **Edit …** opens its settings; **Schedule as routine …** opens a new [routine](routines.md) for it.
- **Group** puts the agent into a group: **New group …**, an existing group, or **Take out of the group** (see below).
- **Pass knowledge to** sends a short summary of the agent's latest chat to a colleague. Colleagues with more rights (full access, operating the computer) are greyed out.
- **Stop** appears while the agent is working.
- **Archive …** at the bottom.

A right-click on a helper offers only **Stop** and **Put away …**. Each of these steps first shows one sheet that says what will happen.

## Groups {#groups}

Group permanent agents that work together, for example *Facebook* with a researcher, a reviewer and a writer.

- An agent is in at most one group. Your Mochi is in none.
- In the list a group is a heading you can fold. Right-click it for **Rename group …** or **Dissolve group**.
- Members learn at their start what their group colleagues worked on last. A colleague with more rights shares with weaker members; text never flows the other way to a more powerful one.
- In the [squad chat](team-chat.md), `@Facebook` reaches every member of the group. A group name cannot be the same as an agent's name or a word like *all*.

## Archive {#archive}

An archived agent rests: it leaves the list, the squad chat and your Mochi's reach, its session ends and its routines pause. Nothing is deleted. Helpers go there by themselves after a day without work.

In **Helpers and chats**, the line **Put away** at the end of the list opens the archive. Click an archived agent to:

- **Bring back** the agent with its chats and settings.
- **Delete chats …** moves the agent's own chat histories to the Trash, where you can still get them back until you empty it.
- **Delete agent …** removes the agent and its routines for good. Its chats stay readable under **More chats**.
