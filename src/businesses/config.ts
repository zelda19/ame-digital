import { z } from 'zod';

const text = z.string().trim().min(1);
const localImage = z.string().regex(
  /^\/[a-z0-9/-]+\.(?:png|jpe?g|webp|avif)$/i,
  'Must be a local image path starting with "/"',
);
const RESERVED_SLUGS = new Set(['404', '500', 'index', 'previews', 'fonts']);

const offeringsSchema = z.object({
  title: text,
  note: text,
  items: z.array(z.tuple([text, text])).min(1).refine(
    items => new Set(items.map(([itemName]) => itemName)).size === items.length,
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
  note: text,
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
  palette: z.enum(['rose', 'forest', 'workshop']),
  typography: z.enum(['editorial', 'serif', 'heavy']),
  heroTone: z.enum(['paper', 'dark']),
  frame: z.enum(['arch', 'soft', 'sharp', 'medallion']),
  imagery: z.enum(['none', 'salon', 'cafe', 'bike']),
  featured: z.boolean().optional(),
  previewImage: localImage.optional(),
  mobilePreviewImage: localImage.optional(),
  cta: ctaSchema,
  offerings: offeringsSchema.optional(),
  gallery: gallerySchema.optional(),
  visit: visitSchema,
}).strict().refine(
  entry => entry.cta.target !== '#offerings' || Boolean(entry.offerings),
  { message: 'cta.target "#offerings" requires an offerings section', path: ['cta', 'target'] },
).refine(
  entry => !entry.gallery || entry.imagery !== 'none',
  { message: 'Gallery requires imagery other than "none"', path: ['gallery'] },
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
