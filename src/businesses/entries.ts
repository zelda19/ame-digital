import { validateBusiness, type BusinessConfig } from './config';
import mossKettle from './moss-kettle/config';
import bantayPaws from './bantay-paws/config';
import petalPart from './petal-part/config';
import smallSprocket from './small-sprocket/config';

const entries = [mossKettle, bantayPaws, petalPart, smallSprocket];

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
