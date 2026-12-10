#!/usr/bin/env node
// Submit URLs to IndexNow (Bing, and the search indexes that subscribe to it).
// Run after a deploy:  pnpm build && node scripts/submit-indexnow.mjs
// With no arguments it submits every loc in dist/sitemap.xml; pass extra paths
// to submit only those, e.g. node scripts/submit-indexnow.mjs / /guias/x/
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'osix.tech';
const KEY = '131388fc08d51a2e80e0efc0857d8a2f';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function sitemapUrls() {
  const xml = fs.readFileSync(path.resolve('dist/sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urls = args.length
  ? args.map((a) => (a.startsWith('http') ? a : `https://${HOST}${a.startsWith('/') ? a : '/' + a}`))
  : sitemapUrls();

if (!urls.length) {
  console.error('submit-indexnow: no URLs to submit');
  process.exit(1);
}

for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
  });
  console.log(`submit-indexnow: ${batch.length} URL(s) -> HTTP ${res.status}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
}
