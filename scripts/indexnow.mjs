#!/usr/bin/env node
/**
 * Tells Bing, Yandex and other IndexNow search engines that compli.in pages
 * have changed, so they re-read them within hours instead of weeks. Bing's
 * index also feeds ChatGPT search and Copilot.
 *
 * It reads the live sitemap and submits every URL in it. Run it after a
 * production deploy (the GitHub workflow does this) or by hand:
 *   node scripts/indexnow.mjs
 *
 * The key is public by design: search engines confirm it by fetching
 * https://compli.in/<key>.txt, which lives in public/.
 */
const HOST = 'compli.in';
const KEY = 'c3ef497b1f70e7d55e672f0bd969dd44';

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((r) => {
  if (!r.ok) throw new Error(`Sitemap fetch failed: ${r.status}`);
  return r.text();
});
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('No URLs found in the sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs, response ${res.status}`);
// 200 and 202 both mean accepted; 202 means the key is still being checked.
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
