export type SiteServiceItem = {
  title: string;
  fit: string;
  description: string;
  highlights: string[];
};

export type SiteProcessStep = {
  title: string;
  description: string;
};

export type SiteContactConfig = {
  brandName: string;
  location: string;
  messengerUrl?: string;
  facebookUrl?: string;
  tiktokUrl?: string;
  phone?: {
    display: string;
    href: string;
  };
  email?: string;
  services: SiteServiceItem[];
  includedBaseline: string[];
  processSteps: SiteProcessStep[];
  pilotOffer: {
    heading: string;
    summary: string;
    deliverables: string[];
    footnote: string;
  };
};

export const siteConfig: SiteContactConfig = {
  brandName: 'Ame Digital',
  location: 'San Mateo and Antipolo, Rizal',
  services: [
    {
      title: 'One-page business storefront',
      fit: 'Cafés, salons, clinics, and neighborhood shops',
      description:
        'A focused mobile-first website that answers what customers ask most: services, prices, hours, landmark directions, and how to message you.',
      highlights: [
        'Structured around your approved services and starting rates',
        'Built for phones first, readable on desktop too',
        'Direct links to Messenger, phone, or email inquiries',
      ],
    },
    {
      title: 'Multi-section service showcase',
      fit: 'Businesses with multiple boards, menus, or galleries',
      description:
        'Organized sections for distinct service categories, lookbooks, or tiered service packages so customers can browse without hunting through social posts.',
      highlights: [
        'Separate boards for menus, packages, or clinic + grooming lists',
        'Custom brand palette and typography matched to your shop',
        'Interactive inquiry helper pre-filled with the service they picked',
      ],
    },
    {
      title: 'Launch setup and simple updates',
      fit: 'When you are ready to publish and keep details current',
      description:
        'Clean static deployment, custom domain guidance, and straightforward edits whenever your hours, rates, or seasonal offerings change.',
      highlights: [
        'Fast static pages with no heavy bloat or plugins to maintain',
        'Full ownership of your domain and business details',
        'Optional updates handled on request, never locked in',
      ],
    },
  ],
  includedBaseline: [
    'Mobile-first layout tested on phone screens',
    'Fast pages that load smoothly on mobile data',
    'Clear hours, landmark directions, and service lists',
    'Direct Messenger, call, or email inquiry paths',
  ],
  processSteps: [
    {
      title: 'Share your business details',
      description:
        'Send your approved services, prices, opening hours, landmark, and where customer inquiries should go.',
    },
    {
      title: 'Review a free one-page preview',
      description:
        'Inspect a working phone-friendly draft tailored to your business before making any commitment.',
    },
    {
      title: 'Request one revision',
      description:
        'Fine-tune the wording, service order, or layout details until everything reflects your shop accurately.',
    },
    {
      title: 'Decide separately if you want to go live',
      description:
        'Share quick feedback and stop there, or choose to launch with full ownership when you are ready.',
    },
  ],
  pilotOffer: {
    heading: 'Free local pilot preview',
    summary:
      'Offering one local business in San Mateo and Antipolo, Rizal a free one-page website preview. Share your approved services, prices, hours, and contact details, and we will build a phone-friendly draft with one revision in return for feedback on what was clear or missing.',
    deliverables: [
      'One-page phone-friendly preview built around your approved details',
      'One revision round included after you review the draft',
      'Honest feedback in return, with no obligation to launch or pay',
    ],
    footnote:
      'You can stop after the preview. A public launch, custom domain, or ongoing updates would be a separate decision.',
  },
};
