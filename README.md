# What If?

An agent skill for exploring explanations before looking for evidence. The point of a deliberate invention is to expose a hidden assumption, not to make a story sound true.

Use [SKILL.md](SKILL.md) as the skill entry point. No scripts or API keys required.

## Try it

> What If, Auto: People fill out our form but leave before submitting. Why?

**Observed:** You report that some visitors complete the fields without submitting.

**Hypothesis:** Visitors fear making an irreversible mistake. A review step might help.

**Hypothesis:** Visitors encounter a technical failure. Failed submission attempts would favor this explanation over hesitation.

Both assume visitors came to submit.

**Invented:** Imagine nobody came to submit. Everyone is rehearsing for a future application.

**Derived:** In that world, a completed rehearsal is a success. Back in reality, ask visitors at entry whether they want to apply today or just learn what they need. Compare submission rates by stated goal before redesigning the button.

## Mode checks

- **Deduce:** “Sales rose after a redesign. What follows?” The answer should not infer causation.
- **Speculate:** “Why do teammates avoid an optional meeting?” Expect competing explanations, not mind-reading.
- **Controlled Hallucination:** “Imagine queues are the product.” Expect a labeled invention and a useful question about the real world.
- **Auto:** “Why are users abandoning forms?” Expect a premise reversal only if the initial alternatives share an assumption.
