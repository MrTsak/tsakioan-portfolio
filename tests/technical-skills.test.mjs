// Technical skills section: eight cards in two groups of four, the agreed skills under the agreed
// categories in both languages, a sensible heading structure and a layout that fits every width.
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
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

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

const EXPECTED = {
  en: {
    label: 'TECHNICAL SKILLS',
    heading: 'The technologies I work with.',
    intro: 'A combination of professional IT experience, technical knowledge and continuous learning.',
    groups: [
      ['PROFESSIONAL EXPERIENCE', [
        ['IT Support & Systems', ['Windows 10/11', 'Windows Server', 'Active Directory', 'PowerShell', 'AnyDesk', 'Software deployment']],
        ['Networking', ['Routers & switches', 'Wireless access points', 'Firewalls', 'Structured cabling', 'SMB & FTP']],
        ['Hardware & Diagnostics', ['Advanced fault diagnostics', 'Hardware repairs', 'Computer assembly', 'Component replacement', 'Firmware updates']],
        ['Enterprise Printing', ['Xerox & Lexmark', 'CentreWare Web (XCW)', 'Xerox Device Agent (XDA)', 'ProLibro', 'Network printing & scanning']],
      ]],
      ['DEVELOPMENT & CONTINUOUS LEARNING', [
        ['Programming & Web', ['Python', 'JavaScript', 'HTML & CSS', 'MySQL']],
        ['Development Tools', ['Git', 'GitHub', 'Visual Studio Code']],
        ['Virtualisation & Containers', ['VMware', 'Hyper-V', 'Docker']],
        ['AI & Data Analysis', ['Pandas & NumPy', 'Matplotlib', 'Scikit-learn', 'Machine learning', 'Data preprocessing', 'Statistical analysis']],
      ]],
    ],
  },
  el: {
    label: 'ΤΕΧΝΙΚΕΣ ΔΕΞΙΟΤΗΤΕΣ',
    heading: 'Οι τεχνολογίες με τις οποίες εργάζομαι.',
    intro: 'Ένας συνδυασμός επαγγελματικής εμπειρίας στην πληροφορική, τεχνικών γνώσεων και συνεχούς μάθησης.',
    groups: [
      ['ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΕΜΠΕΙΡΙΑ', [
        ['Τεχνική υποστήριξη και συστήματα', ['Windows 10/11', 'Windows Server', 'Active Directory', 'PowerShell', 'AnyDesk', 'Εγκατάσταση και διάθεση λογισμικού']],
        ['Δίκτυα υπολογιστών', ['Routers και switches', 'Ασύρματα σημεία πρόσβασης', 'Firewalls', 'Δομημένη καλωδίωση', 'SMB και FTP']],
        ['Εξοπλισμός και διάγνωση βλαβών', ['Διάγνωση σύνθετων βλαβών', 'Επισκευές εξοπλισμού', 'Συναρμολόγηση υπολογιστών', 'Αντικατάσταση εξαρτημάτων', 'Αναβαθμίσεις firmware']],
        ['Επαγγελματικά συστήματα εκτύπωσης', ['Xerox και Lexmark', 'CentreWare Web (XCW)', 'Xerox Device Agent (XDA)', 'ProLibro', 'Δικτυακή εκτύπωση και σάρωση']],
      ]],
      ['ΑΝΑΠΤΥΞΗ ΛΟΓΙΣΜΙΚΟΥ ΚΑΙ ΣΥΝΕΧΗΣ ΜΑΘΗΣΗ', [
        ['Προγραμματισμός και ανάπτυξη ιστοσελίδων', ['Python', 'JavaScript', 'HTML και CSS', 'MySQL']],
        ['Εργαλεία ανάπτυξης λογισμικού', ['Git', 'GitHub', 'Visual Studio Code']],
        ['Εικονικοποίηση και containers', ['VMware', 'Hyper-V', 'Docker']],
        ['Τεχνητή νοημοσύνη και ανάλυση δεδομένων', ['Pandas και NumPy', 'Matplotlib', 'Scikit-learn', 'Μηχανική μάθηση', 'Προεπεξεργασία δεδομένων', 'Στατιστική ανάλυση']],
      ]],
    ],
  },
};
// Cards per row: four on wide screens, two from 1239px down to tablets, one on phones.
const COLUMNS = { 1280: 4, 1024: 2, 768: 2, 390: 1, 320: 1 };

