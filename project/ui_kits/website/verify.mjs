// Validate the HTML and link targets that a crawler gets before JavaScript.
import { readFileSync, existsSync, statSync } from "node:fs";
import assert from "node:assert/strict";
const read = file => readFileSync(file, "utf8");
const origin = "https://www.rdbtravels.com";
const urls = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]);
const pages = new Map(urls.map(url => {
  const path = new URL(url).pathname;
  return [path, read((path === "/" ? "index" : path.slice(1)) + ".html")];
}));
assert.equal(pages.size, 17);
const corporate = pages.get('/corporate-car-rental-ahmedabad');
for (const id of ['monthly','hotel-transfers','vendors']) {
  assert(corporate.includes('id="' + id + '"') && pages.get('/').includes('href="/corporate-car-rental-ahmedabad#' + id + '"'), id);
}
assert(corporate.includes('id="monthly-comparison"'));
for (const [path, section] of [
  ['car-rental', 'day-hire'], ['car-rental', 'wedding-transport'], ['bus-hire', 'group-visit'], ['airport-transfer', 'after-midnight'], ['tempo-traveller-hire', 'seat-comparison']
]) {
  const body = pages.get('/' + path + '-ahmedabad');
  const guide = body.split('id="' + section + '"')[1]?.split('</section>')[0];
  assert(guide?.includes('https://wa.me/917021055109?text='), section);
}
const text = str => str.replace(/<[^>]*>/g, "").replace(/&#x27;/g, "'")
  .replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
let localLinks = 0;
let faqs = 0;
const titles = new Set();
const descriptions = new Set();
for (const [path, html] of pages) {
  const url = origin + path;
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  for (const tag of ["main", "h1", "title"]) {
    assert.equal(html.match(new RegExp("<" + tag + "[ >]", "g"))?.length, 1, path + " " + tag);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert(!titles.has(title), title);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(description && !descriptions.has(description), path + " missing or duplicate description");
  descriptions.add(description);
  for (const [key, value] of [["title",title],["description",description]]) {
    for (const name of ['property="og:', 'name="twitter:']) {
      assert(html.includes(name + key + '" content="' + value + '"'), path + " share metadata " + key);
    }
  }
  let level = 0;
  for (const [,tag,copy] of html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)) {
    assert(+tag <= level + 1 && text(copy), path + " invalid heading h" + tag);
    level = +tag;
  }
  assert(level, path + " missing headings");
  for (const [,target] of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
    const {origin: host, pathname, hash} = new URL(target, url);
    if (host !== origin) continue;
    assert(target && target !== "#" && pages.has(pathname), path + " links to " + target);
    if (hash) assert(pages.get(pathname).includes('id="' + hash.slice(1) + '"'), target);
    localLinks++;
  }
  for (const [,attr,value] of html.matchAll(/\b(src|srcset)="([^"]+)"/gi)) {
    const candidates = attr.toLowerCase() === "srcset" ? value.split(",") : [value];
    for (const entry of candidates) {
      const asset = new URL(entry.trim().split(/\s+/)[0], url);
      if (asset.origin !== origin) continue;
      const file = statSync(asset.pathname.slice(1), { throwIfNoEntry: false });
      assert(file?.isFile() && file.size > 0, path + " missing asset " + asset.pathname);
    }
  }
  const schema = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), m => JSON.parse(m[1]));
  assert(schema.some(s => s["@type"] === "LocalBusiness"), path);
  const body = text(html.split("<body>")[1]);
  for (const entry of schema) {
    if (entry["@type"] === "BreadcrumbList") {
      entry.itemListElement.forEach(({item, position}, i) => {
        assert(pages.has(new URL(item).pathname), item);
        assert.equal(position, i + 1);
      });
    }
    if (entry["@type"] === "Service") assert(!entry.offers, "Check quote-only pricing on " + path);
    if (entry["@type"] !== "FAQPage") continue;
    for (const q of entry.mainEntity) {
      assert(body.includes(text(q.name)) && body.includes(text(q.acceptedAnswer.text)), path + " " + q.name);
      faqs++;
    }
  }
}
assert.equal(faqs, 141);
console.log(`${titles.size} unique pages, ${localLinks} internal links, ${faqs} FAQ pairs checked`);

// Match the site palette to the kit when checking from the full repository.
function tokens(file) {
  return new Map([...read(file).matchAll(/--color-([\w-]+):\s*(#[\da-f]{6});/gi)]
    .map(([,name,hex]) => [name,hex.toLowerCase()]));
}
const palette = tokens('styles.css');
if (existsSync('../../colors_and_type.css')) {
  for (const [name,hex] of tokens('../../colors_and_type.css')) {
    assert.equal(palette.get(name), hex, 'Kit and website differ for ' + name);
  }
}
for (const name of ['ink','ink-soft','ink-mute','saffron-deep','whatsapp']) {
  const channels = palette.get(name).slice(1).match(/../g).map(v => parseInt(v,16)/255)
    .map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
  const [r,g,b] = channels;
  const ratio = 1.05 / (.2126*r + .7152*g + .0722*b + .05);
  assert(ratio >= 4.5, name + ' fails normal text contrast on white');
  console.log(name, palette.get(name), ratio.toFixed(2), 'on white');
}
