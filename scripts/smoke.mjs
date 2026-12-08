import assert from 'node:assert/strict';

const base = process.argv[2] ?? 'http://127.0.0.1:4173';
const index = await fetch(base);
assert.equal(index.status, 200);
const directory = await index.text();
assert(directory.includes('Ame Digital'), 'Ame Digital branding missing');
assert(directory.includes('Explore the demos'), 'Explore the demos CTA missing');
assert(directory.includes('Let customers'), 'showcase headline missing');
assert(directory.includes('Start with a free preview'), 'free preview contact heading missing');
assert(directory.includes('Copy message'), 'Copy message action missing on homepage');
assert(!directory.includes('₱'), 'undecided PHP pricing leaked onto homepage');
assert(!directory.includes('—'), 'em dash found on homepage');

for (const path of [
  '/previews/moss-kettle-desktop.png',
  '/previews/moss-kettle-mobile.png',
  '/previews/bantay-paws-desktop.png',
  '/previews/bantay-paws-mobile.png',
  '/previews/petal-part-desktop.png',
  '/previews/petal-part-mobile.png',
  '/previews/small-sprocket-desktop.png',
  '/previews/small-sprocket-mobile.png',
]) {
  const image = await fetch(new URL(path, base));
  assert.equal(image.status, 200, `${path} HTTP status`);
  assert.equal(image.headers.get('content-type')?.split(';')[0].trim().toLowerCase(), 'image/png', `${path} content type`);
  await image.body?.cancel();
}
assert(directory.includes('/previews/moss-kettle-desktop.png'), 'initial desktop preview missing on showcase');
assert(directory.includes('/previews/moss-kettle-mobile.png'), 'initial mobile preview missing on showcase');

for (const path of [
  '/fonts/inter-var.woff',
  '/fonts/p052-roman.woff',
  '/fonts/p052-italic.woff',
]) {
  const font = await fetch(new URL(path, base));
  assert.equal(font.status, 200, `${path} HTTP status`);
  await font.body?.cancel();
}

for (const [slug, palette, face, hero, frame, layout, marker] of [
  ['moss-kettle', 'forest', 'modern', 'dark', 'soft', 'cafe-showcase', 'Take a seat. Stay a little.'],
  ['bantay-paws', 'clinic', 'serif', 'paper', 'soft', 'clinic-split', 'Gentle care for every paw.'],
  ['petal-part', 'rose', 'editorial', 'paper', 'arch', 'editorial-studio', 'A fresh cut. A fresh start.'],
  ['small-sprocket', 'workshop', 'heavy', 'dark', 'sharp', 'workshop-board', 'Ride better. Keep rolling.'],
]) {
  assert(new RegExp(`href="/${slug}/?"`).test(directory), `${slug} missing from index`);
  const response = await fetch(`${base}/${slug}/`);
  assert.equal(response.status, 200, slug);
  const html = await response.text();
  assert(html.includes(`data-palette="${palette}"`), `${slug} palette`);
  assert(html.includes(`data-face="${face}"`), `${slug} typography`);
  assert(html.includes(`data-hero="${hero}"`), `${slug} hero tone`);
  assert(html.includes(`data-frame="${frame}"`), `${slug} frame`);
  assert(html.includes(`data-layout="${layout}"`), `${slug} layout`);
  assert(html.includes('Fictional business demo'), `${slug} fictional label`);
  assert(html.includes('Sample location (fictional demo)'), `${slug} sample location label`);
  assert(html.includes('Copy sample message'), `${slug} interactive inquiry builder`);
  assert(html.includes(marker), `${slug} headline marker`);
  assert(!html.includes('mailto:'), `${slug} unexpected mailto`);
  assert(!html.includes('—'), `${slug} em dash found`);
}

assert.equal((await fetch(`${base}/unknown-demo/`)).status, 404);
console.log('PASS: Ame Digital showcase, 8 preview PNGs, fonts, 4 distinct San Mateo business layouts, zero em dashes, unknown route 404');
