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
  pilotOffer: {
    heading: string;
    summary: string;
    deliverables: string[];
    footnote: string;
  };
};

export const siteConfig: SiteContactConfig = {
  brandName: 'Ame Digital',
  // Change here if Saturday co-founder scope expands (e.g. 'San Mateo & Antipolo, Rizal').
  location: 'San Mateo, Rizal',
  pilotOffer: {
    heading: 'Free local pilot preview',
    summary:
      'Offering one local business in San Mateo, Rizal a free one-page website preview. Share your approved services, prices, hours, and contact details, and we will build a phone-friendly draft with one revision in return for feedback on what was clear or missing.',
    deliverables: [
      'One-page phone-friendly preview built around your approved details',
      'One revision round included after you review the draft',
      'Honest feedback in return, with no obligation to launch or pay',
    ],
    footnote:
      'You can stop after the preview. A public launch, custom domain, or ongoing updates would be a separate decision.',
  },
};
