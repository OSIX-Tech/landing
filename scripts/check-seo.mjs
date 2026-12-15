#!/usr/bin/env node
// SEO guard. Run after `astro build` (part of `pnpm check`).
//
// Search engines and AI answer engines find and cite OSIX through a small set of things:
// the URLs, the H1s and first paragraphs, named client proof with measured figures,
// the structured data and the internal links. The site can be redesigned freely, but
// none of those may change without SEO agreeing first (rules in AGENTS.md, "Protected
// for SEO"). This script snapshots them from dist/ into seo-baseline.json and fails when
// the build no longer matches.
//
//   node scripts/check-seo.mjs             compare dist/ with the baseline (default)
//   node scripts/check-seo.mjs --add-new   add pages that are not in the baseline yet,
//                                          leaving every protected entry as it was
//   node scripts/check-seo.mjs --update    accept every change: only after SEO agreed it
//
// The diff of seo-baseline.json in a pull request is exactly what SEO has to review.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASELINE = path.resolve('seo-baseline.json');
const SITE = 'https://osix.tech';
const mode = process.argv.includes('--update') ? 'update' : process.argv.includes('--add-new') ? 'add-new' : 'check';

/** Comparison guides: their table, sections and provider titles are protected too. */
const COMPARISON = /^\/guias\/mejores-[^/]+\/$/;
/** Clients whose named, measured results are what answer engines cite. */
const PROOF_CLIENTS = /\b(Roydisa|ICIGA|TAKE)\b/;
/** Files that structured data and social previews point to. */
const REQUIRED_FILES = ['sitemap.xml', 'brand-logo-512.png', 'og-image.png'];
const LANG_PREFIX = /^\/(en|es|gl|pt|fr|de|it|ca|eu)\//;

// ---------------------------------------------------------------- HTML helpers

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z0-9]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });

const BLOCK = /^(p|div|li|ul|ol|h[1-6]|td|th|tr|table|thead|tbody|br|hr|section|article|header|footer|nav|main|aside|figure|figcaption|blockquote|details|summary|dl|dt|dd)$/i;

/** Visible text, one line per block: no scripts, styles or SVG; inline tags glue. */
function blocks(html) {
  return decode(
    html
      .replace(/<(script|style|template|noscript|svg)[\s\S]*?<\/\1>/gi, '')
      .replace(/<\/?([a-z0-9]+)[^>]*>/gi, (_, tag) => (BLOCK.test(tag) ? '\n' : '')),
  )
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}
const text = (html) => blocks(html).join(' ');

const first = (html, re) => html.match(re)?.[1];
const routeOf = (file) => '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');

function jsonLdNodes(html) {
  const nodes = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const roots = Array.isArray(data) ? data : data['@graph'] ?? [data];
      nodes.push(...roots);
    } catch {
      /* check-dist reports invalid JSON-LD */
    }
  }
  return nodes;
}

function collectTypes(value, out = new Set()) {
  if (Array.isArray(value)) value.forEach((v) => collectTypes(v, out));
  else if (value && typeof value === 'object') {
    const t = value['@type'];
    if (t) (Array.isArray(t) ? t : [t]).forEach((x) => out.add(x));
    Object.values(value).forEach((v) => collectTypes(v, out));
  }
  return out;
}

function collectSiteUrls(value, out = new Set()) {
  if (typeof value === 'string') {
    if (value.startsWith(SITE)) out.add(value);
  } else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectSiteUrls(v, out));
  return out;
}

function resolves(urlPath) {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  const target = path.join(DIST, clean);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  return fs.existsSync(path.join(target, 'index.html'));
}

