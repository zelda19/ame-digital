import type { BusinessImagery } from '../businesses/config';
import VetArt from '../businesses/bantay-paws/Art';
import CafeArt from '../businesses/moss-kettle/Art';
import SalonArt from '../businesses/petal-part/Art';
import BikeArt from '../businesses/small-sprocket/Art';

export function BusinessArt({
  imagery,
  variant = 0,
}: {
  imagery: BusinessImagery;
  variant?: number;
}) {
  return (
    <svg className="art" viewBox="0 0 320 200" aria-hidden="true">
      {imagery === 'salon' && <SalonArt variant={variant} />}
      {imagery === 'cafe' && <CafeArt />}
      {imagery === 'bike' && <BikeArt />}
      {imagery === 'vet' && <VetArt />}
    </svg>
  );
}

export function ArtFigure({
  imagery,
  caption,
  variant = 0,
}: {
  imagery: BusinessImagery;
  caption?: string;
  variant?: number;
}) {
  return (
    <figure>
      <BusinessArt imagery={imagery} variant={variant} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
