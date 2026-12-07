import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateBusiness } from '../src/businesses/config.ts';

const entry = {
  slug: 'demo-shop',
  name: 'Demo Shop',
  kind: 'shop',
  headline: 'A fictional shop',
  description: 'A demo description',
  showcaseSummary: 'A demo summary',
  palette: 'forest',
  typography: 'serif',
  heroTone: 'paper',
  frame: 'soft',
  imagery: 'none',
  cta: { label: 'See hours', target: '#visit' },
  visit: { navLabel: 'Hours', title: 'Sample hours', hours: 'Weekdays', note: 'Demo only' },
};

const gallery = { note: 'Illustration preview', captions: ['Shop interior'] };

for (const slug of ['404', '500', 'index', 'previews', 'fonts']) {
  test(`rejects reserved slug "${slug}" with a slug error`, () => {
    assert.throws(() => validateBusiness({ ...entry, slug }), /slug: .*reserved/);
  });
}

test('accepts a slug containing an error status without colliding with it', () => {
  assert.equal(validateBusiness({ ...entry, slug: 'shop-404' }).slug, 'shop-404');
});

test('rejects malformed slugs', () => {
  assert.throws(() => validateBusiness({ ...entry, slug: 'Demo Shop' }), /slug:/);
  assert.throws(() => validateBusiness({ ...entry, slug: 'a--b' }), /slug:/);
});

test('rejects missing or whitespace-only required fields and invalid enums', () => {
  assert.throws(
    () => validateBusiness({ ...entry, name: '   ', palette: 'neon' }),
    /name: .*palette:/,
  );
});

test('rejects unknown extra fields', () => {
  assert.throws(() => validateBusiness({ ...entry, extra: true }), /Unrecognized key/);
});

test('rejects cta.target "#offerings" without an offerings section', () => {
  assert.throws(
    () => validateBusiness({ ...entry, cta: { label: 'Menu', target: '#offerings' } }),
    /cta\.target: .*requires an offerings section/,
  );
});

test('rejects non-local previewImage paths', () => {
  assert.throws(() => validateBusiness({ ...entry, previewImage: 'https://example.com/a.png' }), /previewImage:/);
  assert.throws(() => validateBusiness({ ...entry, previewImage: 'javascript:alert(1)' }), /previewImage:/);
});

test('accepts local previewImage and mobilePreviewImage paths', () => {
  const valid = validateBusiness({
    ...entry,
    previewImage: '/previews/demo-shop-desktop.png',
    mobilePreviewImage: '/previews/demo-shop-mobile.png',
  });
  assert.equal(valid.previewImage, '/previews/demo-shop-desktop.png');
  assert.equal(valid.mobilePreviewImage, '/previews/demo-shop-mobile.png');
});

test('rejects duplicate offering item names and duplicate gallery captions', () => {
  assert.throws(
    () => validateBusiness({
      ...entry,
      offerings: { title: 'Menu', note: 'Demo', items: [['Coffee', '₱100'], ['Coffee', '₱120']] },
    }),
    /offerings\.items: .*unique/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      imagery: 'cafe',
      gallery: { note: 'Demo', captions: ['Interior', 'Interior'] },
    }),
    /gallery\.captions: .*unique/,
  );
});

test('rejects a populated gallery without imagery', () => {
  assert.throws(() => validateBusiness({ ...entry, gallery }), /gallery: .*requires imagery/);
});

test('accepts a populated gallery with imagery', () => {
  assert.deepEqual(validateBusiness({ ...entry, imagery: 'cafe', gallery }).gallery, gallery);
});

test('allows no imagery when the gallery is omitted', () => {
  assert.equal(validateBusiness(entry).gallery, undefined);
});
