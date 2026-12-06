---
title: Keeping the Mac awake
summary: Your Mac stays awake while agents work. For a Mac that runs your Mochi and its helpers around the clock, keep it awake for as long as Mochi Squad is open.
app: 0.5.0
---

## While agents work

While an agent works, Mochi Squad keeps the Mac from going to sleep on its own. The screen may still turn off. When no agent works, the Mac sleeps as usual. A routine keeps the Mac awake for the length of its run, also when Mochi Squad is closed.

## All the time

In [Settings](settings.md) under **This Mac**, turn on **Keep this Mac awake while Mochi Squad is open**. Then the Mac does not go to sleep on its own for as long as Mochi Squad is open, also when no agent works, and routines and messages from your phone always find it awake. Once you quit Mochi Squad, the Mac sleeps as usual again.

## Wake for routines {#wake-for-routines}

In Settings under **This Mac**, turn on **Wake this Mac for routines**. A sleeping Mac then wakes a minute before each routine at a fixed time and goes back to sleep afterwards. The first time, macOS asks for your admin password, because only the system may wake the Mac. Without it your routines still run, as soon as the Mac is awake.

## What it cannot do

- **A closed MacBook on battery still sleeps**, and is not woken for routines either. Plug it in and use an external display, or use a Mac mini.
- **A Mac that is switched off runs nothing.** Routines and messages only work while the Mac is on and awake.
- Keeping the Mac awake works only while Mochi Squad is open. If sessions are open when you quit, choose **Keep running in the background**, and the app stays open, hidden.
