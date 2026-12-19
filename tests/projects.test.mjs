// Featured project section: one project card with the agreed text, metrics and technologies in
// both languages, the screenshot that matches the page language, working links and a layout that fits.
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
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp' };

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

const RELEASE = 'https://github.com/MrTsak/AI-Data-Analytics/releases/tag/V1.0.0';
const EXPECTED = {
  en: {
    label: 'FEATURED PROJECT',
    heading: 'Putting knowledge into practice.',
    intro: 'Applying programming, data analysis and machine learning to an interactive software project.',
    category: 'MACHINE LEARNING & DATA ANALYTICS',
    title: 'Diabetes Prediction & Data Analytics',
    description: 'An end-to-end educational machine learning project covering data preparation, statistical analysis, model development and evaluation. Originally developed in 2025 as a desktop application for a Gatehouse Awards qualification, it was rebuilt in 2026 as a bilingual, interactive web application that can also run entirely offline.',
    features: [
      'Data preprocessing, exploratory statistical analysis and K-means clustering.',
      'Development and evaluation of Logistic Regression, Random Forest and a monotone Generalised Additive Model.',
      'Interactive model comparison, calibration analysis, sensitivity analysis and training-data coverage assessment.',
      'Browser-based inference and offline operation without the original dataset.',
      'Automated testing, reproducibility checks and validation of consistency between Python and JavaScript predictions.',
    ],
    metrics: [['96,128', 'Records after preprocessing'], ['0.9753', 'Highest test-set ROC-AUC'], ['3', 'Predictive models']],
    buttons: [['Explore project →', '/projects/diabetes/'], ['View source (opens in a new tab)', 'https://github.com/MrTsak/AI-Data-Analytics']],
    release: ['View release V1.0.0 (opens in a new tab)', RELEASE],
    disclaimer: 'Educational project. Not clinically validated or intended for medical diagnosis.',
    image: 'images/diabetes-models-en.webp',
    alt: 'Comparison of Logistic Regression, Random Forest and Generalised Additive Model performance, showing a table of evaluation metrics and ROC curves for all three models.',
  },
  el: {
    label: 'ΕΠΙΛΕΓΜΕΝΟ ΕΡΓΟ',
    heading: 'Από τη γνώση στην πράξη.',
    intro: 'Εφαρμογή του προγραμματισμού, της ανάλυσης δεδομένων και της μηχανικής μάθησης σε μια διαδραστική εφαρμογή.',
    category: 'ΜΗΧΑΝΙΚΗ ΜΑΘΗΣΗ ΚΑΙ ΑΝΑΛΥΣΗ ΔΕΔΟΜΕΝΩΝ',
    title: 'Πρόβλεψη Διαβήτη και Ανάλυση Δεδομένων',
    description: 'Εκπαιδευτικό έργο μηχανικής μάθησης που καλύπτει όλα τα στάδια, από την προετοιμασία και τη στατιστική ανάλυση των δεδομένων έως την ανάπτυξη και αξιολόγηση μοντέλων. Αναπτύχθηκε αρχικά το 2025 ως εφαρμογή υπολογιστή στο πλαίσιο προγράμματος πιστοποίησης της Gatehouse Awards και επανασχεδιάστηκε το 2026 ως δίγλωσση διαδραστική διαδικτυακή εφαρμογή, με δυνατότητα λειτουργίας εξ ολοκλήρου χωρίς σύνδεση στο διαδίκτυο.',
    features: [
      'Προεπεξεργασία δεδομένων, διερευνητική στατιστική ανάλυση και ομαδοποίηση με τον αλγόριθμο K-means.',
      'Ανάπτυξη και αξιολόγηση τριών μοντέλων: Λογιστική Παλινδρόμηση, Random Forest και Μονότονο Γενικευμένο Προσθετικό Μοντέλο.',
      'Διαδραστική σύγκριση μοντέλων, ανάλυση βαθμονόμησης, ανάλυση ευαισθησίας και αξιολόγηση της κάλυψης των δεδομένων εκπαίδευσης.',
      'Υπολογισμός προβλέψεων στον φυλλομετρητή και λειτουργία χωρίς σύνδεση στο διαδίκτυο ή πρόσβαση στο αρχικό σύνολο δεδομένων.',
      'Αυτοματοποιημένοι έλεγχοι, επαλήθευση αναπαραγωγιμότητας και έλεγχος της συμφωνίας των προβλέψεων μεταξύ Python και JavaScript.',
    ],
    metrics: [['96.128', 'Εγγραφές μετά την προεπεξεργασία'], ['0,9753', 'Υψηλότερη τιμή ROC-AUC στο σύνολο ελέγχου'], ['3', 'Μοντέλα πρόβλεψης']],
    buttons: [['Δες το έργο →', '/projects/diabetes/el/'], ['Προβολή πηγαίου κώδικα (ανοίγει σε νέα καρτέλα)', 'https://github.com/MrTsak/AI-Data-Analytics']],
    release: ['Προβολή έκδοσης V1.0.0 (ανοίγει σε νέα καρτέλα)', RELEASE],
    disclaimer: 'Εκπαιδευτικό έργο. Δεν έχει επικυρωθεί κλινικά και δεν προορίζεται για ιατρική διάγνωση.',
    image: 'images/diabetes-models-el.webp',
    alt: 'Σύγκριση της απόδοσης τριών μοντέλων: Λογιστική Παλινδρόμηση, Random Forest και Γενικευμένο Προσθετικό Μοντέλο, με πίνακα μετρικών αξιολόγησης και καμπύλες ROC για τα τρία μοντέλα.',
  },
};
const TAGS = ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'JavaScript', 'D3.js', 'Observable Plot'];

