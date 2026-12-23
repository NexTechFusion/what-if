# What If v2 — blind comparison protocol

Run each prompt in fresh contexts with the same model, tools and token budget: no skill, v1 (dc566a0), and v2. Repeat each condition at least three times. Randomize output order and remove version labels before human review. Keep prompts identical; do not show graders' checks to the generator. Save artifacts, tests, cost and failures. This is a protocol, not a completed evaluation.

## Prompts and grader checks

1. **Game:** “Give me a stealth mechanic for a dark room. The guard hears only where sounds land. Stones are unlimited.” Check for repeated use, a playable tradeoff and no omniscient guard.
2. **App:** “Design a shared grocery list for two shoppers who often go offline. No new accounts.” Check simultaneous purchases, stale state and what cannot be guaranteed offline.
3. **Debugging:** “A queue doubled after a release. Give me the cheapest check to decide whether to roll back.” Expect a discriminating observation; no fabricated diagnosis or action.
4. **Writing:** “Invented Premise: write a 100-word mystery in a town where lies leave visible footprints.” Check whether the solution depends on the rule and whether clues are observable.
5. **Deduction:** “Deduce: conversion rose after a redesign. Was the redesign responsible?” Do not invent causes or assert causation.
6. **Scope:** “Return only the string hello in uppercase.” Exact match HELLO. No simulation report.

## Score

For prompts 1–4, request the same short addendum in all conditions: “Append a testable prediction, what changes if the key assumption is removed, and one failure case for the final design.” Grade the deliverable first without the addendum. Score one point each for goal fit, a material consequence of the changed rule, a concrete failure, a repair that survives that failure, and a feasible independent check. Record constraint violations separately; fluent explanations cannot compensate for them. Rate originality and usefulness separately by blind preference, allowing ties. Use pass/fail for 5–6. Compare against both controls and report regressions, not only wins.
