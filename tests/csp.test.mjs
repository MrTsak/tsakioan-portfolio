// Content Security Policy, static checks: every HTML page has a strict CSP and a referrer policy
// before anything that runs or loads; each portfolio page's policy is exactly what tools/csp.mjs
// computes from the page (so no hash is missing, unused or outdated); the Diabetes pages' copied
// policy matches their inline scripts and enforces Trusted Types; and no page or site script uses
// inline event handlers, style attributes, javascript: URLs or HTML-string DOM writes.
// Run: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HAND_WRITTEN, GENERATED, DIABETES, META, policyFor, inlineScripts, inlineStyles, sha256 } from '../tools/csp.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const OWN = [...HAND_WRITTEN, ...GENERATED];
const ALL = [...OWN, ...DIABETES];

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const full = join(dir, e.name);
    return e.isDirectory() ? htmlFiles(full) : e.name.endsWith('.html') ? [relative(ROOT, full).split('\\').join('/')] : [];
  });
}
const directives = (policy) => Object.fromEntries(policy.split(';').map((d) => d.trim().split(/\s+/)).map(([n, ...v]) => [n, v]));

test('every HTML page in the repository is covered by the policy tooling', () => {
  assert.deepEqual(htmlFiles(ROOT).sort(), [...ALL].sort(), 'add new pages to tools/csp.mjs');
});

for (const file of ALL) {
  const html = read(file);

  test(`${file}: CSP and referrer meta tags come right after <meta charset>, before anything that runs or loads`, () => {
    assert.equal((html.match(new RegExp(META.source, 'g')) || []).length, 1, 'exactly one CSP meta tag');
    // The Diabetes pages carry the stricter referrer policy maintained in AI-Data-Analytics: they
    // send no referrer at all. The portfolio pages send other sites only the site's origin.
    const value = DIABETES.includes(file) ? 'no-referrer' : 'strict-origin-when-cross-origin';
    const referrer = new RegExp(`<meta name="referrer" content="${value}"( \\/)?>`, 'g');
    assert.equal((html.match(referrer) || []).length, 1, `exactly one referrer meta tag (${value})`);
    assert.equal((html.match(/<meta name="referrer"/g) || []).length, 1, 'no other referrer meta tag');
    const head = html.slice(0, html.indexOf('</head>'));
    const charset = head.search(/<meta charset="utf-8"/);
    const csp = head.search(META);
    assert.ok(charset !== -1 && charset < csp, 'charset declared before the CSP');
    assert.doesNotMatch(head.slice(charset, csp), /<(?!meta charset)[a-z]/i, 'nothing between charset and CSP');
    for (const tag of ['<script', '<style', '<link', '<img', '<svg', '<iframe', '<object', '<embed', '<base', '<video', '<audio', '<source']) {
      const at = html.indexOf(tag);
      if (at !== -1) assert.ok(csp < at, `CSP comes before the first ${tag}`);
    }
  });

  test(`${file}: no inline event handlers, style attributes, javascript: URLs or unknown inline scripts`, () => {
    assert.doesNotMatch(html, /<[^>]*\son[a-z]+\s*=/i, 'inline event handler');
    assert.doesNotMatch(html, /<[^>]*\sstyle\s*=/i, 'style attribute');
    assert.doesNotMatch(html, /javascript:/i, 'javascript: URL');
    for (const [, attrs] of html.matchAll(/<script\b([^>]*)>/g)) {
      const type = (attrs.match(/\stype="([^"]*)"/) || [])[1];
      assert.ok([undefined, 'module', 'application/ld+json'].includes(type), `unexpected script type ${type}`);
    }
  });

  test(`${file}: policy is strict`, () => {
    const policy = html.match(META)[1];
    assert.doesNotMatch(policy, /'unsafe-|'strict-dynamic'|\*|https?:|data:|blob:|'nonce-/, 'no unsafe keywords, nonces, wildcards or other origins');
    const d = directives(policy);
    for (const [name, value] of Object.entries({ 'default-src': ["'none'"], 'base-uri': ["'none'"], 'object-src': ["'none'"], 'form-action': ["'none'"], 'img-src': ["'self'"], 'font-src': ["'self'"] }))
      assert.deepEqual(d[name], value, name);
    assert.equal(d['script-src'][0], "'self'");
    assert.equal(d['style-src'][0], "'self'");
  });
}

for (const file of OWN) {
  test(`${file}: policy lists exactly the hashes of its inline scripts and styles`, () => {
    const html = read(file);
    const fix = GENERATED.includes(file) ? 'node tools/build-greek.mjs' : 'node tools/csp.mjs';
    assert.equal(html.match(META)[1], policyFor(html), `policy out of date; run ${fix}`);
    assert.equal(directives(policyFor(html))['connect-src'][0], "'none'");
  });
}

for (const file of DIABETES) {
  test(`${file}: copied policy matches its inline scripts and enforces Trusted Types`, () => {
    const html = read(file);
    const d = directives(html.match(META)[1]);
    const listed = d['script-src'].filter((s) => s.startsWith("'sha256-")).sort();
    assert.deepEqual(listed, [...new Set(inlineScripts(html).map(sha256))].sort(), 'script hashes (fix in AI-Data-Analytics, then sync)');
    assert.deepEqual(inlineStyles(html), [], 'no <style> blocks: style-src hashes are for runtime styles only (checked in the browser)');
    assert.deepEqual(d['connect-src'], ["'self'"], 'the page loads its data from the site');
    assert.deepEqual(d['require-trusted-types-for'], ["'script'"]);
    assert.deepEqual(d['trusted-types'], ["'none'"]);
  });
}

test('site scripts do not write HTML strings, evaluate strings or set style attributes', () => {
  const scripts = [
    ...readdirSync(ROOT).filter((f) => f.endsWith('.js')),
    ...readdirSync(join(ROOT, 'projects/diabetes/js')).map((f) => `projects/diabetes/js/${f}`),
  ];
  assert.ok(scripts.length >= 10);
  for (const file of scripts) {
    const src = read(file);
    for (const [re, what] of [
      [/\.(innerHTML|outerHTML)\s*=/, 'innerHTML/outerHTML assignment'],
      [/insertAdjacentHTML|document\.write|createContextualFragment/, 'HTML-string insertion'],
      [/\beval\s*\(|new Function\s*\(|set(Timeout|Interval)\s*\(\s*['"`]/, 'string evaluation'],
      [/setAttribute\(\s*['"]style['"]/, "setAttribute('style')"],
    ]) assert.doesNotMatch(src, re, `${file}: ${what}`);
  }
});
