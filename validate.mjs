import { readFile } from 'node:fs/promises';

const pages = ['index.html', 'products.html', 'story.html', 'journal.html'];
const required = ['styles.css', 'script.js', 'vercel.json', 'og.png'];
for (const file of [...pages, ...required]) await readFile(file);

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  for (const marker of ['<title>', 'theme-toggle', 'site-nav', '/styles.css', '/script.js']) {
    if (!html.includes(marker)) throw new Error(`${page} is missing ${marker}`);
  }
}

const products = await readFile('products.html', 'utf8');
const productCount = (products.match(/class="product-card reveal"/g) || []).length;
if (productCount < 5 || productCount > 8) throw new Error(`Expected 5–8 products, found ${productCount}`);
const placeholders = (products.match(/PLACE PRODUCT HERE/g) || []).length;
if (placeholders !== productCount) throw new Error(`Expected one placeholder name per product space, found ${placeholders}`);
if (/DEADPOINT|EDGE FIRST|KNOTWORKS|BELAY \/ 01|NIGHT PITCH|LAST LIGHT/i.test(products)) throw new Error('A removed product name is still present');

const story = await readFile('story.html', 'utf8');
for (const marker of ['The journey', 'MATERIAL<br/>HONESTY', 'REPAIR<br/>BEFORE REPLACE', 'LESS LEFT BEHIND']) {
  if (!story.includes(marker)) throw new Error(`The sustainability story is missing ${marker}`);
}

console.log(`Validated ${pages.length} pages, ${productCount} blank product spaces and the sustainability journey.`);
