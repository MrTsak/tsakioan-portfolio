// Content Security Policy, browser checks. Serves the site as GitHub Pages does (404.html for any
// missing address) and, in Chromium, Firefox and WebKit (Firefox and WebKit when installed; set
// REQUIRE_ALL_BROWSERS=1 to fail if they are missing):
// - uses every page in both languages with zero CSP violations and no page errors: the circuit
//   board, the narrow-screen menu, the CV downloads, language switching, the subnet calculator,
//   the printer test sheets, the privacy pages, the 404 page and the Diabetes project;
// - checks that the only runtime <style> on the Diabetes pages is the one its policy hashes;
// - loads every page at 1440, 1280, 1024, 768, 390 and 320px with zero violations;
// - injects markup into each kind of page and checks that inline scripts, event handlers, style
//   attributes and requests to other origins are blocked.
// Run: node --test tests/*.test.mjs (needs Playwright; set REQUIRE_BROWSER=1 to fail instead of skip).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require(process.env.PLAYWRIGHT_PATH || 'playwright'); } catch {
  try { playwright = require('/opt/node-tools/node_modules/playwright'); } catch { playwright = null; }
}
if (!playwright && process.env.REQUIRE_BROWSER) throw new Error('REQUIRE_BROWSER is set but Playwright is not installed');
const skip = !playwright && 'playwright not installed';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.pdf': 'application/pdf', '.txt': 'text/plain', '.xml': 'application/xml' };
const sha256 = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

function serve() {
  const server = createServer(async (req, res) => {
    let rel = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    if (rel.endsWith('/')) rel = join(rel, 'index.html');
    let body;
    try { body = await readFile(join(ROOT, rel)); } catch {
      res.writeHead(404, { 'content-type': TYPES['.html'] }).end(await readFile(join(ROOT, '404.html')));
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(rel)] || 'application/octet-stream' }).end(body);
  });
  return new Promise((resolve) => server.listen(0, () => resolve(server)));
}

// Records every CSP violation in the page, from the first script on.
function RECORD() {
  window.__csp = [];
  document.addEventListener('securitypolicyviolation', (e) => {
    window.__csp.push({ directive: e.effectiveDirective || e.violatedDirective, blocked: e.blockedURI, sample: e.sample });
  });
}

