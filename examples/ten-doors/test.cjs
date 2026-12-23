const assert = require('node:assert/strict');
const fs = require('node:fs');
const {step, start, decks} = require('./rules.cjs');
const source = fs.readFileSync(__dirname + '/rules.cjs','utf8').split('module.exports')[0].trim();
const page = fs.readFileSync(__dirname + '/Zehn-Tueren.html','utf8');
assert.equal(page.split('<script>')[1].split('const $=')[0].trim(), source, 'Demo and rules differ');
assert.equal(new Set(decks).size,252);

// Five scores: always left, always right, alternating, best fixed sequence, solvable.
const expected = {
  A: [0,0,1,1,252], B0: [252,252,252,252,252], B: [0,0,252,252,252],
  B2: [0,0,0,1,252], C: [0,0,1,6,206], C2: [0,0,1,6,242], C3: [0,0,1,21,252]
};
for (const [mode, target] of Object.entries(expected)) {
  const wins = new Uint16Array(1024);
  let solvable = 0;
  for (const deck of decks) {
    let possible = false;
    for (let mask = 0; mask < 1024; mask++) {
      let state = start(mode);
      for (let n = 0; n < 10 && state.ok; n++)
        state = step(mode, Number(deck[n]), (mask >> n) & 1, state);
      if (state.ok) { wins[mask]++; possible = true; }
    }
    solvable += Number(possible);
  }
  assert.equal(wins[341], wins[682]);
  const actual = [wins[0], wins[1023], wins[341], Math.max(...wins), solvable];
  assert.deepEqual(actual, target, mode);
  console.log(mode, ...actual);
}
