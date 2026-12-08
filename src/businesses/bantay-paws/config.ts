import type { BusinessConfig } from '../config';

export default {
  slug: 'bantay-paws',
  name: 'Bantay Paws Vet & Grooming',
  kind: 'vet & grooming',
  headline: 'Gentle care for every paw.',
  description: 'Routine checkups, preventive vaccines, and low-stress grooming for neighborhood pets.',
  showcaseSummary: 'Side-by-side vet clinic and grooming boards, clear walk-in rules, and a sample Ampid 1 location.',
  palette: 'clinic',
  typography: 'serif',
  heroTone: 'paper',
  frame: 'soft',
  layout: 'clinic-split',
  imagery: 'vet',
  highlightBanner: 'Walk-ins welcome daily for vet consults. Grooming slots are scheduled by inquiry.',
  previewImage: '/previews/bantay-paws-desktop.png',
  mobilePreviewImage: '/previews/bantay-paws-mobile.png',
  cta: { label: 'See vet & grooming services', target: '#offerings' },
  offerings: {
    title: 'Veterinary Care',
    badge: 'Walk-ins welcome',
    note: 'Illustrative consultation and preventive care rates for this fictional clinic.',
    items: [
      {
        name: 'General Consultation',
        price: '₱350',
        detail: 'Physical exam, weight check, and home-care guidance.',
      },
      {
        name: 'Anti-Rabies Vaccine',
        price: '₱300',
        detail: 'Annual booster with updated pet vaccination card.',
      },
      {
        name: 'Deworming Care',
        price: 'From ₱250',
        detail: 'Weight-based oral dose for puppies, kittens, and adult pets.',
      },
    ],
  },
  secondaryOfferings: {
    title: 'Pet Grooming Spa',
    badge: 'By inquiry',
    note: 'Sample grooming rates depend on coat condition and breed size.',
    items: [
      {
        name: 'Full Groom (Small Breed)',
        price: 'From ₱550',
        detail: 'Warm bath, blow-dry, full coat trim, nail clip, and ear clean.',
      },
      {
        name: 'Bath & Blow-Dry',
        price: 'From ₱350',
        detail: 'Gentle coat wash, brush-out, paw pad trim, and hygiene check.',
      },
      {
        name: 'Nail Trim & Ear Clean',
        price: '₱150',
        detail: 'Quick maintenance visit between full grooming sessions.',
      },
    ],
  },
  location: {
    area: 'Ampid 1, San Mateo, Rizal',
    address: 'Sample address: J.F. Diaz Ave, Ampid 1, San Mateo, Rizal',
    landmark: 'Sample landmark: near Ampid 1 main road',
    mapQuery: 'Ampid 1, San Mateo, Rizal',
  },
  contact: {
    phoneDisplay: '0917 555 0186 (sample)',
    messengerLabel: 'Bantay Paws Messenger (demo)',
    paymentMethods: ['GCash', 'Cash'],
  },
  visit: {
    navLabel: 'Clinic hours',
    title: 'Hours & grooming inquiries',
    hours: 'Monday to Sunday, 8:00 am to 7:00 pm',
    weekendNote: 'Sample note: please bring your pet vaccination booklet on clinic visits.',
    note: 'Fictional demo clinic. Sample location and inquiry actions below are for demonstration only.',
  },
} satisfies BusinessConfig;