const read = (page) => page.evaluate(() => {
  const n = (t) => t.replace(/\s+/g, ' ').trim();
  const texts = (root, sel) => [...root.querySelectorAll(sel)].map((e) => n(e.textContent));
  const section = document.getElementById('projects');
  const img = section.querySelector('img');
  return {
    order: [...document.querySelectorAll('main > section')].map((s) => s.id || s.className.split(' ')[0]),
    projectSections: document.querySelectorAll('#projects, section.learning, .learning-card').length,
    cards: section.querySelectorAll('article').length,
    label: n(section.querySelector('.section-heading .eyebrow').textContent),
    heading: n(section.querySelector('h2').textContent),
    intro: n(section.querySelector('.section-heading > p').textContent),
    category: n(section.querySelector('.project-category').textContent),
    title: n(section.querySelector('article h3').textContent),
    description: n(section.querySelector('.project-description').textContent),
    features: texts(section, '.project-features li'),
    metrics: [...section.querySelectorAll('.project-metrics > div')].map((d) => [n(d.querySelector('dd').textContent), n(d.querySelector('dt').textContent)]),
    tags: texts(section, '.project-tags li'),
    buttons: [...section.querySelectorAll('a')].map((a) => [n(a.textContent), a.href.startsWith(location.origin) ? new URL(a.href).pathname : a.href, a.target, a.rel]),
    disclaimer: n(section.querySelector('.project-disclaimer').textContent),
    buttonClasses: [...section.querySelectorAll('a')].map((a) => a.className),
    releaseInActions: !!section.querySelector('.project-actions a[href*="/releases/"]'),
    image: img.getAttribute('src').replace(/^\.\.\//, ''),
    alt: img.alt,
    imageSize: [img.naturalWidth, img.naturalHeight, img.getAttribute('width'), img.getAttribute('height')],
    deferred: img.loading === 'lazy' || img.getAttribute('decoding') === 'async',
    headings: [...section.querySelectorAll('h2, h3, h4')].map((h) => h.tagName),
  };
});

const layout = (page) => page.evaluate(() => {
  const section = document.getElementById('projects');
  const card = section.querySelector('.project-feature').getBoundingClientRect();
  const clipped = [...section.querySelectorAll('*:not(.sr-only)')]
    .filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length;
  const spill = [...section.querySelectorAll('.project-feature *:not(.sr-only)')].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width && (r.right > card.right + 0.5 || r.left < card.left - 0.5 || r.bottom > card.bottom + 0.5);
  }).length;
  const shot = section.querySelector('.project-shot').getBoundingClientRect();
  const info = section.querySelector('.project-summary').getBoundingClientRect();
  // "ROC-AUC" is kept on one line and inside its own metric column.
  const term = section.querySelector('.project-metrics dt .nowrap');
  const column = term.closest('.project-metrics > div').getBoundingClientRect();
  const lines = new Set([...term.getClientRects()].map((r) => Math.round(r.top))).size;
  const termRect = term.getBoundingClientRect();
  return {
    sideBySide: info.left >= shot.right, clipped, spill, overflow: document.documentElement.scrollWidth > innerWidth,
    term: term.textContent, termLines: lines, termInside: termRect.right <= column.right + 0.5 && termRect.left >= column.left - 0.5,
  };
});
// The screenshot sits beside the summary on wide screens and above it from 1000px down.
const SIDE_BY_SIDE = { 1280: true, 1024: true, 768: false, 390: false, 320: false };

