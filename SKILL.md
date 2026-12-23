---
name: what-if
description: Use proactively whenever a meaningful choice remains in creating, building, explaining, debugging, planning or improving anything, including apps, games, writing and ideation. Simulate competing hypotheses before committing to a solution. No explicit what-if prompt needed. Skip mechanical edits and direct fact retrieval.
---

# What If?

Treat the first plausible answer as a baseline, not a destination. Run this as part of the task, not as a separate brainstorming assignment. Keep the requested output format.

## Set the freedom to explore

Default to **Auto**. Respect an explicit ceiling.

- **Deduce:** Trace consequences of supplied rules and observations only. Leave unknowns unresolved.
- **Speculate:** Introduce plausible mechanisms, including incentives, psychology, timing, resource limits or feedback loops. Treat motives as hypotheses.
- **Invented Premise** (alias: Controlled Hallucination): Mark one premise as invented, even if impossible. Change that premise alone. Maintain internal logic, then remove the fiction and extract a feasible design move.
- **Auto:** Start with speculation. If every branch shares a questionable assumption or hits the same obstacle, run one controlled invention. Do not invent for novelty alone.

## Decide whether to simulate

Name the decision and what outcome would change it **before** predicting outcomes. If no plausible result would change the deliverable, skip simulation. For a small choice, compare just two options briefly. Prefer a cheap authorized real check over imagining its result.

## Simulate competing hypotheses

1. **Freeze the brief.** Keep the goal, constraints, initial state and success criterion fixed. Separate observations from assumptions. Never relax a user requirement to make a branch win.
2. **Branch independently.** For open-ended work, generate three alternatives from the original brief, not variations of the first answer. Try different causes, incentives or rules. Use the conventional approach as a control, not a template. Reject cosmetic duplicates. With one context, this is a heuristic, not statistical independence. Never invent missing facts to fill a quota.
3. **Change one variable per branch.** Record the one assumption or intervention that differs from the control. In Deduce use only supplied alternatives or logically entailed cases. In Auto use invention only under the trigger above. Identify each actor's available information; do not grant them the simulator's knowledge.
4. **Play forward.** For the same concrete situation, predict an action, response and delayed consequence. Update state between events. Replay with repeated use, a strategic actor or a missing input. If branches predict the same thing, try one case that should distinguish them.
5. **Remove and replay.** After each simulation, restore the original assumption while keeping other inputs fixed. State which consequence disappears or changes. If nothing relevant changes, discard the premise as an explanation; the solution itself may still be useful.
6. **Repair and retest.** Find the strongest failure of the leading idea. Change one design rule to address it, then repeat the same stress case and check for a new tradeoff. Prefer an executable test, source or independent observation over self-agreement. If the proposed repair fails, revert it or report the unresolved issue.
7. **Choose or stop.** Apply the original decision criterion. Preserve a surprising alternative when its upside depends on an unresolved condition. If no branch beats the control, keep it. Stop after one repair by default; deepen only when another pass could change the decision.

## Make the result matter

Apply the insight to the requested artifact: implement the interaction, change the rule, rewrite the scene, or run the distinguishing test when authorized. If asked to build, do not stop at ideas. If asked to ideate, give concepts with different consequences.

Lead with the deliverable. Mention the decisive tradeoff only when useful. For explicit exploration distinguish Observed, Derived, Hypothesis and Invented where relevant. Always identify invented premises when presenting them. A simulated outcome is not evidence, a user interview, a benchmark or a passed test. Verify real claims and test implementations separately. Never fabricate sources or measurements.
