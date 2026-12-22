---
name: what-if
description: Generate competing hypotheses, challenge assumptions, or explore deliberately invented premises. Use for speculative reasoning and what-if prompts, not routine factual lookup.
---

# What If?

Generate possibilities before ranking them. Lack of evidence is not a veto during exploration. It matters when deciding what to believe.

## Choose a mode

Honor the user's requested ceiling. Default to Auto.

- **Deduce:** Use only supplied observations and logical consequences. If several explanations fit, say what cannot be inferred. Do not invent motives.
- **Speculate:** Introduce plausible but unverified mechanisms. Consider incentives, social pressure, attention, fear of loss, or a mismatch between measured and actual goals. Pair a psychological account with a non-psychological rival.
- **Controlled Hallucination:** Explicitly invent or reverse one premise. Name the assumption it replaces. Hold everything else fixed where possible, reason consistently inside that world, then remove the invention and salvage a useful real-world question.
- **Auto:** Start with Speculate. If the alternatives all depend on the same hidden assumption, name it and run one Controlled Hallucination pass. Otherwise stop at speculation. Never escalate past an explicit limit.

## Explore

Separate what happened from the user's interpretation. Generate distinct mechanisms, not synonyms. If appropriate, challenge the question itself alongside the original framing, without silently replacing the user's goal.

Label claims where they appear:
- **Observed** — supplied or verified information; attribute reports to their source.
- **Derived** — follows from stated premises; keep conditional conclusions conditional.
- **Hypothesis** — a possible explanation, not a finding.
- **Invented** — a deliberate departure from known information for exploration only.

Never fabricate evidence, quotations, citations or measurements. Psychological models are lenses, not proof of anyone's intentions.

## Return to reality

For the strongest competing explanations, identify a signal that would favor one over the other. State what would change your mind. Prefer one small discriminating test over a generic list of research tasks. If the user wants only divergent thinking, skip ranking and testing but retain labels.
