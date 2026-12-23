# Ten Doors · Zehn Türen

Download [Zehn-Tueren.html](./Zehn-Tueren.html) using the GitHub download button and open it in a browser. The German demo is self-contained and works offline. Use the two buttons or arrow keys. The menu switches rules without changing the level.

**Try this:** select “B · Erste Reparatur” and alternate left and right ten times. Now repeat on “B · Der lernende Wächter”. The first fix stopped repeated moves but made alternating a guaranteed win. The second requires tracking the previous move and the current cue. The guard follows deterministic rules, not a trained model.

## Reproduce the stress test

Run `node test.cjs` here. No dependencies. This checks that the inline game rules match the tested source, then enumerates all 1,024 binary action sequences on all 252 arrangements of five cues of each type, per variant. A mistake ends a run.

| Variant | Always left | Always right | Alternating | Best fixed sequence | Solvable levels |
|---|---:|---:|---:|---:|---:|
| A · Echo | 0 | 0 | 1 | 1 | 252 |
| B0 · Guard without memory | 252 | 252 | 252 | 252 | 252 |
| B · First repair | 0 | 0 | 252 | 252 | 252 |
| B2 · Guard with memory | 0 | 0 | 0 | 1 | 252 |
| C · Battery 3/3 | 0 | 0 | 1 | 6 | 206 |
| C2 · Battery 3/5 | 0 | 0 | 1 | 6 | 242 |
| C3 · Battery 5/5 | 0 | 0 | 1 | 21 | 252 |

Each cell counts levels won. The best fixed sequence ignores cues; solvability allows a different winning sequence for each level. Battery notation is initial charge / capacity. Giving more initial energy restored solvability but also helped cue-blind players.

Optional browser check: install puppeteer-core locally and run `CHROME_BIN=/path/to/chrome node browser.cjs`. It clicks the controls using the underlying cue sequence, checks all 756 final-variant wins and verifies mobile width. It does not evaluate human perception, audio quality or fun.

This is a worked design example, not evidence that the skill outperforms a control model.
