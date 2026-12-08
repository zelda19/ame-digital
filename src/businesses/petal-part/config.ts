import type { BusinessConfig } from '../config';

export default {
  slug: 'petal-part',
  name: 'Petal & Part Salon',
  kind: 'salon',
  headline: 'A fresh cut. A fresh start.',
  description: 'A calm neighborhood hair studio for tailored cuts, soft layers, and everyday styling.',
  showcaseSummary: 'Editorial lookbook gallery first, unhurried studio service menu, and appointment inquiry prep.',
  palette: 'rose',
  typography: 'editorial',
  heroTone: 'paper',
  frame: 'arch',
  layout: 'editorial-studio',
  imagery: 'salon',
  previewImage: '/previews/petal-part-desktop.png',
  mobilePreviewImage: '/previews/petal-part-mobile.png',
  cta: { label: 'Ask about an appointment', target: '#visit' },
  offerings: {
    title: 'Studio Services',
    note: 'Illustrative starting prices for this fictional studio.',
    items: [
      {
        name: 'Shape & Trim',
        price: 'From ₱350',
        detail: 'Consultation, tailored dry or wet cut, and natural finish (45 min).',
      },
      {
        name: 'Wash & Everyday Style',
        price: 'From ₱450',
        detail: 'Scalp wash, conditioning rinse, and soft blowout styling (45 min).',
      },
      {
        name: 'Fringe & Face-Frame Refresh',
        price: 'From ₱150',
        detail: 'Quick tidy-up for curtain bangs and face-framing layers (20 min).',
      },
    ],
  },
  gallery: {
    note: 'Lookbook study: tailored dry-cut profile and daylight styling station.',
    captions: ['Finished cut', 'Salon interior'],
  },
  location: {
    area: 'Guitnang Bayan II, San Mateo, Rizal',
    address: 'Sample address: Gen. A. Luna St, Guitnang Bayan II, San Mateo, Rizal',
    landmark: 'Sample landmark: near San Mateo Public Market',
    mapQuery: 'Guitnang Bayan II, San Mateo, Rizal',
  },
  contact: {
    phoneDisplay: '0917 555 0134 (sample)',
    messengerLabel: 'Petal & Part Messenger (demo)',
    paymentMethods: ['GCash', 'Maya', 'Cash'],
  },
  visit: {
    navLabel: 'Appointments',
    title: 'Appointment inquiries',
    hours: 'Tuesday to Saturday, 10:00 am to 6:00 pm',
    note: 'Fictional demo salon. Sample location and inquiry actions below are for demonstration only.',
  },
} satisfies BusinessConfig;
