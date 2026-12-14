#!/usr/bin/env node
// Builds the Greek pages in el/ from the English pages and their Greek text:
//
//   index.html       + translations.js     -> el/index.html
//   network.html     + network-strings.js  -> el/network.html
//   print-test.html  (data-el attributes)  -> el/print-test.html
//
// el/privacy.html is a translation maintained by hand. This script only checks that its
// "last updated" date matches privacy.html, so the two are revised together.
//
//   node tools/build-greek.mjs          write the generated el/ pages
//   node tools/build-greek.mjs --check  exit 1 if any el/ page is out of date
//
// Edit the English pages and the Greek text, then run this script. Do not edit the generated
// el/ pages by hand.
//
// Each generated page gets its own Content Security Policy from tools/csp.mjs, with the hashes of
// the inline scripts and styles left on that page (for example, without the English redirect).
// Needs Node.js 18 or newer and nothing else.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { withPolicy } from "./csp.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const greek = require(join(root, "translations.js"));
const networkStrings = require(join(root, "network-strings.js"));
const site = "https://tsakioan.com/";
const checkOnly = process.argv.includes("--check");

// Pages with a Greek version. Links to them stay relative, so from el/ they open the Greek page.
const localized = new Set([
  "",
  "./",
  "index.html",
  "network.html",
  "print-test.html",
  "privacy.html",
]);

