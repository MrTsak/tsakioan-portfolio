# tsakioan.com

Source of [tsakioan.com](https://tsakioan.com), the personal website of Ioannis Tsakalidis, a computer and network technician based in Larissa, Greece, who is studying Artificial Intelligence. The site is available in English and Greek.

It is a static site served by GitHub Pages: plain HTML, CSS and JavaScript, with no framework, database, API keys or paid services. Fonts (DM Sans and Manrope) are self-hosted, so pages make no third-party requests. The only tooling is a small Node.js script that generates the Greek pages, and browser tests that run in GitHub Actions.

## What's on the site

| Page | English | Greek | What it is |
| --- | --- | --- | --- |
| Homepage | [`/`](https://tsakioan.com/) | [`/el/`](https://tsakioan.com/el/) | Background, experience, useful tools and contact details, with an interactive circuit board and CV downloads. |
| IP & subnet calculator | [`/network.html`](https://tsakioan.com/network.html) | [`/el/network.html`](https://tsakioan.com/el/network.html) | Calculates network details and checks whether two addresses share a subnet, entirely in the browser. |
| Printer test sheet | [`/print-test.html`](https://tsakioan.com/print-test.html) | [`/el/print-test.html`](https://tsakioan.com/el/print-test.html) | A printable page, with PDF versions, for a quick visual check of a printer. |
| Diabetes Prediction & Data Analytics | [`/projects/diabetes/`](https://tsakioan.com/projects/diabetes/) | [`/projects/diabetes/el/`](https://tsakioan.com/projects/diabetes/el/) | A data analysis and machine learning project, published from its own repository (see below). |
| Privacy policy | [`/privacy.html`](https://tsakioan.com/privacy.html) | [`/el/privacy.html`](https://tsakioan.com/el/privacy.html) | How the site handles personal information. |

The professional background is based on the owner's LinkedIn profile. The site contains no fabricated projects, clients, testimonials or performance metrics.

## Repository layout

| Path | Contents |
| --- | --- |
| `index.html`, `style.css`, `board.js` | Homepage, shared styles, and the interactive circuit board. |
| `language.js` | Remembers the visitor's language, keeps the current homepage section when the visitor switches language, and translates the board captions on the Greek homepage. |
| `nav.js` | Homepage header: marks the section in view in the navigation, keeps section links clear of the sticky header, opens and closes the menu on narrow screens, and turns on smooth scrolling once the page has loaded. |
| `translations.js` | Greek text for the homepage, and the titles and link-preview text of the generated pages. |
| `network.html`, `network.js`, `network-core.js`, `network-strings.js` | IP & subnet calculator: page, interface, calculations, and English/Greek strings. |
| `print-test.html`, `printer-test-*.pdf` | Printer test sheet and its PDF versions. |
| `privacy.html`, `404.html` | Privacy policy and the page-not-found page. |
| `el/` | Greek pages. All are generated except `el/privacy.html`; see [Greek pages](#greek-pages). |
| `projects/diabetes/` | Published copy of the Diabetes Prediction & Data Analytics project; see [Diabetes Prediction & Data Analytics project](#diabetes-prediction--data-analytics-project). |
| `cv-en.pdf`, `cv-el.pdf` | CV downloads. |
| `fonts/` | Self-hosted DM Sans and Manrope fonts with their licences. |
| `og-image.png`, `og-image-el.png`, `favicon.svg` | Link-preview images (1200×630) and browser icon. |
| `images/` | Featured-project preview images composed of application panels, showing model evaluation metrics and ROC curves for all three predictive models. |
| `sitemap.xml`, `robots.txt`, `CNAME`, `.nojekyll` | Search engine and GitHub Pages configuration. |
| `tools/build-greek.mjs` | Generates the Greek pages. |
| `tools/csp.mjs` | Computes each page's Content Security Policy; see [Security policies](#security-policies). |
| `tests/`, `.github/workflows/` | Browser tests and GitHub Actions checks. |

## Preview locally

Run `python -m http.server 8766` in this directory and open http://localhost:8766.

## Greek pages

The Greek pages live in `el/`. Most are **generated** from the English pages by `tools/build-greek.mjs`, so do not edit them by hand:

| English page | Greek text comes from | Greek page |
| --- | --- | --- |
| `index.html` | `translations.js` | `el/index.html` |
| `network.html` | `network-strings.js` (each key is `[English, Greek]`; elements use `data-t="key"`) | `el/network.html` |
| `print-test.html` | the `data-en` / `data-el` attributes on each element | `el/print-test.html` |

`translations.js` maps English text to Greek. Each key is the exact English text of one element (a text node, `aria-label`, image `alt` text or metadata value), with line breaks and repeated spaces collapsed; parts of longer text are not translated. It holds:

- the homepage's text, `aria-label`s and image `alt` text;
- the title, description and link-preview text of all three generated pages;
- the circuit board captions that `board.js` writes while the page is open. The Greek homepage loads `translations.js` for these, and `language.js` looks them up. The board's simulation text and component links are kept in `board.js` itself, in both languages.

Inside a homepage section with an `id`, a key written as `#id text` (for example `"#skills Xerox & Lexmark"`) is used before the plain key, so the same English text can be translated differently in that section only. An empty Greek value removes that text from the Greek page on purpose. When English text is removed from the site, remove its entry too, so the file only holds text that is still in use.

The build also sets the Greek page's language, canonical URL, `hreflang` and `og:locale` values and Greek link-preview image (`og-image-el.png`), rewrites the structured data in Greek, removes the English page's language redirect, and points the homepage's CV and project links, and the featured project's screenshot, to their Greek versions.

`el/privacy.html` is the exception: the Greek privacy policy is a translation **maintained by hand**. When you change `privacy.html`, update `el/privacy.html` to match and give both the same *Last updated* date; the build and the GitHub check fail if the dates differ.

To change a page:

1. Edit the English page and its Greek text (for the privacy policy, both pages).
2. Run `node tools/build-greek.mjs` (Node.js 18 or newer, no packages needed). It rewrites the generated `el/` pages and lists homepage text it left in English; brand names, board labels and contact details are expected in that list. It stops with an error if a title or description has no Greek entry, or if text in `network.html` or `print-test.html` no longer matches its source.
3. Commit the English page, the Greek text and the rebuilt `el/` pages together. The *Greek pages up to date* check runs `node tools/build-greek.mjs --check` and fails if a generated page is out of date.

The build gives each generated page its own [Content Security Policy](#security-policies), computed from the page it writes. If you changed an inline script or `<style>` block on an English page, also run `node tools/csp.mjs` for the hand-written pages.

Each page and its Greek version link to each other with `hreflang`, and `sitemap.xml` lists both. The language button switches between them and keeps the current section. The site remembers the last language viewed, so a visitor who last viewed Greek is sent to the Greek version of an English URL; old `?lang=el` links still open the Greek page.

## Tests and checks

Two GitHub Actions workflows run on every push and pull request:

| Workflow | File | What it checks |
| --- | --- | --- |
| Greek pages up to date | `.github/workflows/greek-page.yml` | Runs `node tools/build-greek.mjs --check` and `node tools/csp.mjs --check` on Node.js 24: the generated Greek pages match their sources, both privacy policies have the same date, and every page's Content Security Policy is up to date. |
| Browser tests | `.github/workflows/browser-tests.yml` | Installs Playwright 1.63.0 with Chromium, Firefox and WebKit, then runs the tests in `tests/` with `REQUIRE_BROWSER=1` and `REQUIRE_ALL_BROWSERS=1`. |

The browser tests serve the site from a local web server and drive Chromium (the security policy tests also drive Firefox and WebKit):

- `tests/board-links.test.mjs` (English and Greek): each circuit board component shows only its own link (printer test sheet, calculator or Diabetes project), including after the simulations run. No other board link can be seen, focused or reached by screen readers, and each link's target file exists.
- `tests/projects.test.mjs` (English and Greek): the Featured project section sits between Education and Contact and holds exactly one project, with the agreed text, metrics (96,128 cleaned records, 0.975 highest test-set ROC-AUC, 3 models), technology tags and disclaimer. It also checks that the screenshot and its `alt` text match the page language and load at their declared size, that the buttons open the project page for that language and the source code on GitHub (in a new tab), the heading structure, and, at 1280, 1024, 768, 390 and 320px, whether the screenshot sits beside or above the summary and that nothing is clipped or overflows.
- `tests/technical-skills.test.mjs` (English and Greek): the Technical skills section sits between Experience and Useful tools and has two groups of four cards with the agreed skills under the agreed categories (PowerShell under professional experience; Python, JavaScript, Docker, VMware and Hyper-V under development and learning). It also checks the heading structure, that the icons are hidden from screen readers and that the cards hold no links or buttons, and, at 1280, 1024, 768, 390 and 320px, the number of cards per row and that no text is clipped or overflows.
- `tests/education.test.mjs` (English and Greek): the Education and qualifications section sits between Useful tools and the Featured project section, with the agreed text for the university card, its eight modules, the three vocational qualifications (no EQF level on the IEK card) and the five professional-development entries. It also checks the heading structure, that the icons are hidden from screen readers, that the section holds no links or buttons, and, at 1280, 1024, 768, 390 and 320px, the number of card rows and that no text is clipped or overflows.
- `tests/navigation.test.mjs` (English and Greek): the header holds the seven section links in page order and stays at the top of the screen; each link marks its section as current and leaves the heading visible below the header. Links that open straight at a section (for example `/#skills`) must land exactly below the header at 1440, 1280, 1024, 768, 390 and 320px, with an empty and a warm cache, and again with fonts, images, styles and scripts delayed as on a slow connection; Back and Forward return to the previous and next sections. At the same widths it checks that the menu button appears only at 1100px and below, that the menu opens and closes with the mouse and keyboard (Escape, choosing a link, clicking outside), its accessible name and `aria-expanded`, visible focus, that choosing a link moves focus to that section, and no horizontal overflow; on short screens and phones held sideways the open menu scrolls inside itself so every link can be reached. It also checks that switching language keeps the current section, that the hero and contact CV links open the PDF for the page language, that smooth scrolling starts only once the page has loaded, and that it is turned off when reduced motion is requested.
- `tests/calculator-language.test.mjs`: switching language keeps the calculator's entered values and result, stale or misdirected hand-overs are ignored, and the calculator still works when `sessionStorage` is unavailable.
- `tests/csp.test.mjs` (no browser needed): every HTML page in the repository is known to `tools/csp.mjs`, has one Content Security Policy and one referrer policy directly after `<meta charset>` and before anything that runs or loads, and has a strict policy. Each portfolio page's policy must equal what `tools/csp.mjs` computes from the page, so a missing, unused or outdated hash fails. The Diabetes pages' policy must match their inline scripts and enforce Trusted Types. No page may use inline event handlers, `style` attributes, `javascript:` URLs or unknown inline script types, and no site script may use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function` or `setAttribute('style', …)`.
- `tests/csp-browser.test.mjs` (Chromium, Firefox and WebKit): every page in both languages is used with zero CSP violations and no page errors: the circuit board (power, components and both simulations), the narrow-screen menu, the four CV downloads and their file names, homepage and calculator language switching, the calculator, the printer test sheets and their PDFs, the privacy pages, the 404 page in each language and the Diabetes project (charts, tooltips, predictor, metrics, legends and theme switch). On the Diabetes pages, the runtime `<style>` hashes must equal the policy's style hashes. Every page is also loaded at 1440, 1280, 1024, 768, 390 and 320px with zero violations and no horizontal scroll. Negative tests inject markup into each kind of page and check that inline scripts, `onclick` handlers, `style` attributes, scripts, stylesheets and images from another origin and `fetch` requests are blocked. Firefox and WebKit are skipped when not installed, unless `REQUIRE_ALL_BROWSERS=1` is set.

To run them locally, with Playwright installed where Node.js can find it:

```bash
REQUIRE_BROWSER=1 node --test tests/*.test.mjs
```

Without Playwright, the tests are skipped unless `REQUIRE_BROWSER=1` is set, in which case they fail. Set `PLAYWRIGHT_PATH` to use a Playwright installation outside the usual module path. To run the security policy tests in Firefox and WebKit too, install them with `npx playwright install firefox webkit`.

GitHub Pages publishes the `main` branch with its own *pages build and deployment* workflow, which is managed by GitHub rather than this repository.

## Diabetes Prediction & Data Analytics project

`projects/diabetes/` is the published web version of the Diabetes Prediction & Data Analytics project. Its source, analysis code and tests live in [MrTsak/AI-Data-Analytics](https://github.com/MrTsak/AI-Data-Analytics), where the web version is the `web/` folder on the `master` branch. That repository is where the project is developed and tested, including its own Greek page; this folder is a copy, updated by hand.

The copy differs from `web/` in exactly two ways:

- `projects/diabetes/LICENSE` exists only here. It is the project's MIT licence, copied unchanged from that repository's root. Keep it.
- `web/data/parity.json` is left out on purpose. It is a test fixture: the project's export script writes it and its browser-parity test reads it, but the web pages never load it.

To update the copy after a change has been merged into AI-Data-Analytics:

1. Check that the change passed that repository's tests.
2. Fetch the latest `master` into a local clone of AI-Data-Analytics (`git -C ../AI-Data-Analytics fetch origin`). These steps assume the clone sits next to this repository as `../AI-Data-Analytics` and that its working copy matches `origin/master` for the comparison in step 5.
3. From the root of this repository, make sure the working tree is clean. This command must print nothing; if it lists any files, commit or stash them first, so the sync cannot mix with other work:

   ```bash
   git status --porcelain
   ```

   Then remove the current copy except its `LICENSE`:

   ```bash
   git rm -r -q -- projects/diabetes ':(exclude)projects/diabetes/LICENSE'
   ```

4. Extract the committed `web/` folder from AI-Data-Analytics, without `parity.json`, then stage it. Files deleted upstream stay deleted, and local changes in the other clone are not copied:

   ```bash
   git -C ../AI-Data-Analytics archive origin/master web | tar -x -C projects/diabetes --strip-components=1 --exclude web/data/parity.json
   ```

   ```bash
   git add projects/diabetes
   ```

   If the project's `LICENSE` changed in AI-Data-Analytics, copy it over as well, so it stays identical to that repository's root licence:

   ```bash
   cp ../AI-Data-Analytics/LICENSE projects/diabetes/LICENSE && git add projects/diabetes/LICENSE
   ```

   If the extraction prints any error (for example `not a valid object name` or `does not look like a tar archive`), stop: do not run `git add` or commit. First restore the previous project files exactly as last committed, and remove any partly extracted files. Both commands only touch `projects/diabetes`, so changes elsewhere are kept:

   ```bash
   git restore --source=HEAD --staged --worktree -- projects/diabetes
   ```

   ```bash
   git clean -fd -- projects/diabetes
   ```

   Check that `git status --porcelain` prints nothing again, fix the cause (usually a missing fetch or a wrong path to the clone), and retry from step 3.

5. Compare the two folders. The output must list only `LICENSE` and `parity.json`:

   ```bash
   diff -rq ../AI-Data-Analytics/web projects/diabetes
   ```

6. Run `node tools/csp.mjs --check` and the tests. The project's pages carry their own Content Security Policy, maintained in AI-Data-Analytics (see [Security policies](#security-policies)); if a check fails, fix it there and sync again, never in this copy.
7. Preview `/projects/diabetes/` and `/projects/diabetes/el/` locally, then commit, naming the AI-Data-Analytics commit you copied in the message.

Nothing checks automatically that this copy is up to date, so repeat the comparison in step 5 whenever the project changes. The homepage, the circuit board, `404.html` and `sitemap.xml` link to the project pages; if their address changes, update those links too.

## Security policies

### What is in place

GitHub Pages cannot send custom HTTP headers, so every page carries its security policies as `<meta>` tags, directly after `<meta charset>` and before any script, style, link, image or other element that runs or loads something:

```html
<meta http-equiv="Content-Security-Policy" content="…">
<meta name="referrer" content="strict-origin-when-cross-origin">
```

The referrer policy sends other sites only the site's origin (`https://tsakioan.com/`), never the page address, and sends nothing to plain-HTTP sites.

The portfolio uses a `strict-origin-when-cross-origin` referrer policy, while the Diabetes Prediction & Data Analytics application uses the stricter `no-referrer` policy.

The Content Security Policy of the portfolio pages is:

```text
default-src 'none'; script-src 'self' <hashes>; style-src 'self' <hashes>; img-src 'self'; font-src 'self';
connect-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'
```

- Everything the pages use comes from this site. Nothing is loaded from another origin, which also enforces the [privacy policy](privacy.html)'s statement that pages load no content from third-party servers.
- The only inline code that runs is the page's own inline `<script>` and `<style>` blocks, each allowed by its SHA-256 hash. `'unsafe-inline'`, `'unsafe-eval'`, nonces and wildcards are not used. Inline `style="…"` attributes and `on…=` handlers are blocked; scripts set styles through `element.style`, which the policy allows.
- Scripts make no requests (`connect-src 'none'`), forms are never submitted anywhere (the calculator works in the page), and `<base>`, plugins and frames are blocked.
- JSON-LD (`<script type="application/ld+json">`) is data, not code, so it needs no hash.

The Diabetes project pages use the policy maintained in AI-Data-Analytics. It differs in three ways: `connect-src 'self'`, because the page loads its data files; a `style-src` hash for the stylesheet that Observable Plot adds when it draws a chart; and Trusted Types (`require-trusted-types-for 'script'; trusted-types 'none'`), which blocks `innerHTML` and similar HTML-string writes. Trusted Types is enforced in Chrome and Edge 83+, Firefox 148+ and Safari 26+. Older browsers ignore those two directives and still apply the rest; the project does not use the Trusted Types API, so it works the same in all of them.

### Updating inline scripts and styles

Any change to an inline `<script>` or `<style>` block, even a space, changes its hash, and the browser then blocks it. Prefer putting code in the `.js` files and styles in `style.css`, which need no hash. When an inline block must change:

1. Edit the English page (or `404.html` or `el/privacy.html`).
2. Run `node tools/csp.mjs`. It recomputes the policy of the hand-written pages from their content.
3. Run `node tools/build-greek.mjs`. It writes the generated Greek pages with their own policies.
4. Run `node tools/csp.mjs --check` and the tests. The *Greek pages up to date* check runs `--check` and fails if any policy is out of date.

Never edit a hash by hand. Do not add `style="…"` attributes, `on…=` handlers, `javascript:` links, `innerHTML` or other HTML-string writes, `eval` or `new Function`; the tests reject them and the browser would block them. A new HTML page needs the two meta tags after `<meta charset>` and an entry in `tools/csp.mjs`; the tests fail until it has both.

The Diabetes pages are not written by `tools/csp.mjs`: change their policy in AI-Data-Analytics, then [sync the copy](#diabetes-prediction--data-analytics-project). Their `style-src` hash belongs to the runtime stylesheet of the vendored Observable Plot 0.6.16. If Plot is upgraded there, its tests report the new hash, and here `tests/csp-browser.test.mjs` fails if a runtime `<style>` on those pages does not match the policy.

### What meta tags cannot do

| Protection | Status |
| --- | --- |
| Content Security Policy | In place, as a meta tag. A meta-tag policy cannot use `frame-ancestors`, `report-uri`/`report-to` or `sandbox`. |
| Referrer-Policy | In place, as a meta tag. |
| Strict-Transport-Security (HSTS) | Not possible: HTTP header only, and GitHub Pages does not send it for custom domains. *Enforce HTTPS* still redirects every `http://` request to `https://`. |
| Protection against framing (`X-Frame-Options` or `frame-ancestors`) | Not possible: header only. The site has no sign-in or actions that framing could abuse. |
| X-Content-Type-Options | Not possible: header only. GitHub Pages sets content types from file extensions. |
| Permissions-Policy | Not possible: header only. The site uses no camera, microphone, location or similar features. |
| Violation reports | Not possible: reporting needs a header and a report endpoint. |

Because of this, **SecurityHeaders.com will keep reporting F**: it grades only the HTTP response headers, which GitHub Pages controls, and does not read meta tags. Browsers still enforce the meta-tag policies.

**The SSL Labs B rating cannot be fixed in this repository.** The TLS configuration (protocols, cipher suites and the Forward Secrecy support that caps the grade) belongs to GitHub Pages' servers, not to any file here, the Pages settings or the DNS records at Porkbun. Raising the grade or adding the header-only protections above would need a different host, or a proxy or CDN in front of GitHub Pages that can set headers and TLS options.

## CV downloads

`cv-en.pdf` and `cv-el.pdf` are the CV downloads on the English and Greek homepages. They are one-page public copies of the owner's CVs, kept as Word documents outside this repository. The phone number and personal email address are replaced by info@tsakioan.com.

The current PDFs were converted from the Word documents with LibreOffice and embed the Carlito font, which LibreOffice substitutes for Word's Calibri font (the two have identical character widths). A PDF exported from Word itself embeds Calibri instead. Either is fine; check that the PDF stays on one page, and use `pdffonts` to see which fonts it embeds.

To update a CV:

1. Edit the Word document.
2. Export it as PDF.
3. Check it has no phone number or personal email address.
4. Save it as `cv-en.pdf` or `cv-el.pdf`.
5. The CV links on the homepages have no version tag, so visitors may see the previous CV for up to 10 minutes (see [Cache-busting](#cache-busting)). If you add a tag, add it to both links on `index.html`, update the CV links that `tools/build-greek.mjs` and `tests/navigation.test.mjs` look for, then rebuild the Greek pages.

## Page not found

`404.html` is the page GitHub Pages shows for any missing address. GitHub serves it at the missing address itself (for example `/el/old/page`), so its links and assets use paths from the site root (`/style.css`). It holds an English and a Greek version and shows Greek for missing addresses under `/el/` or for visitors who last viewed Greek pages; without JavaScript both versions are shown. It is marked `noindex` and is not in the sitemap. If you add a page, add it to the links on `404.html` too.

## Cache-busting

GitHub Pages lets browsers cache files for 10 minutes. To make a change show at once, pages load scripts, styles, the favicon and the printer test PDFs with a version tag such as `style.css?v=20261124a`: the date of the change, plus a letter for a further change on the same day. Each file has its own tag, so tags differ between files: for example, `network.js` uses `20261126a` while `network-core.js` uses `20261124a`, and the printer test PDFs use `?v=3`.

When you change a file and want visitors to get it immediately, change its tag everywhere that file is loaded:

- in the English pages (`index.html`, `network.html`, `print-test.html`, `privacy.html`, `404.html`) and in `el/privacy.html`, by hand;
- in the other `el/` pages, by running `node tools/build-greek.mjs`, which copies the tags from the English pages. The Greek homepage's `translations.js` takes the same tag as `language.js` on `index.html`, so change that tag when you change `translations.js`.

`projects/diabetes/` does not use these tags on its scripts and styles; its files follow the AI-Data-Analytics repository, whose pages give their link-preview image its own `?v=`. The link-preview images `og-image.png` and `og-image-el.png` share one tag, set on the `og:image` address of each English page and in `el/privacy.html`; the build copies it to the other Greek pages. Change it when either image changes, so that networks such as LinkedIn fetch the new preview instead of a cached one (a network may still keep an old preview for a while).

## Hosting and domain

The site is hosted on GitHub Pages from the root of the `main` branch (Settings > Pages > Deploy from a branch). `.nojekyll` makes GitHub publish the files as they are.

`tsakioan.com` is set in Settings > Pages > Custom domain, which also writes the `CNAME` file. At the registrar, point the apex domain to GitHub Pages' documented A records and make `www` a CNAME to `mrtsak.github.io`, with no conflicting parking records. Keep *Enforce HTTPS* on in Settings > Pages. A new custom domain should first be verified with the TXT record GitHub provides under your account Settings > Pages. For the current records and steps, see GitHub's guide to [managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

The domain registration is billed by the registrar. GitHub Pages hosting for this public repository is free under its current plan. Email inbox hosting is separate and not needed for the website.

## Copyright and licences

© 2026 Ioannis Tsakalidis. All rights reserved. See [`LICENSE`](LICENSE).

To the extent protected by applicable law, the original code, design, text, images and documents in this repository, including the CV and printer test sheet PDFs, may not be copied or reused without permission. The following are excluded and keep their own licences and copyright:

- `projects/diabetes/` is the published web version of the Diabetes Prediction & Data Analytics project, released under the MIT License. See [`projects/diabetes/LICENSE`](projects/diabetes/LICENSE), copied unchanged from [AI-Data-Analytics](https://github.com/MrTsak/AI-Data-Analytics/blob/master/LICENSE). The project is synced from that repository's `web/` folder, which does not contain the licence, so keep `projects/diabetes/LICENSE` when syncing.
- DM Sans and Manrope fonts (`fonts/`, `projects/diabetes/vendor/fonts/`): SIL Open Font License 1.1; see the `*-OFL.txt` files beside them.
- D3 7.9.0 and Observable Plot 0.6.16 (`projects/diabetes/vendor/`): ISC License; see `d3-LICENSE` and `plot-LICENSE` there.

The Diabetes project's results are derived from the "Diabetes prediction dataset" by Mohammed Mustafa (iammustafatz) on Kaggle, whose licence reads "Data files © Original Authors". The dataset is not included in this repository, and no ownership of it is claimed. Product, company and service names belong to their respective owners.

Nothing here limits uses permitted by applicable law or the rights GitHub's Terms of Service give other users of this public repository, such as viewing and forking it. Permission requests: info@tsakioan.com
