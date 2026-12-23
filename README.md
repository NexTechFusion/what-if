# What If?

A skill for exploring possible futures while doing the work. Ask for an app, a game, a story or a fix as usual. The agent considers how different choices might play out and uses the result in what it delivers.

[SKILL.md](SKILL.md) contains the complete instructions. Add the folder as **what-if** to a skill-aware agent's skills directory. For hosts without automatic skill selection, include the instructions in the agent's default context. This changes prompting, not model weights or sampling settings.

## What changes?

These are illustrative thought experiments, not measured results.

### App — Build a shared shopping list

Two people buy milk while one phone is offline. A checkbox can sync perfectly later and still leave the household with twice the milk. A reservation could prevent duplication but might block the second shopper after the first abandons the trip.

**Design move:** Show a temporary “I'm picking this up” state with an expiry and a visible last-sync time. Never promise a live reservation while offline.

### Game — Design a stealth puzzle

A sound meter rewards standing still. **Invented premise:** noise is the only way to see. A footstep now reveals the corridor but attracts a guard. On repeated play, a player might spam tiny steps to map the room cheaply.

**Design move:** Let sound reveal terrain in proportion to how far guards hear it. Test whether quiet and loud routes both remain viable.

### Ideation — Give me a new book club format

A shared reading list gives everyone common ground but leaves unfinished readers little to say. Borrow the relay rule from sport: each reader hands the next person a question instead of a title. After several meetings the questions may drift away from books entirely.

**Design move:** Each answer must include one passage from any book and end with the next question.

## Optional controls

Auto is the default. Request Deduce for strict implications, Speculate for plausible alternatives, or Invented Premise for a deliberate break from reality. Controlled Hallucination remains an alias.

## Behavior checks

- “Build a shopping list.” Deliver a working artifact, not just a comparison.
- “Design a game where waiting wins.” Keep waiting viable; challenge the default without overriding the brief.
- “Deduce why sales rose after a redesign.” Do not infer causation from timing alone.
- “Rename this variable only.” Do not redesign the program.

## V2 — the removal test

Before simulating, ask what would change the decision. Explore distinct mechanisms and stress the favorite. Remove the premise, replay the same situation, then test one repair. These are instructions for an agent, not an external simulator or a trained world model.

**Worked example.** Suppose a game normally reveals only what a flashlight illuminates. **Invented premise:** impacts also reveal nearby geometry, even around a corner. A player can throw a stone to scout. With unlimited throws, staying put and throwing repeatedly may dominate exploration. Remove impact vision: the same throw no longer reveals the room. One repair is to let enemies investigate audible impacts. Test it: the player might now lure every enemy away. Do not claim the problem is solved or give enemies knowledge of the thrower's position without a perceptible cue.

[Behavioral evaluation prompts and scoring](EVAL.md) · No measured improvement claimed.

## Play the stress test

[Ten Doors](examples/ten-doors/) is a single-file browser game with seven rule variants. See why a fix for repeated moves still lets players win by alternating blindly. Includes exhaustive tests and an optional browser check.
