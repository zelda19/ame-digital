import type { BusinessConfig, NormalizedOfferingItem } from '../config';
import StandardServiceList from '../../components/StandardServiceList';

type Offerings = NonNullable<BusinessConfig['offerings']>;

export default function ClinicOfferings({ offerings, secondaryOfferings, primaryItems, secondaryItems }: {
  offerings: Offerings;
  secondaryOfferings: Offerings;
  primaryItems: NormalizedOfferingItem[];
  secondaryItems: NormalizedOfferingItem[];
}) {
  return (
    <section className="wrap section" id="offerings">
      <div className="clinic-board-grid">
        <div className="clinic-board">
          <div className="board-head">
            <h2>{offerings.title}</h2>
            {offerings.badge && <span className="board-pill">{offerings.badge}</span>}
          </div>
          <p className="board-note">{offerings.note}</p>
          <StandardServiceList items={primaryItems} />
        </div>
        <div className="clinic-board" id="secondary-offerings">
          <div className="board-head">
            <h2>{secondaryOfferings.title}</h2>
            {secondaryOfferings.badge && (
              <span className="board-pill board-pill-alt">{secondaryOfferings.badge}</span>
            )}
          </div>
          <p className="board-note">{secondaryOfferings.note}</p>
          <StandardServiceList items={secondaryItems} />
        </div>
      </div>
    </section>
  );
}