/** Sentences that name a client and carry a figure. */
function proofSentences(main) {
  return blocks(main)
    .flatMap((block) => block.split(/(?<=[.!?])\s+(?=[¿¡"«(A-ZÁÉÍÓÚÑ])/))
    .map((s) => s.trim())
    .filter((s) => PROOF_CLIENTS.test(s) && /\d/.test(s) && s.length < 600);
}

/** Internal links to services, cases and guides inside <main>, with their visible text. */
function contentLinks(main) {
  const links = new Map();
  for (const m of main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    let href = decode(first(m[1], /href="([^"]+)"/) ?? '');
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/';
    href = href.split('#')[0];
    if (!/^\/(guias|casos|servicios)\/([^/]+\/)?$/.test(href)) continue;
    const label = text(m[2]) || decode(first(m[1], /aria-label="([^"]+)"/) ?? '');
    if (!links.has(href) || (!links.get(href) && label)) links.set(href, label);
  }
  return links;
}

// ---------------------------------------------------------------- snapshot of dist/

if (!fs.existsSync(path.join(DIST, 'sitemap.xml'))) {
  console.error('check-seo: dist/sitemap.xml not found. Run `pnpm build` first.');
  process.exit(1);
}

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '') || '/');

const pages = {};
const mainTexts = {};
const crossProblems = [];
const cross = (route, msg) => crossProblems.push(`${route}: ${msg}`);

for (const route of urls) {
  const file = path.join(DIST, route, 'index.html');
  if (!fs.existsSync(file)) continue; // reported against the baseline below
  const html = fs.readFileSync(file, 'utf8');
  const main = first(html, /(<main[\s\S]*?<\/main>)/) ?? '';
  const mainText = text(main);
  mainTexts[route] = mainText;
  const nodes = jsonLdNodes(html);
  const page = {
    h1: text(first(html, /<h1[^>]*>([\s\S]*?)<\/h1>/) ?? ''),
    title: text(first(html, /<title>([\s\S]*?)<\/title>/) ?? ''),
    description: decode(first(html, /<meta name="description" content="([^"]*)"/) ?? ''),
  };

  // First paragraph of the pages answer engines quote.
  const lead = [];
  if (route === '/') {
    lead.push(text(first(html, /<p class="subtitle"[^>]*>([\s\S]*?)<\/p>/) ?? ''));
    lead.push(text(first(html, /<p class="proof"[^>]*>([\s\S]*?)<\/p>/) ?? ''));
  } else if (route.startsWith('/servicios/') && route !== '/servicios/') {
    lead.push(text(first(html, /<p class="svc-tagline[^"]*"[^>]*>([\s\S]*?)<\/p>/) ?? ''));
    lead.push(text(first(html, /<p class="svc-description[^"]*"[^>]*>([\s\S]*?)<\/p>/) ?? ''));
  } else if (route.startsWith('/guias/') && route !== '/guias/') {
    const body = html.slice(html.indexOf('doc-body'));
    lead.push(text(first(body, /<p>([\s\S]*?)<\/p>/) ?? ''));
  } else if (route.startsWith('/casos/') && route !== '/casos/') {
    lead.push(text(first(html, /<p class="doc-subtitle"[^>]*>([\s\S]*?)<\/p>/) ?? ''));
  }
  if (lead.some(Boolean)) page.lead = lead.filter(Boolean);

  if (COMPARISON.test(route)) {
    page.sections = [...main.matchAll(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => `h${m[1]} ${text(m[2])}`);
    const at = main.search(/<h2[^>]*>\s*Comparativa rápida\s*<\/h2>/);
    const table = at >= 0 ? first(main.slice(at), /(<table[\s\S]*?<\/table>)/) : null;
    page.comparisonTable = table ? text(table) : '';
  }

  const proof = proofSentences(main);
  if (proof.length) page.proof = [...new Set(proof)];

  const links = contentLinks(main);
  if (links.size) page.links = [...links.keys()].sort();
  for (const [href, label] of links) if (!label) cross(route, `link to ${href} has no descriptive text`);

  page.jsonld = [...collectTypes(nodes)].sort();

  if (route === '/') {
    const org = nodes.find((n) => [].concat(n['@type']).includes('Organization')) ?? {};
    page.organization = {
      name: org.name,
      legalName: org.legalName,
      locality: org.address?.addressLocality,
      region: org.address?.addressRegion,
      areaServed: (org.areaServed ?? []).map((a) => a.name),
      logo: org.logo?.url,
      image: org.image,
      sameAs: org.sameAs ?? [],
      founders: (org.founder ?? []).map((f) => f['@id']),
    };
  }

  // Invariants that hold for every page, baseline or not.
  for (const n of nodes.filter((n) => [].concat(n['@type']).includes('FAQPage'))) {
    for (const q of n.mainEntity ?? []) {
      if (!mainText.includes(q.name)) cross(route, `FAQ structured data asks "${q.name}" but the page does not show that question`);
    }
  }
  for (const url of collectSiteUrls(nodes)) {
    if (!resolves(url.slice(SITE.length) || '/')) cross(route, `structured data points to ${url}, which the build does not serve`);
  }
  // Each person's @id is an anchor on /nosotros/ that has to exist there.
  for (const n of nodes.filter((n) => [].concat(n['@type']).includes('Person') && n['@id']?.includes('#'))) {
    const [where, anchor] = n['@id'].slice(SITE.length).split('#');
    const target = path.join(DIST, where, 'index.html');
    if (!fs.existsSync(target) || !fs.readFileSync(target, 'utf8').includes(`id="${anchor}"`)) {
      cross(route, `person ${n['@id']} has no matching id="${anchor}" on ${where}`);
    }
  }

  pages[route] = page;
}

for (const f of REQUIRED_FILES) if (!fs.existsSync(path.join(DIST, f))) cross(`/${f}`, 'missing from the build');
for (const route of urls) {
  if (!route.endsWith('/')) cross(route, 'URL without trailing slash');
  if (LANG_PREFIX.test(route)) cross(route, 'URL with a language prefix');
}

// ---------------------------------------------------------------- write or compare

const current = { urls: [...urls].sort(), pages };
const baseline = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')) : null;
const write = (data) => fs.writeFileSync(BASELINE, JSON.stringify(data, null, 2) + '\n');

if (mode === 'update' || !baseline) {
  write(current);
  console.log(`check-seo: baseline written with ${urls.length} URLs. Commit seo-baseline.json; its diff is what SEO reviews.`);
  if (crossProblems.length) console.warn(`check-seo: ${crossProblems.length} invariant problem(s)\n- ${crossProblems.join('\n- ')}`);
  process.exit(crossProblems.length ? 1 : 0);
}

if (mode === 'add-new') {
  const added = urls.filter((u) => !baseline.pages[u]);
  for (const u of added) baseline.pages[u] = pages[u];
  baseline.urls = [...new Set([...baseline.urls, ...added])].sort();
  write(baseline);
  console.log(added.length ? `check-seo: added ${added.join(', ')}` : 'check-seo: no new pages');
  process.exit(0);
}

const problems = [...crossProblems];
const report = (route, msg) => problems.push(`${route}: ${msg}`);
const redirects = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
  .routes.filter((r) => r.headers?.Location && !r.has)
  .map((r) => new RegExp(r.src));
const short = (s) => (s && s.length > 140 ? s.slice(0, 137) + '…' : s);

for (const route of baseline.urls) {
  if (!urls.includes(route)) report(route, 'URL removed from the sitemap');
  if (!fs.existsSync(path.join(DIST, route, 'index.html'))) report(route, 'URL no longer served');
  if (redirects.some((re) => re.test(route))) report(route, 'URL now redirects (vercel.json)');
}

for (const [route, was] of Object.entries(baseline.pages)) {
  const now = pages[route];
  if (!now) continue;
  for (const key of ['h1', 'title', 'description', 'comparisonTable']) {
    if (was[key] !== undefined && was[key] !== now[key]) report(route, `${key} changed: "${short(was[key])}" → "${short(now[key])}"`);
  }
  for (const key of ['lead', 'sections']) {
    if (was[key] && JSON.stringify(was[key]) !== JSON.stringify(now[key])) {
      const gone = was[key].filter((x) => !(now[key] ?? []).includes(x));
      report(route, `${key} changed${gone.length ? `; no longer on the page: "${short(gone[0])}"` : ' (order or additions)'}`);
    }
  }
  // Proof only has to stay readable as text in <main>; markup and spacing around it may change.
  const squash = (x) => x.replace(/\s+/g, '');
  for (const s of was.proof ?? []) {
    if (!squash(mainTexts[route]).includes(squash(s))) report(route, `named proof removed or reworded: "${short(s)}"`);
  }
  for (const href of was.links ?? []) if (!(now.links ?? []).includes(href)) report(route, `link to ${href} removed`);
  for (const t of was.jsonld ?? []) if (!(now.jsonld ?? []).includes(t)) report(route, `structured data ${t} removed`);
  if (was.organization && JSON.stringify(was.organization) !== JSON.stringify(now.organization)) {
    for (const k of Object.keys(was.organization)) {
      if (JSON.stringify(was.organization[k]) !== JSON.stringify(now.organization?.[k])) {
        report(route, `Organization ${k} changed: ${JSON.stringify(was.organization[k])} → ${JSON.stringify(now.organization?.[k])}`);
      }
    }
  }
}

const fresh = urls.filter((u) => !baseline.pages[u]);
if (fresh.length) console.warn(`check-seo: ${fresh.length} new page(s) not protected yet (run \`pnpm seo:add\`): ${fresh.join(', ')}`);

if (problems.length) {
  console.error(
    `check-seo: ${problems.length} protected item(s) changed\n- ${problems.join('\n- ')}\n\n` +
      'These are protected for SEO (AGENTS.md, "Protected for SEO"). Undo the change, or agree it with SEO\n' +
      'and then run `pnpm seo:baseline` and commit seo-baseline.json so the change shows in the PR.',
  );
  process.exit(1);
}
console.log(`check-seo: ${Object.keys(baseline.pages).length} protected pages OK`);