const read = (page) => page.evaluate(() => {
  const n = (t) => t.replace(/\s+/g, ' ').trim();
  const section = document.getElementById('skills');
  const ids = [...document.querySelectorAll('main > section')].map((s) => s.id || s.className.split(' ')[0]);
  const headings = [...section.querySelectorAll('h2, h3, h4')].map((h) => h.tagName);
  return {
    order: ids,
    label: n(section.querySelector('.section-heading .eyebrow').textContent),
    heading: n(section.querySelector('h2').textContent),
    intro: n(section.querySelector('.section-heading > p').textContent),
    groups: [...section.querySelectorAll('.skill-group')].map((g) => [
      n(g.querySelector('h3').textContent),
      [...g.querySelectorAll('.skill-card')].map((c) => [n(c.querySelector('h4').textContent), [...c.querySelectorAll('li')].map((li) => n(li.textContent))]),
    ]),
    headings,
    iconsHidden: [...section.querySelectorAll('svg')].every((s) => s.getAttribute('aria-hidden') === 'true'),
    interactive: section.querySelectorAll('a, button, input, [tabindex]').length,
  };
});

const layout = (page) => page.evaluate(() => {
  const section = document.getElementById('skills');
  const firstRow = [...section.querySelectorAll('.skill-cards')].map((list) => {
    const tops = [...list.children].map((c) => Math.round(c.getBoundingClientRect().top));
    return tops.filter((t) => t === tops[0]).length;
  });
  // Text that is cut off or spills out of its card.
  const clipped = [...section.querySelectorAll('.skill-card, .skill-card *')]
    .filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length;
  const spill = [...section.querySelectorAll('.skill-card')].filter((card) => {
    const box = card.getBoundingClientRect();
    return [...card.querySelectorAll('h4, li')].some((e) => { const r = e.getBoundingClientRect(); return r.right > box.right + 0.5 || r.bottom > box.bottom + 0.5; });
  }).length;
  return { firstRow, clipped, spill, overflow: document.documentElement.scrollWidth > innerWidth };
});

for (const lang of ['en', 'el']) {
  test(`technical skills section content and layout (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 60000 }, async () => {
    const server = await serve();
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      await page.goto(`http://localhost:${server.address().port}/${lang === 'el' ? 'el/' : ''}`);
      const got = await read(page);
      const want = EXPECTED[lang];
      const at = got.order.indexOf('skills');
      assert.ok(at > 0, 'skills section exists');
      assert.equal(got.order[at - 1], 'experience', 'skills follows Experience');
      assert.equal(got.order[at + 1], 'tools', 'skills precedes Useful tools');
      assert.equal(got.label, want.label);
      assert.equal(got.heading, want.heading);
      assert.equal(got.intro, want.intro);
      assert.deepEqual(got.groups, want.groups);
      assert.deepEqual(got.groups.map(([, cards]) => cards.length), [4, 4], 'two groups of four cards');
      assert.ok(got.groups[0][1].some(([, items]) => items.includes('PowerShell')), 'PowerShell is listed under professional experience');
      for (const skill of ['Python', 'JavaScript', 'Docker', 'VMware', 'Hyper-V'])
        assert.ok(!got.groups[0][1].some(([, items]) => items.includes(skill)), `${skill} is not listed under professional experience`);
      assert.deepEqual(got.headings, ['H2', 'H3', 'H4', 'H4', 'H4', 'H4', 'H3', 'H4', 'H4', 'H4', 'H4'], 'h2 > h3 group > h4 card');
      // Regression test for section-scoped keys: "#skills Xerox & Lexmark" translates only the
      // skills card; the Experience tag with the same English text stays in English.
      if (lang === 'el') {
        const xerox = await page.evaluate(() => {
          const find = (sel) => [...document.querySelectorAll(sel)].map((li) => li.textContent.trim()).filter((t) => t.includes('Lexmark'));
          return { card: find('#skills .skill-list li'), tag: find('#experience .tags li') };
        });
        assert.deepEqual(xerox.card, ['Xerox και Lexmark'], 'Greek skills card reads "Xerox και Lexmark"');
        assert.deepEqual(xerox.tag, ['Xerox & Lexmark'], 'Greek Experience tag still reads "Xerox & Lexmark"');
      }
      assert.ok(got.iconsHidden, 'decorative icons are hidden from assistive technologies');
      assert.equal(got.interactive, 0, 'cards are informational, not interactive');
      for (const [width, columns] of Object.entries(COLUMNS)) {
        await page.setViewportSize({ width: Number(width), height: 900 });
        const l = await layout(page);
        assert.deepEqual(l.firstRow, [columns, columns], `${width}px: ${columns} card(s) per row`);
        assert.equal(l.overflow, false, `${width}px: no horizontal page overflow`);
        assert.equal(l.clipped, 0, `${width}px: no clipped text`);
        assert.equal(l.spill, 0, `${width}px: no text outside its card`);
      }
    } finally {
      await browser.close();
      server.close();
    }
  });
}
