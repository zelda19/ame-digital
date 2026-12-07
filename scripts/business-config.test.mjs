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

for (const slug of ['404', '500']) {
  test(`rejects reserved slug "${slug}" with a slug error`, () => {
    assert.throws(() => validateBusiness({ ...entry, slug }), /slug: .*reserved/);
  });
}

test('accepts a slug containing an error status without colliding with it', () => {
  assert.equal(validateBusiness({ ...entry, slug: 'shop-404' }).slug, 'shop-404');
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
