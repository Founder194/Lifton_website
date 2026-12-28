// Tell Bing (and other IndexNow engines) that pages changed, so they recrawl right away.
// Usage:
//   node scripts/indexnow.mjs                 -> every URL in the live sitemap
//   node scripts/indexnow.mjs /blog/a /blog/b -> only these paths (or full URLs)
// The key is public on purpose: Bing checks it at https://www.lifton.app/<key>.txt
const KEY = "6322aa3eb42516b70448f1e95ec02f7b";
const HOST = "www.lifton.app";
const ORIGIN = `https://${HOST}`;

let urls = process.argv.slice(2).map((u) => (u.startsWith("http") ? u : ORIGIN + (u.startsWith("/") ? u : "/" + u)));
if (!urls.length) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) {
  console.log("IndexNow: nothing to submit");
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
urls.forEach((u) => console.log("  " + u));
// 200 = accepted, 202 = accepted (key check pending). Anything else is a real error.
if (res.status !== 200 && res.status !== 202) process.exit(1);
