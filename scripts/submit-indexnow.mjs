/**
 * Submits all URLs from the live sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver).
 * Usage: `npm run indexnow` (run after deploying changes to production).
 */

const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.indiesoft.in').replace(
  /\/$/,
  '',
);
const INDEXNOW_KEY = '7a9f3c2e8b1d4a6f9c0e2b5d8a1f3e7c';

async function main() {
  const sitemapUrl = `${SITE_ORIGIN}/sitemap.xml`;
  const sitemapRes = await fetch(sitemapUrl);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${sitemapUrl}: ${sitemapRes.status} ${sitemapRes.statusText}`);
  }
  const xml = await sitemapRes.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);
  if (urls.length === 0) {
    throw new Error(`No <loc> URLs found in ${sitemapUrl}`);
  }

  const canonicalOrigin = new URL(urls[0]).origin;
  const host = new URL(canonicalOrigin).host;
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${canonicalOrigin}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: ${res.status} ${res.statusText} (${urls.length} URLs submitted)`);
  if (!res.ok) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
