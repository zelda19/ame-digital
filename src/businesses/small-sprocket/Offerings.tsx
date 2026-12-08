import type { BusinessConfig, NormalizedOfferingItem } from '../config';
import { ArrowRight } from '../../components/Icons';
import SelectItemLink from '../../components/SelectItemLink';

export default function WorkshopOfferings({ offerings, items }: {
  offerings: NonNullable<BusinessConfig['offerings']>;
  items: NormalizedOfferingItem[];
}) {
  return (
    <section className="wrap section" id="offerings">
      <h2>{offerings.title}</h2>
      <p>{offerings.note}</p>
      <div className="workshop-grid">
        {items.map(item => (
          <article key={item.name} className="workshop-card">
            <div className="workshop-card-top">
              <span className="workshop-tier">{item.badge ?? 'Service Tier'}</span>
              <span className="workshop-price">{item.price}</span>
            </div>
            <div className="workshop-card-body">
              <h3>{item.name}</h3>
              {item.detail && <p className="item-detail">{item.detail}</p>}
              <SelectItemLink itemLabel={`${item.name} (${item.price})`} className="workshop-pick">
                Ask about repair <ArrowRight />
              </SelectItemLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
