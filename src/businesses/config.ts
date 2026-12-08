import { z } from 'zod';

const text = z.string().trim().min(1);
const localImage = z.string().regex(
  /^\/[a-z0-9/-]+\.(?:png|jpe?g|webp|avif)$/i,
  'Must be a local image path starting with "/"',
);
const RESERVED_SLUGS = new Set(['404', '500', 'index', 'previews', 'fonts']);

const offeringItemSchema = z.union([
  z.tuple([text, text]),
  z.object({
    name: text,
    price: text,
    detail: text.optional(),
    badge: text.optional(),
  }).strict(),
]);

export type OfferingItemInput = z.infer<typeof offeringItemSchema>;
export type NormalizedOfferingItem = {
  name: string;
  price: string;
  detail?: string;
  badge?: string;
};

export function normalizeOfferingItem(item: OfferingItemInput): NormalizedOfferingItem {
  return Array.isArray(item) ? { name: item[0], price: item[1] } : item;
}

const offeringsSchema = z.object({
  title: text,
  note: text,
  badge: text.optional(),
  items: z.array(offeringItemSchema).min(1).refine(
    items => {
      const names = items.map(item => (Array.isArray(item) ? item[0] : item.name));
      return new Set(names).size === names.length;
    },
    'Offering item names must be unique',
  ),
}).strict();

const gallerySchema = z.object({
  note: text,
  captions: z.array(text).min(1).refine(
    captions => new Set(captions).size === captions.length,
    'Gallery captions must be unique',
  ),
}).strict();

const visitSchema = z.object({
  navLabel: text,
  title: text,
  hours: text,
  weekendNote: text.optional(),
  note: text,
}).strict();

const locationSchema = z.object({
  area: text,
  address: text,
  landmark: text,
  mapQuery: text,
}).strict();

const contactSchema = z.object({
  phoneDisplay: text,
  messengerLabel: text,
  paymentMethods: z.array(text).min(1).optional(),
}).strict();

const ctaSchema = z.object({
  label: text,
  target: z.enum(['#offerings', '#visit']),
}).strict();

const schema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).refine(
    slug => !RESERVED_SLUGS.has(slug),
    'Slug is reserved for a built-in route or static asset directory',
  ),
  name: text,
  kind: text,
  headline: text,
  description: text,
  showcaseSummary: text,
  palette: z.enum(['rose', 'forest', 'workshop', 'clinic']),
  typography: z.enum(['editorial', 'serif', 'heavy', 'modern']),
  heroTone: z.enum(['paper', 'dark']),
  frame: z.enum(['arch', 'soft', 'sharp', 'medallion']),
  layout: z.enum(['standard', 'cafe-showcase', 'clinic-split', 'editorial-studio', 'workshop-board']).optional(),
  imagery: z.enum(['none', 'salon', 'cafe', 'bike', 'vet']),
  featured: z.boolean().optional(),
  highlightBanner: text.optional(),
  previewImage: localImage.optional(),
  mobilePreviewImage: localImage.optional(),
  cta: ctaSchema,
  offerings: offeringsSchema.optional(),
  secondaryOfferings: offeringsSchema.optional(),
  gallery: gallerySchema.optional(),
  location: locationSchema.optional(),
  contact: contactSchema.optional(),
  visit: visitSchema,
}).strict().refine(
  entry => entry.cta.target !== '#offerings' || Boolean(entry.offerings),
  { message: 'cta.target "#offerings" requires an offerings section', path: ['cta', 'target'] },
).refine(
  entry => !entry.gallery || entry.imagery !== 'none',
  { message: 'Gallery requires imagery other than "none"', path: ['gallery'] },
).refine(
  entry => entry.layout !== 'clinic-split' || Boolean(entry.offerings && entry.secondaryOfferings),
  { message: 'layout "clinic-split" requires both offerings and secondaryOfferings', path: ['layout'] },
);

export type BusinessConfig = z.infer<typeof schema>;
export type BusinessImagery = Exclude<BusinessConfig['imagery'], 'none'>;

export function validateBusiness(value: unknown): BusinessConfig {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  throw new Error(`Invalid business configuration: ${result.error.issues.map(
    issue => `${issue.path.join('.') || 'entry'}: ${issue.message}`,
  ).join('; ')}`);
}
