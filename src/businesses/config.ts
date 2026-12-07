import { z } from 'zod';

const text = z.string().trim().min(1);

const offeringsSchema = z.object({
  title: text,
  note: text,
  items: z.array(z.tuple([text, text])).min(1),
}).strict();

const gallerySchema = z.object({
  note: text,
  captions: z.array(text).min(1),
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
    slug => slug !== '404' && slug !== '500',
    'Slug is reserved for a Next.js error page',
  ),
  name: text,
  kind: text,
  headline: text,
  description: text,
  showcaseSummary: text,
  palette: z.enum(['rose', 'forest', 'workshop']),
  typography: z.enum(['editorial', 'serif', 'heavy']),
  heroTone: z.enum(['paper', 'dark']),
  frame: z.enum(['arch', 'soft', 'sharp']),
  imagery: z.enum(['none', 'salon', 'cafe', 'bike']),
  featured: z.boolean().optional(),
  previewImage: text.optional(),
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
