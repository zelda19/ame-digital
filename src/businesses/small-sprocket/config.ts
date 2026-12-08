import type { BusinessConfig } from '../config';

export default {
  slug: 'small-sprocket',
  name: 'Small Sprocket Repair',
  kind: 'repair',
  headline: 'Ride better. Keep rolling.',
  description: 'A hands-on bicycle workbench for honest drivetrain tuning, brake bleeds, and flat fixes.',
  showcaseSummary: 'Three-tier mechanic service board, climb-prep hours, and a sample Malanday stop toward Timberland.',
  palette: 'workshop',
  typography: 'heavy',
  heroTone: 'dark',
  frame: 'sharp',
  layout: 'workshop-board',
  imagery: 'bike',
  highlightBanner: 'Timberland climb prep: early 7:00 am tire, brake, and chain checks Tuesday to Sunday.',
  previewImage: '/previews/small-sprocket-desktop.png',
  mobilePreviewImage: '/previews/small-sprocket-mobile.png',
  cta: { label: 'Ask about a repair', target: '#visit' },
  offerings: {
    title: 'Workbench Service Tiers',
    note: 'Indicative labor rates for this fictional shop. Parts are quoted after inspection.',
    items: [
      {
        name: 'Flat & Tire Fix',
        price: 'From ₱150',
        detail: 'Tube patch or swap, casing check for thorns, and proper PSI inflation.',
        badge: 'Same-day bench',
      },
      {
        name: 'Quick Ride Tune-Up',
        price: 'From ₱300',
        detail: 'Derailleur indexing, brake caliper alignment, bolt torque check, and chain lube.',
        badge: 'Most requested',
      },
      {
        name: 'Full Overhaul',
        price: 'From ₱850',
        detail: 'Drivetrain degrease, wheel true check, bearing inspection, and full safety test.',
        badge: 'By booking',
      },
    ],
  },
  location: {
    area: 'Malanday, San Mateo, Rizal',
    address: 'Sample address: Gen. Luna Ave, Malanday, San Mateo, Rizal',
    landmark: 'Sample landmark: on the way up to Timberland Heights',
    mapQuery: 'Malanday, San Mateo, Rizal',
  },
  contact: {
    phoneDisplay: '0917 555 0195 (sample)',
    messengerLabel: 'Small Sprocket Messenger (demo)',
    paymentMethods: ['GCash', 'Cash'],
  },
  visit: {
    navLabel: 'Workbench hours',
    title: 'Repair inquiries',
    hours: 'Tuesday to Sunday, 7:00 am to 6:00 pm',
    weekendNote: 'Sample weekend note: walk-in flat repairs prioritized before 9:00 am.',
    note: 'Fictional demo workshop. Sample location and inquiry actions below are for demonstration only.',
  },
} satisfies BusinessConfig;
