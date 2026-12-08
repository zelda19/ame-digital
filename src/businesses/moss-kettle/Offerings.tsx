import type { BusinessConfig, NormalizedOfferingItem } from '../config';
import { ArrowRight } from '../../components/Icons';
import SelectItemLink from '../../components/SelectItemLink';
import CafeItemArt from './CafeItemArt';

export default function CafeOfferings({ offerings, items }: {
  offerings: NonNullable<BusinessConfig['offerings']>;
  items: NormalizedOfferingItem[];
}) {
  return (
    <section className="wrap section" id="offerings">
      <h2>{offerings.title}</h2>
      <p>{offerings.note}</p>
      <div className="cafe-grid">
        {items.map((item, index) => (
          <article key={item.name} className="cafe-card">
            <div className="cafe-card-top">
              <div className="cafe-badge-group">
                <CafeItemArt index={index} />
                {item.badge && <span className="item-tag">{item.badge}</span>}
              </div>
              <span className="cafe-price">{item.price}</span>
            </div>
            <h3>{item.name}</h3>
            {item.detail && <p className="item-detail">{item.detail}</p>}
            <SelectItemLink itemLabel={`${item.name} (${item.price})`} className="cafe-pick">
              Ask about this <ArrowRight />
            </SelectItemLink>
          </article>
        ))}
      </div>
    </section>
  );
}
