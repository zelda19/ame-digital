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

test('accepts clinic palette, vet imagery, location, contact, secondaryOfferings, and visit.weekendNote', () => {
  const valid = validateBusiness({
    ...entry,
    palette: 'clinic',
    imagery: 'vet',
    secondaryOfferings: {
      title: 'Pet Grooming',
      note: 'Sample rates',
      items: [['Full groom', 'From ₱550'], ['Nail trim', '₱150']],
    },
    location: {
      area: 'Ampid 1, San Mateo, Rizal',
      address: 'Sample address: J.F. Diaz Ave, Ampid 1',
      landmark: 'Sample landmark: near main road',
      mapQuery: 'Ampid 1, San Mateo, Rizal',
    },
    contact: {
      phoneDisplay: '0917 000 0202 (sample)',
      messengerLabel: 'Bantay Paws Messenger (demo)',
      paymentMethods: ['GCash', 'Cash'],
    },
    visit: {
      ...entry.visit,
      weekendNote: 'Sample note: walk-ins welcome for consults.',
    },
  });
  assert.equal(valid.palette, 'clinic');
  assert.equal(valid.imagery, 'vet');
  assert.equal(valid.secondaryOfferings?.items.length, 2);
  assert.equal(valid.location?.area, 'Ampid 1, San Mateo, Rizal');
  assert.deepEqual(valid.contact?.paymentMethods, ['GCash', 'Cash']);
  assert.equal(valid.visit.weekendNote, 'Sample note: walk-ins welcome for consults.');
});

test('rejects incomplete or unknown keys inside location and contact', () => {
  assert.throws(
    () => validateBusiness({
      ...entry,
      location: { area: 'Banaba', address: 'Sample', landmark: 'Bridge' },
    }),
    /location\.mapQuery:/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      location: {
        area: 'Banaba',
        address: 'Sample',
        landmark: 'Bridge',
        mapQuery: 'Banaba',
        extraKey: 'nope',
      },
    }),
    /location: .*Unrecognized key/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      contact: { phoneDisplay: '0917 000 0101' },
    }),
    /contact\.messengerLabel:/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      contact: {
        phoneDisplay: '0917 000 0101',
        messengerLabel: 'Messenger (demo)',
        paymentMethods: [],
      },
    }),
    /contact\.paymentMethods:/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      contact: {
        phoneDisplay: '0917 000 0101',
        messengerLabel: 'Messenger (demo)',
        unknown: true,
      },
    }),
    /contact: .*Unrecognized key/,
  );
});

test('rejects duplicate item names in secondaryOfferings', () => {
  assert.throws(
    () => validateBusiness({
      ...entry,
      secondaryOfferings: {
        title: 'Pet Grooming',
        note: 'Sample rates',
        items: [['Bath', '₱350'], ['Bath', '₱450']],
      },
    }),
    /secondaryOfferings\.items: .*unique/,
  );
});

test('accepts distinct layout presets, modern typography, highlightBanner, and rich offering objects', () => {
  const valid = validateBusiness({
    ...entry,
    typography: 'modern',
    layout: 'cafe-showcase',
    highlightBanner: 'Opens 6:30 am Sat and Sun',
    offerings: {
      title: 'Drinks',
      badge: 'Signature',
      note: 'Sample prices',
      items: [
        { name: 'Spanish Latte', price: '₱145', detail: 'Espresso and milk', badge: 'Best Seller' },
        ['Pour-Over', '₱120'],
      ],
    },
  });
  assert.equal(valid.layout, 'cafe-showcase');
  assert.equal(valid.typography, 'modern');
  assert.equal(valid.offerings?.items.length, 2);
});

test('rejects clinic-split layout without secondaryOfferings and duplicate rich item names', () => {
  assert.throws(
    () => validateBusiness({
      ...entry,
      layout: 'clinic-split',
      offerings: { title: 'Vet', note: 'Sample', items: [['Consult', '₱350']] },
    }),
    /layout: .*requires both offerings and secondaryOfferings/,
  );
  assert.throws(
    () => validateBusiness({
      ...entry,
      offerings: {
        title: 'Drinks',
        note: 'Sample',
        items: [
          { name: 'Spanish Latte', price: '₱145' },
          ['Spanish Latte', '₱160'],
        ],
      },
    }),
    /offerings\.items: .*unique/,
  );
});
