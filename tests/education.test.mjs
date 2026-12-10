// Education and qualifications section: the agreed university, vocational and professional-development
// entries in both languages, the Diabetes project as its own block after it, and a layout that fits.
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
    label: 'EDUCATION & QUALIFICATIONS',
    heading: 'Building knowledge. Expanding possibilities.',
    intro: 'Combining vocational training, academic studies and continuous professional development.',
    university: {
      title: 'BSc (Hons) Computing (Artificial Intelligence)',
      institution: 'University of Essex — delivered at Aegean College',
      meta: ['October 2025 – Expected June 2027', 'Larissa, Greece'],
      status: 'In progress',
      note: 'Entered directly into the second year of the programme following previous vocational studies.',
      modulesLabel: 'Selected academic modules:',
      modules: ['Advanced Programming', 'Object-Oriented Programming', 'Data Structures and Algorithms', 'Database Development', 'Computer Networks and Security', 'Web Application Programming', 'Machine Learning', 'Supervised and Unsupervised Learning'],
    },
    cards: [
      ['Computer Software Engineering', 'IEK Omiros', 'October 2024 – June 2025', 'Final grade: 10/10', 'Vocational Training Completion Certificate (VEK) — March 2026'],
      ['Post-secondary Apprenticeship Programme', 'Computer and Network Technician', 'Completed August 2023', 'EOPPEP certification — 2025', 'EQF Level 5'],
      ['Vocational Upper Secondary School Specialisation Diploma', 'Computer and Network Technician', '7th EPAL of Larissa', 'June 2022', 'Final grade: 19/20 — Excellent', 'EQF Level 4'],
    ],
    certTitle: 'CERTIFICATIONS & PROFESSIONAL DEVELOPMENT',
    certs: [
      ['Xerox', 'Official Technical Service Training', 'Ongoing manufacturer training covering multiple printer and multifunction device models.'],
      ['Lexmark', 'Official Technical Service Training', 'Ongoing manufacturer training in printer diagnostics, maintenance and repair.'],
      ['Programming Hub', 'Artificial Intelligence Course Completion Certificate', 'August 2026'],
      ['IEK Omiros / Gatehouse Awards', 'AI Data Analyst Seminar', '2025'],
      ['Aegean College', 'Artificial Intelligence Seminar', '2025'],
    ],
    project: ['Project: Diabetes Data Analysis', 'Open the project →', '/projects/diabetes/'],
  },
  el: {
    label: 'ΕΚΠΑΙΔΕΥΣΗ ΚΑΙ ΠΡΟΣΟΝΤΑ',
    heading: 'Διευρύνω τις γνώσεις μου. Ανοίγω νέους ορίζοντες.',
    intro: 'Συνδυάζω την επαγγελματική κατάρτιση, τις ακαδημαϊκές σπουδές και τη συνεχή επαγγελματική επιμόρφωση.',
    university: {
      title: 'BSc (Hons) Computing – Τεχνητή Νοημοσύνη',
      institution: 'University of Essex — μέσω του Aegean College',
      meta: ['Οκτώβριος 2025 – Αναμενόμενη ολοκλήρωση: Ιούνιος 2027', 'Λάρισα, Ελλάδα'],
      status: 'Σε εξέλιξη',
      note: 'Απευθείας ένταξη στο δεύτερο έτος του προγράμματος σπουδών, κατόπιν προηγούμενης επαγγελματικής κατάρτισης.',
      modulesLabel: 'Επιλεγμένα μαθήματα σπουδών:',
      modules: ['Προχωρημένος Προγραμματισμός', 'Αντικειμενοστραφής Προγραμματισμός', 'Δομές Δεδομένων και Αλγόριθμοι', 'Ανάπτυξη Βάσεων Δεδομένων', 'Δίκτυα Υπολογιστών και Ασφάλεια', 'Προγραμματισμός Διαδικτυακών Εφαρμογών', 'Μηχανική Μάθηση', 'Επιβλεπόμενη και Μη Επιβλεπόμενη Μάθηση'],
    },
    cards: [
      ['Τεχνικός Λογισμικού Η/Υ', 'ΙΕΚ Όμηρος', 'Οκτώβριος 2024 – Ιούνιος 2025', 'Τελικός βαθμός: 10/10', 'Βεβαίωση Επαγγελματικής Κατάρτισης (ΒΕΚ) — Μάρτιος 2026'],
      ['Μεταλυκειακό Έτος – Τάξη Μαθητείας', 'Τεχνικός Η/Υ και Δικτύων Η/Υ', 'Ολοκλήρωση: Αύγουστος 2023', 'Πιστοποίηση ΕΟΠΠΕΠ — 2025', 'Επίπεδο 5 του Ευρωπαϊκού Πλαισίου Προσόντων'],
      ['Πτυχίο Επαγγελματικού Λυκείου', 'Τεχνικός Η/Υ και Δικτύων Η/Υ', '7ο Ημερήσιο ΕΠΑΛ Λάρισας', 'Ιούνιος 2022', 'Βαθμός πτυχίου: 19/20 — Άριστα', 'Επίπεδο 4 του Ευρωπαϊκού Πλαισίου Προσόντων'],
    ],
    certTitle: 'ΠΙΣΤΟΠΟΙΗΣΕΙΣ ΚΑΙ ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΕΠΙΜΟΡΦΩΣΗ',
    certs: [
      ['Xerox', 'Επίσημη τεχνική εκπαίδευση', 'Συνεχής επιμόρφωση από τη Xerox σε διαφορετικά μοντέλα εκτυπωτών και πολυμηχανημάτων.'],
      ['Lexmark', 'Επίσημη τεχνική εκπαίδευση', 'Συνεχής επιμόρφωση από τη Lexmark στη διάγνωση βλαβών, τη συντήρηση και την επισκευή εκτυπωτών.'],
      ['Programming Hub', 'Πιστοποιητικό ολοκλήρωσης προγράμματος εκπαίδευσης στην Τεχνητή Νοημοσύνη', 'Αύγουστος 2026'],
      ['ΙΕΚ Όμηρος / Gatehouse Awards', 'Σεμινάριο ανάλυσης δεδομένων με Τεχνητή Νοημοσύνη (AI Data Analyst)', '2025'],
      ['Aegean College', 'Σεμινάριο Τεχνητής Νοημοσύνης', '2025'],
    ],
    project: ['Έργο: Ανάλυση δεδομένων διαβήτη', 'Δες το έργο →', '/projects/diabetes/el/'],
  },
};
// Qualification cards per row: three on desktop, two (the third spanning) on tablets, one on phones.
const ROWS = { 1280: 1, 1024: 1, 768: 2, 390: 3, 320: 3 };

