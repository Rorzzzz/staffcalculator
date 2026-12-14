// Tell Bing (and other IndexNow search engines: Yandex, Seznam, Naver) about the site's pages.
// Usage: npm run build && npm run indexnow            -> submits every URL in dist/sitemap-0.xml
//        npm run indexnow -- /ssp-calculator /pay      -> submits just those paths
// The key file public/<key>.txt must be live on the site first (it is deployed with the site).
import fs from 'node:fs';

const HOST = 'www.staffcalculator.co.uk';
const keyFile = fs.readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file in public/');
const key = keyFile.slice(0, -4);

const args = process.argv.slice(2);
const urls = args.length
  ? args.map((p) => `https://${HOST}${p.startsWith('/') ? p : '/' + p}`)
  : [...fs.readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 400) console.log(await res.text());
