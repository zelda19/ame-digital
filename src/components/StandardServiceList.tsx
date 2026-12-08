import type { NormalizedOfferingItem } from '../businesses/config';
import { ArrowRight } from './Icons';
import SelectItemLink from './SelectItemLink';

export default function StandardServiceList({
  items,
  editorial = false,
}: {
  items: NormalizedOfferingItem[];
  editorial?: boolean;
}) {
  return (
    <dl className={editorial ? 'service-list editorial-list' : 'service-list'}>
      {items.map(item => {
        const label = `${item.name} (${item.price})`;
        return (
          <div key={item.name} className="service-row">
            <div className="service-main">
              <dt>
                <span>{item.name}</span>
                {item.badge && <span className="inline-tag">{item.badge}</span>}
              </dt>
              {item.detail && <dd className="service-detail">{item.detail}</dd>}
            </div>
            <div className="service-side">
              <dd className="service-price">{item.price}</dd>
              <SelectItemLink itemLabel={label} className="row-pick">
                Inquire <ArrowRight />
              </SelectItemLink>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
