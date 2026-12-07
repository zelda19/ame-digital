import assert from 'node:assert/strict';

const base = process.argv[2] ?? 'http://127.0.0.1:4173';
const index = await fetch(base);
assert.equal(index.status, 200);
const directory = await index.text();
assert(directory.includes('Ame Digital'), 'Ame Digital branding missing');
assert(directory.includes('Explore the demos'), 'Explore the demos CTA missing');
assert(directory.includes('Let customers'), 'showcase headline missing');

for (const path of [
  '/previews/moss-kettle-desktop.png',
  '/previews/moss-kettle-mobile.png',
  '/previews/petal-part-desktop.png',
  '/previews/small-sprocket-desktop.png',
]) {
  assert(directory.includes(path), `${path} missing on showcase`);
  const image = await fetch(new URL(path, base));
  assert.equal(image.status, 200, `${path} HTTP status`);
  assert.equal(image.headers.get('content-type')?.split(';')[0].trim().toLowerCase(), 'image/png', `${path} content type`);
  await image.body?.cancel();
}

for (const path of [
  '/fonts/inter-var.woff',
  '/fonts/p052-roman.woff',
  '/fonts/p052-italic.woff',
]) {
  const font = await fetch(new URL(path, base));
  assert.equal(font.status, 200, `${path} HTTP status`);
  await font.body?.cancel();
}

assert(directory.includes('What should customers find first?'), 'inquiry preparation section missing');
assert(directory.includes('Demo only. No message will be sent.'), 'approved demo notice missing on showcase');
assert(!directory.includes('mailto:'), 'unexpected mailto link on showcase');

for (const [slug, palette, face, hero, frame, marker] of [
  ['petal-part', 'rose', 'editorial', 'paper', 'arch', 'A fresh cut. A fresh start.'],
  ['moss-kettle', 'forest', 'serif', 'dark', 'medallion', 'Take a seat. Stay a little.'],
  ['small-sprocket', 'workshop', 'heavy', 'dark', 'sharp', 'Ride better. Keep rolling.'],
]) {
  assert(new RegExp(`href="/${slug}/?"`).test(directory), `${slug} missing from index`);
  const response = await fetch(`${base}/${slug}/`);
  assert.equal(response.status, 200, slug);
  const html = await response.text();
  assert(html.includes(`data-palette="${palette}"`), `${slug} palette`);
  assert(html.includes(`data-face="${face}"`), `${slug} typography`);
  assert(html.includes(`data-hero="${hero}"`), `${slug} hero tone`);
  assert(html.includes(`data-frame="${frame}"`), `${slug} frame`);
  assert(html.includes('Fictional business demo'), `${slug} fictional label`);
  assert(html.includes(marker), `${slug} headline marker`);
  assert(!html.includes('mailto:'), `${slug} unexpected mailto`);
}

assert.equal((await fetch(`${base}/unknown-demo/`)).status, 404);
console.log('PASS: Ame Digital showcase, preview PNGs, fonts, three distinct business pages, unknown route 404');