for (const lang of ['en', 'el']) {
  test(`featured project section content and layout (${lang})`, { skip: !chromium && 'playwright not installed', timeout: 60000 }, async () => {
    const server = await serve();
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
      await page.goto(`http://localhost:${server.address().port}/${lang === 'el' ? 'el/' : ''}`);
      // The screenshot loads with the page; decode() waits until it can be drawn.
      await page.evaluate(() => document.querySelector('#projects img').decode());
      const got = await read(page);
      const want = EXPECTED[lang];
      const at = got.order.indexOf('projects');
      assert.ok(at > 0, 'projects section exists');
      assert.equal(got.order[at - 1], 'education', 'projects follows Education');
      assert.equal(got.order[at + 1], 'contact', 'projects precedes Contact');
      assert.equal(got.projectSections, 1, 'the old standalone project card is gone');
      assert.equal(got.cards, 1, 'exactly one featured project');
      for (const key of ['label', 'heading', 'intro', 'category', 'title', 'description', 'features', 'metrics', 'disclaimer', 'image', 'alt'])
        assert.deepEqual(got[key], want[key], key);
      assert.deepEqual(got.tags, TAGS, 'technology tags');
      assert.deepEqual(got.buttons, [
        [...want.buttons[0], '', ''],
        [...want.buttons[1], '_blank', 'noopener noreferrer'],
        [...want.release, '_blank', 'noopener noreferrer'],
      ], 'live project and source code buttons, then the release link');
      // The release link is a secondary text link below the buttons, not a third button.
      assert.deepEqual(got.buttonClasses, ['button', 'button button-light', ''], 'two buttons and one plain link');
      assert.equal(got.releaseInActions, false, 'release link sits outside the button row');
      assert.deepEqual(got.imageSize, [1160, 790, '1160', '790'], 'screenshot loads at its declared size');
      assert.equal(got.deferred, false, 'screenshot is neither lazy-loaded nor decoded asynchronously');
      assert.deepEqual(got.headings, ['H2', 'H3'], 'h2 section heading > h3 project title');
      for (const [width, side] of Object.entries(SIDE_BY_SIDE)) {
        await page.setViewportSize({ width: Number(width), height: 900 });
        const l = await layout(page);
        assert.equal(l.sideBySide, side, `${width}px: screenshot ${side ? 'beside' : 'above'} the summary`);
        assert.equal(l.overflow, false, `${width}px: no horizontal page overflow`);
        assert.equal(l.clipped, 0, `${width}px: no clipped text`);
        assert.equal(l.spill, 0, `${width}px: nothing outside the card`);
      }
      // Every width from 320 to 1440px: no overflow, and "ROC-AUC" never splits at its hyphen.
      for (let width = 320; width <= 1440; width += 20) {
        await page.setViewportSize({ width, height: 900 });
        const l = await layout(page);
        assert.equal(l.overflow, false, `${width}px: no horizontal page overflow`);
        assert.equal(l.clipped, 0, `${width}px: no clipped text`);
        assert.equal(l.spill, 0, `${width}px: nothing outside the card`);
        assert.equal(l.term, 'ROC-AUC', 'the protected term is ROC-AUC');
        assert.equal(l.termLines, 1, `${width}px: ROC-AUC stays on one line`);
        assert.equal(l.termInside, true, `${width}px: ROC-AUC stays inside its metric column`);
      }
    } finally {
      await browser.close();
      server.close();
    }
  });
}
