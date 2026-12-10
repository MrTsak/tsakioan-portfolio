// Homepage navigation: the seven agreed links in both languages, the active-section mark, the sticky
// header and anchor offsets, the narrow-screen menu (keyboard, Escape, closing), language switching
// that keeps the section being read, and the CV links.
// Run: node --test tests/*.test.mjs (needs Playwright; set REQUIRE_BROWSER=1 to fail instead of skip).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')); } catch {
  try { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); } catch { chromium = null; }
}
if (!chromium && process.env.REQUIRE_BROWSER) throw new Error('REQUIRE_BROWSER is set but Playwright is not installed');

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.pdf': 'application/pdf' };

function serve() {
  const server = createServer(async (req, res) => {
    let rel = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    if (rel.endsWith('/')) rel = join(rel, 'index.html');
    try {
      res.writeHead(200, { 'content-type': TYPES[extname(rel)] || 'application/octet-stream' }).end(await readFile(join(ROOT, rel)));
    } catch { res.writeHead(404).end(); }
  });
  return new Promise((resolve) => server.listen(0, () => resolve(server)));
}

const LINKS = {
  en: [['About', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Education', '#education'], ['Projects', '#projects'], ['Tools', '#tools'], ['Let’s connect', '#contact']],
  el: [['Σχετικά με εμένα', '#about'], ['Εμπειρία', '#experience'], ['Δεξιότητες', '#skills'], ['Εκπαίδευση', '#education'], ['Έργα', '#projects'], ['Εργαλεία', '#tools'], ['Επικοινωνία', '#contact']],
};
const MENU = { en: 'Menu', el: 'Μενού' };
const CV = { en: 'cv-en.pdf', el: 'cv-el.pdf' };
const path = (lang) => (lang === 'el' ? 'el/' : '');
// The links are in the header row above 1100px and in an expandable menu at 1100px and below.
const WIDTHS = { 1440: false, 1280: false, 1024: true, 768: true, 390: true, 320: true };

const state = (page) => page.evaluate(() => {
  const n = (t) => t.replace(/\s+/g, ' ').trim();
  const bar = document.querySelector('.site-bar').getBoundingClientRect();
  const nav = document.getElementById('site-nav');
  const button = document.querySelector('.menu-toggle');
  const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  return {
    links: [...nav.querySelectorAll('a')].map((a) => [n(a.textContent), a.getAttribute('href')]),
    current: [...nav.querySelectorAll('a[aria-current]')].map((a) => `${a.getAttribute('href')}:${a.getAttribute('aria-current')}`),
    linksVisible: [...nav.querySelectorAll('a')].every(visible),
    menu: button.hidden ? null : { label: n(button.textContent), expanded: button.getAttribute('aria-expanded'), controls: button.getAttribute('aria-controls') },
    navName: nav.getAttribute('aria-label'),
    barTop: Math.round(bar.top), barBottom: bar.bottom,
    overflow: document.documentElement.scrollWidth > innerWidth,
    hash: location.hash,
  };
});
// The top of a section's heading, relative to the bottom of the sticky header.
const headingClearance = (page, id) => page.evaluate((id) => {
  const h = document.querySelector(`#${id} h2`) || document.getElementById(id);
  return h.getBoundingClientRect().top - document.querySelector('.site-bar').getBoundingClientRect().bottom;
}, id);

// Click the menu button where it is on screen, as a visitor would. (locator.click() first scrolls
// the element into view, which moves the page when the element is in a sticky header.)
const pressMenu = async (page) => {
  const box = await page.locator('.menu-toggle').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
};

async function withPage(fn, options = {}) {
  const server = await serve();
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ reducedMotion: 'reduce', ...options });
    await fn(await context.newPage(), `http://localhost:${server.address().port}/`);
  } finally {
    await browser.close();
    server.close();
  }
}