const read = (page) => page.evaluate(() => {
  const n = (t) => t.replace(/\s+/g, ' ').trim();
  const texts = (root, sel) => [...root.querySelectorAll(sel)].map((e) => n(e.textContent));
  const section = document.getElementById('education');
  const uni = section.querySelector('.edu-featured');
  const project = section.nextElementSibling;
  const link = project.querySelector('a');
  return {
    order: [...document.querySelectorAll('main > section')].map((s) => s.id || s.className.split(' ')[0]),
    label: n(section.querySelector('.section-heading .eyebrow').textContent),
    heading: n(section.querySelector('h2').textContent),
    intro: n(section.querySelector('.section-heading > p').textContent),
    university: {
      title: n(uni.querySelector('h3').textContent),
      institution: n(uni.querySelector('.edu-institution').textContent),
      meta: texts(uni, '.edu-meta li'),
      status: n(uni.querySelector('.edu-status').textContent),
      note: n(uni.querySelector('.edu-note').textContent),
      modulesLabel: n(uni.querySelector('.edu-modules-label').textContent),
      modules: texts(uni, '.edu-module-list li'),
    },
    cards: [...section.querySelectorAll('.qual-card')].map((c) => texts(c, 'h3, p')),
    certTitle: n(section.querySelector('.cert-group-title').textContent),
    certs: [...section.querySelectorAll('.cert')].map((c) => texts(c, 'h4, p')),
    headings: [...section.querySelectorAll('h2, h3, h4')].map((h) => h.tagName),
    iconsHidden: [...section.querySelectorAll('svg')].every((s) => s.getAttribute('aria-hidden') === 'true'),
    interactive: section.querySelectorAll('a, button, input, [tabindex]').length,
    project: [n(project.querySelector('h2').textContent), n(link.textContent), new URL(link.href).pathname],
    projectIsSeparate: project.tagName === 'SECTION' && !section.contains(project),
  };
});

const layout = (page) => page.evaluate(() => {
  const section = document.getElementById('education');
  const rows = new Set([...section.querySelectorAll('.qual-card')].map((c) => Math.round(c.getBoundingClientRect().top))).size;
  const boxes = '.edu-featured, .qual-card, .cert, .section-heading';
  const clipped = [...section.querySelectorAll('*')]
    .filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length;
  const spill = [...section.querySelectorAll('h3, h4, p, li')].filter((e) => {
    const r = e.getBoundingClientRect(), box = (e.closest(boxes) || section).getBoundingClientRect();
    return r.right > box.right + 0.5 || r.left < box.left - 0.5 || r.bottom > box.bottom + 0.5;
  }).length;
  return { rows, clipped, spill, overflow: document.documentElement.scrollWidth > innerWidth };
});

for (const lang of ['en', 'el']) {
  test(`education and qualifications section content and layout (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 60000 }, async () => {
    const server = await serve();
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      await page.goto(`http://localhost:${server.address().port}/${lang === 'el' ? 'el/' : ''}`);
      const got = await read(page);
      const want = EXPECTED[lang];
      const at = got.order.indexOf('education');
      assert.ok(at > 0, 'education section exists');
      assert.equal(got.order[at - 1], 'tools', 'education follows Useful tools');
      assert.equal(got.order[at + 1], 'learning', 'the project block follows education');
      assert.equal(got.order[at + 2], 'contact', 'contact follows the project block');
      assert.equal(got.label, want.label);
      assert.equal(got.heading, want.heading);
      assert.equal(got.intro, want.intro);
      assert.deepEqual(got.university, want.university);
      assert.equal(got.university.modules.length, 8, 'eight modules');
      assert.deepEqual(got.cards, want.cards);
      assert.equal(got.certTitle, want.certTitle);
      assert.deepEqual(got.certs, want.certs);
      assert.equal(got.certs.length, 5, 'five professional-development entries');
      // Accuracy rules: no EQF level on the IEK card; the apprenticeship and EPAL are separate cards.
      assert.ok(!got.cards[0].some((t) => /EQF|Επίπεδο/.test(t)), 'no EQF level on the IEK card');
      assert.deepEqual(got.headings, ['H2', 'H3', 'H3', 'H3', 'H3', 'H3', 'H4', 'H4', 'H4', 'H4', 'H4'], 'h2 > h3 > h4');
      assert.ok(got.iconsHidden, 'decorative icons are hidden from assistive technologies');
      assert.equal(got.interactive, 0, 'the section is informational, not interactive');
      assert.ok(got.projectIsSeparate, 'the Diabetes project is its own block after Education');
      assert.deepEqual(got.project, want.project);
      for (const [width, rows] of Object.entries(ROWS)) {
        await page.setViewportSize({ width: Number(width), height: 900 });
        const l = await layout(page);
        assert.equal(l.rows, rows, `${width}px: qualification cards in ${rows} row(s)`);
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
