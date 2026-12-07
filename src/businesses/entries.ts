import { validateBusiness, type BusinessConfig } from './config';

const entries = [
  {
    slug: 'moss-kettle',
    name: 'Moss & Kettle Café',
    kind: 'café',
    headline: 'Take a seat. Stay a little.',
    description: 'Coffee, warm rolls, and a window seat for slow mornings.',
    showcaseSummary: 'Puts the menu, prices, and opening hours first, so guests can plan an unhurried visit.',
    palette: 'forest',
    typography: 'serif',
    heroTone: 'dark',
    frame: 'medallion',
    imagery: 'cafe',
    featured: true,
    previewImage: '/previews/moss-kettle-desktop.png',
    mobilePreviewImage: '/previews/moss-kettle-mobile.png',
    cta: { label: 'See the menu', target: '#offerings' },
    offerings: {
      title: 'Menu',
      note: 'Illustrative prices for this fictional business.',
      items: [
        ['Filter coffee', '₱120'],
        ['Cardamom roll', '₱95'],
        ['Seasonal tea', '₱110'],
      ],
    },
    visit: {
      navLabel: 'Visit & hours',
      title: 'Plan a visit',
      hours: 'Wednesday–Sunday, 8 am–3 pm',
      note: 'This café is fictional. There is no physical address to visit.',
    },
  },
  {
    slug: 'petal-part',
    name: 'Petal & Part Salon',
    kind: 'salon',
    headline: 'A fresh cut. A fresh start.',
    description: 'A quiet neighborhood studio for cuts and everyday styling.',
    showcaseSummary: 'Lets clients browse cuts and styling with starting prices, see finished looks, and ask about an appointment.',
    palette: 'rose',
    typography: 'editorial',
    heroTone: 'paper',
    frame: 'arch',
    imagery: 'salon',
    previewImage: '/previews/petal-part-desktop.png',
    cta: { label: 'Ask about an appointment', target: '#visit' },
    offerings: {
      title: 'Services',
      note: 'Illustrative prices for this fictional business.',
      items: [
        ['Shape and trim', 'From ₱350'],
        ['Wash and style', 'From ₱450'],
        ['Fringe refresh', 'From ₱150'],
      ],
    },
    gallery: {
      note: 'Photography plan: finished cut and salon interior. Both frames below are placeholders.',
      captions: ['Finished cut', 'Salon interior'],
    },
    visit: {
      navLabel: 'Hours and inquiries',
      title: 'Appointment inquiries',
      hours: 'Tuesday–Saturday, 10 am–6 pm',
      note: 'This demo shows where inquiry details would go. Demo only. No message will be sent.',
    },
  },
  {
    slug: 'small-sprocket',
    name: 'Small Sprocket Repair',
    kind: 'repair',
    headline: 'Ride better. Keep rolling.',
    description: 'A bicycle workbench for everyday fixes and tune-ups.',
    showcaseSummary: 'Lists repairs with starting prices and workshop hours, so riders know what to expect before they ask.',
    palette: 'workshop',
    typography: 'heavy',
    heroTone: 'dark',
    frame: 'sharp',
    imagery: 'bike',
    previewImage: '/previews/small-sprocket-desktop.png',
    cta: { label: 'Ask about a repair', target: '#visit' },
    offerings: {
      title: 'Repairs',
      note: 'Indicative demo prices. Actual repairs would require an assessment.',
      items: [
        ['Flat repair', 'From ₱150'],
        ['Quick tune', 'From ₱300'],
        ['Full service', 'From ₱850'],
      ],
    },
    visit: {
      navLabel: 'Hours and inquiries',
      title: 'Repair inquiries',
      hours: 'Monday–Friday, noon–7 pm',
      note: 'This demo shows where inquiry details would go. Demo only. No message will be sent.',
    },
  },
] satisfies BusinessConfig[];

export const businesses = entries.map(validateBusiness);
if (new Set(businesses.map(({ slug }) => slug)).size !== businesses.length) {
  throw new Error('Invalid business configuration: duplicate slug');
}
if (businesses.filter(({ featured }) => featured).length > 1) {
  throw new Error('Invalid business configuration: at most one business can be featured');
}

export function getBusiness(slug: string): BusinessConfig | undefined {
  return businesses.find(entry => entry.slug === slug);
}