for (const lang of ['en', 'el']) {
  test(`navigation links, active section and sticky header (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 90000 }, () => withPage(async (page, base) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(base + path(lang));
    let s = await state(page);
    assert.deepEqual(s.links, LINKS[lang], 'seven links with the agreed labels, in order');
    assert.equal(s.menu, null, 'no menu button on wide screens');
    assert.ok(s.linksVisible, 'links visible in the header');
    assert.deepEqual(s.current, [], 'no section marked at the top of the page');
    for (const [, href] of LINKS[lang]) assert.ok(await page.$(`main > section${href}`), `${href} is a homepage section`);
    // Clicking each link: the address and active mark follow, and the heading is below the header.
    for (const [label, href] of LINKS[lang]) {
      await page.locator('#site-nav a', { hasText: label }).click();
      await page.waitForTimeout(150);
      s = await state(page);
      assert.equal(s.hash, href, `${label} updates the address`);
      assert.deepEqual(s.current, [`${href}:location`], `${label} is marked as the current section`);
      assert.equal(s.barTop, 0, 'header stays at the top');
      assert.ok(await headingClearance(page, href.slice(1)) >= 0, `${label}: heading not hidden under the header`);
    }
    // Scrolling back up to the hero clears the mark.
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(150);
    assert.deepEqual((await state(page)).current, [], 'mark cleared at the top');
    // Direct links to a section.
    for (const [, href] of LINKS[lang].slice(0, 6)) {
      await page.goto(base + path(lang) + href);
      await page.waitForTimeout(150);
      s = await state(page);
      assert.deepEqual(s.current, [`${href}:location`], `${href} opened directly is marked`);
      assert.ok(await headingClearance(page, href.slice(1)) >= 0, `${href} opened directly: heading not hidden`);
    }
  }));

  test(`navigation menu on narrow screens and no overflow (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 90000 }, () => withPage(async (page, base) => {
    for (const [width, collapsed] of Object.entries(WIDTHS)) {
      await page.setViewportSize({ width: Number(width), height: 800 });
      await page.goto(base + path(lang));
      let s = await state(page);
      assert.equal(s.overflow, false, `${width}px: no horizontal overflow`);
      assert.ok(await page.locator('.language-toggle').isVisible(), `${width}px: language switch visible`);
      if (!collapsed) {
        assert.equal(s.menu, null, `${width}px: links in the header`);
        assert.ok(s.linksVisible, `${width}px: links visible`);
        continue;
      }
      assert.deepEqual(s.menu, { label: MENU[lang], expanded: 'false', controls: 'site-nav' }, `${width}px: closed menu button`);
      assert.equal(await page.locator('#site-nav').isVisible(), false, `${width}px: links hidden while closed`);
      // Open with the keyboard and move through the links.
      await page.locator('.menu-toggle').focus();
      await page.keyboard.press('Enter');
      s = await state(page);
      assert.equal(s.menu.expanded, 'true', `${width}px: menu opens`);
      assert.ok(s.linksVisible, `${width}px: all seven links visible when open`);
      assert.equal(s.overflow, false, `${width}px: open menu does not overflow`);
      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => [document.activeElement.getAttribute('href'), getComputedStyle(document.activeElement).outlineStyle]);
      assert.deepEqual(focused, ['#about', 'solid'], `${width}px: Tab reaches the first link with a visible focus outline`);
      // Escape closes and returns focus to the button.
      await page.keyboard.press('Escape');
      s = await state(page);
      assert.equal(s.menu.expanded, 'false', `${width}px: Escape closes the menu`);
      assert.equal(await page.evaluate(() => document.activeElement.className), 'menu-toggle', `${width}px: focus back on the button`);
      // Choosing a destination closes the menu and shows that section.
      await pressMenu(page);
      await page.locator('#site-nav a[href="#education"]').click();
      await page.waitForTimeout(150);
      s = await state(page);
      assert.equal(s.menu.expanded, 'false', `${width}px: menu closes after choosing a link`);
      assert.equal(s.hash, '#education');
      assert.deepEqual(s.current, ['#education:location'], `${width}px: Education marked`);
      assert.ok(await headingClearance(page, 'education') >= 0, `${width}px: heading not hidden under the header`);
      // Opening the menu does not move the page, and a click outside closes it.
      const before = await page.evaluate(() => scrollY);
      await pressMenu(page);
      assert.equal(await page.evaluate(() => scrollY), before, `${width}px: opening the menu keeps the scroll position`);
      await page.mouse.click(Number(width) / 2, 700);
      assert.equal((await state(page)).menu.expanded, 'false', `${width}px: click outside closes the menu`);
    }
  }));

  test(`language switch keeps the section, and CV links (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 90000 }, () => withPage(async (page, base) => {
    const other = lang === 'en' ? 'el' : 'en';
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(base + path(lang));
    // From the top of the page: the other language's page, without an anchor.
    await page.locator('.language-toggle').click();
    await page.waitForURL((url) => url.pathname === `/${path(other)}`);
    assert.equal(new URL(page.url()).hash, '', 'switching from the top adds no anchor');
    // From a section reached by scrolling (no anchor in the address): the same section. (Switching
    // remembered the other language, so restore this one first, as a returning visitor would have.)
    await page.evaluate((lang) => localStorage.setItem('tsakioan-language', lang), lang);
    await page.goto(base + path(lang));
    await page.evaluate(() => document.getElementById('skills').scrollIntoView());
    await page.waitForTimeout(150);
    assert.equal(new URL(page.url()).hash, '');
    await page.locator('.language-toggle').click();
    await page.waitForURL((url) => url.pathname === `/${path(other)}`);
    assert.equal(new URL(page.url()).hash, '#skills', 'switching keeps the section being read');
    await page.waitForTimeout(150);
    assert.deepEqual((await state(page)).current, ['#skills:location'], 'the other page opens at that section');
    // The language preference is still remembered.
    assert.equal(await page.evaluate(() => localStorage.getItem('tsakioan-language')), other);
    // CV buttons in the hero and contact section open this language's PDF.
    await page.evaluate((lang) => localStorage.setItem('tsakioan-language', lang), lang);
    await page.goto(base + path(lang));
    const cvs = await page.evaluate(() => [...document.querySelectorAll('a[href$=".pdf"]')].map((a) => [new URL(a.href).pathname, a.closest('section').className.split(' ')[0], a.getBoundingClientRect().width > 0]));
    assert.deepEqual(cvs, [[`/${CV[lang]}`, 'hero', true], [`/${CV[lang]}`, 'contact', true]], 'hero and contact CV links');
    for (const [href] of cvs) assert.equal((await page.request.get(base + href.slice(1))).status(), 200, `${href} exists`);
  }));
}

test('reduced motion turns off smooth scrolling', { skip: !chromium && 'playwright not installed', timeout: 30000 }, () => withPage(async (page, base) => {
  await page.goto(base);
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
}));
