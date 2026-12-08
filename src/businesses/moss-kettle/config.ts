import type { BusinessConfig } from '../config';

export default {
  slug: 'moss-kettle',
  name: 'Moss & Kettle Café',
  kind: 'café',
  headline: 'Take a seat. Stay a little.',
  description: 'Handcrafted espresso, iced signature lattes, and warm morning bakes in San Mateo.',
  showcaseSummary: 'Coffeehouse drink cards with tasting notes, early weekend cyclist hours, and a sample Banaba stop.',
  palette: 'forest',
  typography: 'modern',
  heroTone: 'dark',
  frame: 'soft',
  layout: 'cafe-showcase',
  imagery: 'cafe',
  featured: true,
  highlightBanner: 'Cyclist morning stop: opens 6:30 am every Saturday and Sunday along Gen. Luna Ave.',
  previewImage: '/previews/moss-kettle-desktop.png',
  mobilePreviewImage: '/previews/moss-kettle-mobile.png',
  cta: { label: 'Explore the menu', target: '#offerings' },
  offerings: {
    title: 'Handcrafted Drinks & Bakes',
    note: 'Illustrative menu prices for this fictional coffeehouse.',
    items: [
      {
        name: 'Spanish Latte',
        price: '₱145',
        detail: 'Double-shot espresso, textured milk, and velvety condensed milk.',
        badge: 'Best seller',
      },
      {
        name: 'Single-Origin Pour-Over',
        price: '₱120',
        detail: 'Clean, bright filter brew roasted for unhurried mornings.',
      },
      {
        name: 'Warm Cardamom Roll',
        price: '₱95',
        detail: 'Soft braided dough glazed with brown butter and crushed cardamom.',
      },
      {
        name: 'Shaken Citrus Black Tea',
        price: '₱110',
        detail: 'Brisk black tea shaken over ice with calamansi and wild honey.',
      },
    ],
  },
  location: {
    area: 'Banaba, San Mateo, Rizal',
    address: 'Sample address: Gen. Luna Ave, Banaba, San Mateo, Rizal',
    landmark: 'Sample landmark: along the cyclist route toward Timberland',
    mapQuery: 'Banaba, San Mateo, Rizal',
  },
  contact: {
    phoneDisplay: '0917 555 0142 (sample)',
    messengerLabel: 'Moss & Kettle Messenger (demo)',
    paymentMethods: ['GCash', 'Maya', 'Cash'],
  },
  visit: {
    navLabel: 'Store & hours',
    title: 'Visit the coffeehouse',
    hours: 'Tuesday to Sunday, 8:00 am to 8:00 pm (Mon closed)',
    weekendNote: 'Sample weekend note: opens 6:30 am Sat and Sun for riders.',
    note: 'Fictional demo café. Sample location and inquiry actions below are for demonstration only.',
  },
} satisfies BusinessConfig;