async function withBrowsers(fn) {
  const server = await serve();
  const base = `http://localhost:${server.address().port}/`;
  const browsers = [];
  try {
    for (const name of ['chromium', 'firefox', 'webkit']) {
      try { browsers.push([name, await playwright[name].launch()]); } catch (e) {
        if (name === 'chromium' || process.env.REQUIRE_ALL_BROWSERS) throw e;
        console.log(`# ${name} is not installed here; skipped`);
      }
    }
    for (const [name, browser] of browsers) {
      const context = await browser.newContext({ acceptDownloads: true, reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
      await context.addInitScript(RECORD);
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
      try { await fn({ name, page, context, base, errors }); } finally { await context.close(); }
    }
  } finally {
    for (const [, b] of browsers) await b.close();
    server.close();
  }
}

const violations = (page) => page.evaluate(() => window.__csp);
async function open(page, url) {
  await page.goto(url, { waitUntil: 'networkidle' });
}
async function expectClean(page, errors, where) {
  assert.deepEqual(await violations(page), [], `${where}: CSP violations`);
  assert.deepEqual(errors.splice(0), [], `${where}: page errors`);
}

test('every page and feature works with zero CSP violations', { skip, timeout: 600000 }, async () => {
  await withBrowsers(async ({ name, page, base, errors }) => {
    for (const lang of ['', 'el/']) {
      const at = (p) => `${name} /${lang}${p}`;

      // Homepage: fonts, every circuit board control, the CV downloads.
      await open(page, base + lang);
      await page.evaluate(() => document.fonts.ready);
      assert.ok(await page.evaluate(() => [...document.fonts].some((f) => f.status === 'loaded')), `${at('')}: self-hosted fonts load`);
      if (await page.getAttribute('.pcb-power', 'aria-checked') !== 'true') await page.click('.pcb-power');
      let clicked = 0;
      for (const part of ['hardware', 'network', 'ai']) {
        await page.click(`.pcb-part[data-part="${part}"]`);
        clicked++;
        if (part !== 'ai') {
          await page.click('.demo-run');
          await page.waitForFunction(() => !document.querySelector('.demo-run').disabled, null, { timeout: 15000 });
        }
      }
      await page.click('.pcb-power');
      await page.click('.pcb-power');
      assert.ok(clicked >= 3, `${at('')}: board controls clicked (${clicked})`);
      const cvs = [];
      for (const link of await page.locator('a[href$=".pdf"][download]').all()) {
        await link.scrollIntoViewIfNeeded();
        const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
        cvs.push(download.suggestedFilename());
        await download.cancel().catch(() => {});
      }
      const cv = lang ? 'Ioannis-Tsakalidis-CV-Greek.pdf' : 'Ioannis-Tsakalidis-CV-English.pdf';
      assert.deepEqual(cvs, [cv, cv], `${at('')}: CV downloads`);
      await expectClean(page, errors, at(''));

      // Narrow-screen menu.
      await page.setViewportSize({ width: 390, height: 800 });
      await open(page, base + lang);
      const menu = page.locator('.menu-toggle');
      await menu.click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'true', `${at('')}: menu opens`);
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false', `${at('')}: menu closes`);
      await expectClean(page, errors, `${at('')} (390px menu)`);
      await page.setViewportSize({ width: 1280, height: 900 });

      // Subnet calculator.
      await open(page, `${base}${lang}network.html`);
      await page.fill('#address', '192.168.10.77');
      await page.fill('#mask', '26');
      await page.click('#calculator [type="submit"]');
      assert.equal(await page.locator('#details dt').count(), 7, `${at('network.html')}: result rows`);
      assert.match(await page.locator('#details').innerText(), /255\.255\.255\.192/);
      await page.click('#example');
      assert.ok(await page.locator('#details dt').count() > 0, `${at('network.html')}: example works`);
      assert.equal(page.url(), `${base}${lang}network.html`, `${at('network.html')}: submitting did not navigate`);
      await expectClean(page, errors, at('network.html'));

      // Printer test sheet.
      await open(page, `${base}${lang}print-test.html`);
      assert.ok(await page.locator('svg').count() >= 8, `${at('print-test.html')}: test patterns drawn`);
      for (const href of await page.locator('a[href*=".pdf"]').evaluateAll((a) => a.map((x) => x.href))) {
        const res = await page.request.get(href);
        assert.equal(res.status(), 200, `${at('print-test.html')}: ${href}`);
      }
      await expectClean(page, errors, at('print-test.html'));

      // Privacy policy.
      await open(page, `${base}${lang}privacy.html`);
      await expectClean(page, errors, at('privacy.html'));

      // Page not found, in the right language.
      await open(page, `${base}${lang}no-such-page`);
      const shown = await page.locator('[data-lang]:not([hidden])').evaluateAll((els) => els.map((e) => e.dataset.lang));
      assert.deepEqual(shown, [lang ? 'el' : 'en'], `${at('no-such-page')}: 404 language`);
      await expectClean(page, errors, at('no-such-page'));

      // Diabetes project: charts, legends, metrics, predictor, theme switch.
      const project = `${base}projects/diabetes/${lang}`;
      await open(page, project);
      await page.waitForSelector('.readout-value', { timeout: 15000 });
      for (const svg of await page.$$('svg[class^="plot-"]')) {
        await svg.scrollIntoViewIfNeeded();
        const box = await svg.boundingBox();
        if (box) for (const fx of [0.3, 0.5, 0.7]) await page.mouse.move(box.x + box.width * fx, box.y + box.height / 2);
      }
      const rf = page.locator('.readout[data-model="Random Forest"] .readout-value');
      const before = await rf.textContent();
      await page.fill('#in-HbA1c_level', '9');
      await page.fill('#in-blood_glucose_level', '250');
      assert.notEqual(await rf.textContent(), before, `${at('diabetes')}: predictor responds`);
      await page.press('#in-bmi', 'Enter');
      assert.equal(page.url(), project, `${at('diabetes')}: submitting did not navigate`);
      assert.equal(await page.locator('#metrics-table tr').count(), 6, `${at('diabetes')}: metrics table`);
      assert.ok(await page.$$eval('.legend .swatch', (els) => els.length > 0 &&
        els.every((e) => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)')), `${at('diabetes')}: legend colours`);
      await page.click('.theme-toggle');
      await page.waitForTimeout(300);
      const policy = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', 'content');
      const allowed = (policy.match(/style-src ([^;]*)/)[1].match(/'sha256-[^']+'/g) || []).sort();
      const used = [...new Set((await page.$$eval('style', (els) => els.map((e) => e.textContent))).map(sha256))].sort();
      assert.deepEqual(used, allowed, `${at('diabetes')}: runtime <style> hashes equal the policy's style hashes`);
      await expectClean(page, errors, at('diabetes'));
    }

    // Language switching: homepage, and the calculator keeping its values. The Greek pages visited
    // above stored Greek as the visitor's choice, which sends English pages to Greek; clear it first.
    await page.evaluate(() => localStorage.clear());
    await open(page, base);
    assert.equal(page.url(), base, `${name}: English homepage without a stored choice`);
    await page.locator('.language-toggle').first().click();
    await page.waitForURL(/\/el\/(#.*)?$/);
    await page.evaluate(() => localStorage.clear());
    await open(page, `${base}network.html`);
    await page.fill('#address', '10.0.0.1');
    await page.fill('#mask', '8');
    await page.click('#language');
    await page.waitForURL(`${base}el/network.html`);
    assert.equal(await page.inputValue('#address'), '10.0.0.1', `${name}: calculator keeps the address after switching language`);
    await open(page, `${base}print-test.html?lang=el`);
    await page.waitForURL(`${base}el/print-test.html`);
    await expectClean(page, errors, `${name} language switching`);
  });
});

const PAGES = ['', 'network.html', 'print-test.html', 'privacy.html', 'no-such-page', 'el/', 'el/network.html', 'el/print-test.html',
  'el/privacy.html', 'el/no-such-page', 'projects/diabetes/', 'projects/diabetes/el/'];
// Pre-existing overflow, unrelated to the policy: the Greek Diabetes page is 341px wide at 320px.
const KNOWN_OVERFLOW = new Set(['320 projects/diabetes/el/']);

test('every page loads at every width with zero CSP violations', { skip, timeout: 600000 }, async () => {
  await withBrowsers(async ({ name, page, base, errors }) => {
    for (const width of [1440, 1280, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of PAGES) {
        await open(page, base + path);
        if (path.includes('diabetes')) await page.waitForSelector('.readout-value', { timeout: 15000 });
        await expectClean(page, errors, `${name} ${width}px /${path}`);
        if (!KNOWN_OVERFLOW.has(`${width} ${path}`)) {
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name} ${width}px /${path}: no horizontal scroll`);
        }
      }
    }
  });
});

// Simulates an HTML injection: markup added to a served page after its policy.
const INJECTED = '<script>window.__inline = 1</script>'
  + '<script src="https://example.com/x.js"></script>'
  + '<link rel="stylesheet" href="https://example.com/x.css">'
  + '<img src="https://example.com/pixel.png" alt="">'
  + '<p id="inj-style" style="color: rgb(255, 0, 0)">x</p>'
  + '<button id="inj-handler" onclick="window.__handler = 1">x</button>';

test('injected inline code, style attributes and requests to other origins are blocked', { skip, timeout: 300000 }, async () => {
  await withBrowsers(async ({ name, page, base }) => {
    await page.route('https://example.com/**', (route) => route.fulfill({ status: 200, body: '' }));
    for (const path of ['', 'network.html', 'print-test.html', 'privacy.html', 'no-such-page', 'projects/diabetes/', 'el/']) {
      const url = base + path;
      // English pages redirect to Greek for visitors who chose Greek; start each page without that choice.
      await page.evaluate(() => { try { localStorage.clear(); } catch {} });
      await page.route(url, async (route) => {
        const res = await route.fetch();
        await route.fulfill({ response: res, body: (await res.text()).replace(/<body([^>]*)>/, `<body$1>${INJECTED}`) });
      });
      await open(page, url);
      assert.equal(await page.locator('#inj-handler').count(), 1, `${name} /${path}: markup injected`);
      await page.locator('#inj-handler').dispatchEvent('click');
      const r = await page.evaluate(async () => {
        let fetchBlocked = false;
        try { await fetch('https://example.com/data.json'); } catch { fetchBlocked = true; }
        const p = document.getElementById('inj-style');
        p.setAttribute('style', 'color: rgb(0, 0, 255)');
        await new Promise((resolve) => setTimeout(resolve, 200));
        return { inline: window.__inline, handler: window.__handler, fetchBlocked, color: getComputedStyle(p).color,
          directives: [...new Set(window.__csp.map((v) => v.directive))] };
      });
      const where = `${name} /${path}`;
      assert.equal(r.inline, undefined, `${where}: injected inline script ran`);
      assert.equal(r.handler, undefined, `${where}: injected onclick ran`);
      assert.ok(r.fetchBlocked, `${where}: fetch to another origin not blocked`);
      assert.ok(!['rgb(255, 0, 0)', 'rgb(0, 0, 255)'].includes(r.color), `${where}: style attribute applied`);
      for (const d of ['script-src', 'style-src', 'img-src', 'connect-src'])
        assert.ok(r.directives.some((x) => x.startsWith(d)), `${where}: no ${d} violation reported (${r.directives})`);
      await page.unroute(url);
    }
  });
});
