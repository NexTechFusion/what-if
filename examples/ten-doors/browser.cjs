const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_BIN || '/usr/bin/chromium',
    args: process.argv.slice(2)
  });
  try {
    const page = await browser.newPage();
    await page.setViewport({width:360,height:780});
    await page.goto(pathToFileURL(__dirname + '/Zehn-Tueren.html').href);
    const results = await page.evaluate(() => {
      const wins = {};
      for (const modeId of ['A','B2','C3']) {
        wins[modeId] = 0;
        for (deck=0; deck<decks.length; deck++) {
          $('m').value = modeId;
          $('m').dispatchEvent(new Event('change'));
          for (let i=0; i<10; i++) {
            const bit = Number(decks[deck][i]);
            const key = modeId==='B2' && i ? s.last ^ bit : bit;
            $(key ? 'r' : 'l').click();
          }
          if ($('cue').textContent === 'Entkommen!') wins[modeId]++;
        }
      }
      return {wins,width:document.body.scrollWidth};
    });
    assert.deepEqual(results.wins, {A:252,B2:252,C3:252});
    assert.ok(results.width<=360);
    console.log(results);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