const normalize = (text) => text.replace(/\s+/g, " ").trim();
const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const encodeText = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const encodeAttr = (text) => encodeText(text).replace(/"/g, "&quot;");
const lookup = (text) => greek[normalize(decode(text))];

let failed = false;
const fail = (message) => {
  console.error("build-greek: " + message);
  process.exit(1);
};

function build(file, translateBody) {
  let html = readFileSync(join(root, file), "utf8");
  const replaceOnce = (from, to) => {
    if (html.split(from).length !== 2) fail(`${file}: expected exactly one match for: ${from}`);
    html = html.replace(from, to);
  };
  const setAttr = (selector, attr, value) => {
    const re = new RegExp(`(<[^>]*${selector}[^>]*\\s${attr}=")[^"]*(")`);
    if (!re.test(html)) fail(`${file}: no ${attr} on element matching ${selector}`);
    html = html.replace(re, `$1${encodeAttr(value)}$2`);
  };
  const translateAttr = (selector, attr) => {
    const match = html.match(new RegExp(`<[^>]*${selector}[^>]*\\s${attr}="([^"]*)"`));
    if (!match) return;
    const greekText = lookup(match[1]);
    if (!greekText)
      fail(`translations.js has no entry for (${file}): ${normalize(decode(match[1]))}`);
    setAttr(selector, attr, greekText);
  };
  const greekUrl = site + "el/" + (file === "index.html" ? "" : file);

  // 1. Page language and a note that the file is generated.
  replaceOnce('<html lang="en">', '<html lang="el">');
  replaceOnce(
    "<!doctype html>",
    `<!doctype html>\n<!-- Generated from ${file} by tools/build-greek.mjs. Do not edit by hand. -->`,
  );

  // 2. The redirect to the Greek page only belongs on the English page.
  html = html.replace(/\s*<script id="language-redirect">[\s\S]*?<\/script>/, "");

  // 3. Head: title, description, link preview, canonical URL and locale.
  html = html.replace(/<title>([^<]*)<\/title>/, (whole, title) => {
    const greekTitle = lookup(title);
    if (!greekTitle) fail(`translations.js has no entry for (${file} title): ${decode(title)}`);
    return `<title>${encodeText(greekTitle)}</title>`;
  });
  translateAttr('name="description"', "content");
  translateAttr('property="og:title"', "content");
  translateAttr('property="og:description"', "content");
  translateAttr('property="og:image:alt"', "content");
  setAttr('rel="canonical"', "href", greekUrl);
  setAttr('property="og:url"', "content", greekUrl);
  // The Greek link-preview image keeps the English image's version tag.
  const englishImage = (html.match(/property="og:image" content="([^"]*)"/) || [])[1] || "";
  if (!englishImage.startsWith(site + "og-image.png")) fail(`${file}: unexpected og:image`);
  setAttr('property="og:image"', "content", englishImage.replace("og-image.png", "og-image-el.png"));
  replaceOnce('property="og:locale" content="en_US"', 'property="og:locale" content="el_GR"');
  replaceOnce(
    'property="og:locale:alternate" content="el_GR"',
    'property="og:locale:alternate" content="en_US"',
  );

  // 4. The homepage's board captions are translated in the browser, so load the dictionary.
  if (file === "index.html") {
    const version = (html.match(/language\.js\?v=([^"]+)"/) || [])[1] || "1";
    html = html.replace(
      /(\s*)<script src="language\.js/,
      (_, space) =>
        `${space}<script src="translations.js?v=${version}" defer></script>${space}<script src="language.js`,
    );
    if (!html.includes('src="translations.js')) fail(`${file}: could not add translations.js`);
  }

  // 4b. The homepage's structured data describes the Greek page in Greek. The WebSite and Person
  // keep the same @id values as on the English page, so search engines treat them as one site
  // and one person.
  if (file === "index.html") {
    const greekPerson = {
      "@type": "Person",
      "@id": site + "#person",
      name: "Ιωάννης Τσακαλίδης",
      alternateName: "Ioannis Tsakalidis",
      url: site + "el/",
      jobTitle: "Εκπρόσωπος Τεχνικών Υπηρεσιών",
      worksFor: { "@type": "Organization", name: "CopyPrint E.E." },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Λάρισα",
        addressRegion: "Θεσσαλία",
        addressCountry: "GR",
      },
      knowsAbout: [
        "Τεχνική υποστήριξη",
        "δίκτυα υπολογιστών",
        "επισκευή εκτυπωτών",
        "Xerox",
        "Lexmark",
        "τεχνητή νοημοσύνη",
      ],
      sameAs: ["https://www.linkedin.com/in/tsak/", "https://github.com/MrTsak"],
    };
    const website = {
      "@type": "WebSite",
      "@id": site + "#website",
      url: site,
      name: "tsakioan",
      alternateName: "Ioannis Tsakalidis",
      inLanguage: ["en", "el"],
      publisher: { "@id": site + "#person" },
    };
    const graph = { "@context": "https://schema.org", "@graph": [website, greekPerson] };
    const block = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
    if (!block.test(html)) fail(`${file}: structured data block not found`);
    html = html.replace(
      block,
      () =>
        `<script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n</script>`,
    );
  }

  // 5. Relative links to pages without a Greek version, and assets, point one folder up.
  html = html.replace(/\s(href|src)="([^"]*)"/g, (whole, attr, url) => {
    if (/^(#|\/|[a-z]+:|\.\.\/)/i.test(url)) return whole;
    if (localized.has(url.split(/[?#]/)[0])) return whole;
    return ` ${attr}="../${url}"`;
  });

  // 6a. The homepage CV links (hero and contact) point to the Greek CV on the Greek page, saved
  // under a Greek name.
  if (file === "index.html") {
    const english = 'href="../cv-en.pdf" download="Ioannis-Tsakalidis-CV-English.pdf"';
    if (html.split(english).length !== 3) fail(`${file}: expected two CV links`);
    html = html.replaceAll(english, 'href="../cv-el.pdf" download="Ioannis-Tsakalidis-CV-Greek.pdf"');
  }

  // 6b. The homepage's project link opens the Greek project page.
  if (file === "index.html") {
    if (!html.includes('href="../projects/diabetes/"')) fail(`${file}: project link not found`);
    html = html.replace('href="../projects/diabetes/"', 'href="../projects/diabetes/el/"');
  }

  // 6c. The featured project's screenshot shows the Greek version of the project.
  if (file === "index.html") {
    const image = 'src="../images/diabetes-models-en.webp"';
    if (!html.includes(image)) fail(`${file}: project screenshot not found`);
    html = html.replace(image, 'src="../images/diabetes-models-el.webp"');
  }

  // 6. The language switch points back to the English page.
  const toggle = /<a\s[^>]*?\b(class="language-toggle"|id="language")[^>]*>[\s\S]*?<\/a\s*>/;
  if (!toggle.test(html)) fail(`${file}: no language switch found`);
  html = html.replace(
    toggle,
    (whole, idOrClass) =>
      `<a ${idOrClass} href="../${file === "index.html" ? "" : file}" hreflang="en" lang="en" aria-label="Switch to English">English</a>`,
  );

  // 7. Page text. Script contents are left alone.
  html = html
    .split(/(<script[\s\S]*?<\/script>)/)
    .map((part, i) => (i % 2 === 1 ? part : translateBody(part, file)))
    .join("");

  // 8. Elements emptied by a deliberately empty translation are removed.
  if (file === "index.html") {
    html = html.replace(/\s*<p class="eyebrow"><\/p>/g, "").replace(/\s*<em><\/em>/g, "");
  }

  // 9. The page's Content Security Policy, with the hashes of what is left on the Greek page.
  try {
    html = withPolicy(html, file);
  } catch (e) {
    fail(e.message);
  }

  const outFile = join(root, "el", file);
  if (checkOnly) {
    const current = existsSync(outFile) ? readFileSync(outFile, "utf8") : "";
    if (current !== html) {
      console.error(`build-greek: el/${file} is out of date. Run: node tools/build-greek.mjs`);
      failed = true;
    } else console.log(`el/${file} is up to date.`);
  } else {
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, html);
    console.log(`Wrote el/${file}.`);
  }
}

// index.html: translate text between tags, aria-labels and image alt text with translations.js.
// Inside a <section id="..."> a key written as "#id text" takes priority over the plain key, so
// the same English text can be translated differently in one section (for example the skills
// card "Xerox & Lexmark", while the Experience tag of the same name stays in English).
const untranslated = new Set();
function translateHomepage(part) {
  return part
    .split(/(<section\b[^>]*\sid="[^"]+"[^>]*>[\s\S]*?<\/section>)/)
    .map((chunk) => translateText(chunk, (chunk.match(/^<section\b[^>]*\sid="([^"]+)"/) || [])[1]))
    .join("");
}

// A term that must not break across lines (for example "ROC-AUC", which browsers may split after
// its hyphen) is wrapped in <span class="nowrap">. Its element is translated as a whole, with the
// plain-text key, and the same term is wrapped again in the Greek text, wherever it appears there.
// Only <dt> elements with one such span are supported; anything else fails the build.
function protectNowrap(part, sectionId, kept) {
  if (/class="nowrap"/.test(part.replace(/<dt>[^<]*<span class="nowrap">[^<]+<\/span>[^<]*<\/dt>/g, "")))
    fail('<span class="nowrap"> is only supported once inside a <dt> with no other markup');
  return part.replace(/<dt>([^<]*)<span class="nowrap">([^<]+)<\/span>([^<]*)<\/dt>/g, (whole, before, term, after) => {
    const text = normalize(decode(before + term + after));
    const scoped = sectionId ? greek[`#${sectionId} ${text}`] : undefined;
    const greekText = scoped !== undefined ? scoped : greek[text];
    if (greekText === undefined) fail(`translations.js has no entry for: ${text}`);
    const word = decode(term);
    const at = greekText.indexOf(word);
    if (at < 0 || greekText.indexOf(word, at + 1) >= 0)
      fail(`the Greek text for "${text}" must contain "${word}" exactly once`);
    const html =
      `<dt>${encodeText(greekText.slice(0, at))}<span class="nowrap">${encodeText(word)}</span>` +
      `${encodeText(greekText.slice(at + word.length))}</dt>`;
    kept.push(html);
    return `\u0000${kept.length - 1}\u0000`;
  });
}

function translateText(part, sectionId) {
  const kept = [];
  part = protectNowrap(part, sectionId, kept);
  part = part.replace(/>([^<]+)</g, (whole, text) => {
    const scoped = sectionId ? greek[`#${sectionId} ${normalize(decode(text))}`] : undefined;
    const greekText = scoped !== undefined ? scoped : lookup(text);
    // An empty translation is deliberate: the text is dropped from the Greek page.
    if (greekText !== undefined) {
      const [, lead, trail] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
      return `>${lead}${encodeText(greekText)}${trail}<`;
    }
    if (/[A-Za-z]{2}/.test(decode(text))) untranslated.add(normalize(decode(text)));
    return whole;
  });
  part = part.replace(/\u0000(\d+)\u0000/g, (whole, i) => kept[i]);
  return translateLabels(part);
}

function translateLabels(part) {
  return part.replace(/\s(aria-label|alt)="([^"]*)"/g, (whole, attr, label) => {
    const greekText = lookup(label);
    return greekText ? ` ${attr}="${encodeAttr(greekText)}"` : whole;
  });
}

// network.html: elements with data-t="key" hold network-strings.js text.
function translateNetwork(part, file) {
  part = part.replace(/(data-t="(\w+)"[^>]*>)([^<]*)</g, (whole, open, key, text) => {
    const pair = networkStrings[key];
    if (!pair) fail(`${file}: network-strings.js has no key "${key}"`);
    if (normalize(decode(text)) !== pair[0])
      fail(`${file}: text of data-t="${key}" does not match network-strings.js: "${pair[0]}"`);
    const [, lead, trail] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
    return `${open}${lead}${encodeText(pair[1])}${trail}<`;
  });
  return translateLabels(part);
}

// print-test.html: each element carries its English and Greek text in data-en and data-el.
function translateTestSheet(part, file) {
  let translated = 0;
  part = part.replace(
    /(<(\w+)\b[^>]*\sdata-en="([^"]*)"[^>]*\sdata-el="([^"]*)"[^>]*>)([^<]*)(<\/\2\s*>)/g,
    (whole, open, tag, en, el, text, close) => {
      if (normalize(decode(text)) !== normalize(decode(en)))
        fail(`${file}: element text does not match its data-en: "${normalize(decode(en))}"`);
      translated++;
      const [, lead, trail] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
      return `${open}${lead}${el}${trail}${close}`;
    },
  );
  const withGreek = (part.match(/\sdata-el="/g) || []).length;
  if (translated !== withGreek)
    fail(`${file}: ${withGreek - translated} data-el element(s) could not be translated`);
  return translateLabels(part);
}

build("index.html", translateHomepage);
build("network.html", translateNetwork);
build("print-test.html", translateTestSheet);

// The privacy policy is translated by hand; make sure both versions carry the same revision date.
const months = {
  January: "Ιανουαρίου",
  February: "Φεβρουαρίου",
  March: "Μαρτίου",
  April: "Απριλίου",
  May: "Μαΐου",
  June: "Ιουνίου",
  July: "Ιουλίου",
  August: "Αυγούστου",
  September: "Σεπτεμβρίου",
  October: "Οκτωβρίου",
  November: "Νοεμβρίου",
  December: "Δεκεμβρίου",
};
const dateOf = (file) =>
  (readFileSync(join(root, file), "utf8").match(/class="date">[^<]*?(\d{1,2} \S+ \d{4})</) ||
    [])[1];
const englishDate = dateOf("privacy.html");
const greekDate = dateOf("el/privacy.html");
const [day, month, year] = (englishDate || "").split(" ");
if (!englishDate || !greekDate || greekDate !== `${day} ${months[month]} ${year}`) {
  console.error(
    `build-greek: privacy.html is dated "${englishDate}" but el/privacy.html is dated "${greekDate}". ` +
      "Update the Greek translation and its date.",
  );
  failed = true;
} else console.log("el/privacy.html has the same date as privacy.html.");

if (failed) process.exit(1);
if (!checkOnly && untranslated.size) {
  console.log("\nHomepage text kept in English (add to translations.js if it should be Greek):");
  for (const text of untranslated) console.log("  " + text);
}
