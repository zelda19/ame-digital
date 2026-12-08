import Link from 'next/link';
import { normalizeOfferingItem, type BusinessConfig } from '../businesses/config';
import ClinicOfferings from '../businesses/bantay-paws/Offerings';
import CafeOfferings from '../businesses/moss-kettle/Offerings';
import WorkshopOfferings from '../businesses/small-sprocket/Offerings';
import { ArtFigure } from './BusinessArt';
import DemoInquiry from './DemoInquiry';
import { ArrowLeft, MapPinIcon } from './Icons';
import StandardServiceList from './StandardServiceList';

type DemoLink = { slug: string; name: string; kind: string };

export default function BusinessPage({
  business,
  demos = [],
}: {
  business: BusinessConfig;
  demos?: DemoLink[];
}) {
  const {
    slug,
    name,
    headline,
    description,
    palette,
    typography,
    heroTone,
    frame,
    layout = 'standard',
    imagery,
    highlightBanner,
    cta,
    offerings,
    secondaryOfferings,
    gallery,
    location,
    contact,
    visit,
  } = business;

  const primaryItems = (offerings?.items ?? []).map(normalizeOfferingItem);
  const secondaryItems = (secondaryOfferings?.items ?? []).map(normalizeOfferingItem);
  const inquiryItems = [...primaryItems, ...secondaryItems].map(
    item => `${item.name} (${item.price})`,
  );

  const gallerySection = gallery && imagery !== 'none' && (
    <section className="wrap section gallery-section" id="gallery">
      <h2>Lookbook</h2>
      <p>{gallery.note}</p>
      <div className="gallery">
        {gallery.captions.map((caption, index) => (
          <ArtFigure
            key={caption}
            imagery={imagery}
            caption={caption}
            variant={index === 0 ? 1 : 0}
          />
        ))}
      </div>
    </section>
  );

  return (
    <div
      className="business-page"
      data-palette={palette}
      data-face={typography}
      data-hero={heroTone}
      data-frame={frame}
      data-layout={layout}
    >
      <div className="demo-bar">
        <div className="wrap demo-bar-inner">
          <Link href="/"><ArrowLeft /> All demos</Link>
          <span>Fictional demo by Ame Digital</span>
          {demos.length > 1 && (
            <nav className="demo-switch" aria-label="Switch demo">
              {demos.map(item => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  aria-current={item.slug === slug ? 'page' : undefined}
                  aria-label={`${item.kind}: ${item.name}`}
                >
                  {item.kind}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
      <div className="biz-head">
        <header className="wrap bar">
          <strong>{name}</strong>
          <nav aria-label="Demo navigation">
            {layout === 'editorial-studio' && gallery && <a href="#gallery">Lookbook</a>}
            {offerings && <a href="#offerings">{offerings.title}</a>}
            {secondaryOfferings && <a href="#secondary-offerings">{secondaryOfferings.title}</a>}
            <a href="#visit">{visit.navLabel}</a>
          </nav>
        </header>
      </div>
      <main>
        <div className="demo-hero">
          <section className="wrap hero">
            <div>
              <h1>{headline}</h1>
              <p>{description}</p>
              <div className="actions">
                <a className="button" href={cta.target}>{cta.label}</a>
                {cta.target === '#offerings' && <a href="#visit">{visit.navLabel}</a>}
              </div>
              <p className="hero-hours"><strong>Sample hours:</strong> {visit.hours}</p>
              {location && (
                <p className="hero-location">
                  <MapPinIcon />
                  <span><strong>Sample location:</strong> {location.area}</span>
                </p>
              )}
            </div>
            {imagery !== 'none' && <ArtFigure imagery={imagery} />}
          </section>
        </div>

        {highlightBanner && (
          <div className="highlight-strip">
            <div className="wrap highlight-inner">
              <p>{highlightBanner}</p>
            </div>
          </div>
        )}

        {layout === 'editorial-studio' && gallerySection}

        {layout === 'cafe-showcase' && offerings && (
          <CafeOfferings offerings={offerings} items={primaryItems} />
        )}

        {layout === 'clinic-split' && offerings && secondaryOfferings && (
          <ClinicOfferings
            offerings={offerings}
            secondaryOfferings={secondaryOfferings}
            primaryItems={primaryItems}
            secondaryItems={secondaryItems}
          />
        )}

        {layout === 'workshop-board' && offerings && (
          <WorkshopOfferings offerings={offerings} items={primaryItems} />
        )}

        {(layout === 'standard' || layout === 'editorial-studio') && offerings && (
          <section className="wrap section" id="offerings">
            <h2>{offerings.title}</h2>
            <p>{offerings.note}</p>
            <StandardServiceList
              items={primaryItems}
              editorial={layout === 'editorial-studio'}
            />
          </section>
        )}

        {layout !== 'clinic-split' && secondaryOfferings && (
          <section className="wrap section section-secondary" id="secondary-offerings">
            <h2>{secondaryOfferings.title}</h2>
            <p>{secondaryOfferings.note}</p>
            <StandardServiceList items={secondaryItems} />
          </section>
        )}

        {layout !== 'editorial-studio' && gallerySection}

        <div className="band">
          <section className="wrap section visit-grid" id="visit">
            <div className="visit-details">
              <h2>{visit.title}</h2>
              <p><strong>Sample hours:</strong> {visit.hours}</p>
              {visit.weekendNote && <p>{visit.weekendNote}</p>}
              {contact?.paymentMethods && (
                <div className="badge-row">
                  <span className="badge-label">Sample payment options:</span>
                  {contact.paymentMethods.map(method => (
                    <span key={method} className="pay-badge">{method}</span>
                  ))}
                </div>
              )}
              {location && (
                <div className="location-card">
                  <span className="sample-badge">Sample location (fictional demo)</span>
                  <p className="location-address">{location.address}</p>
                  <p className="location-landmark">{location.landmark}</p>
                  <a
                    className="map-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPinIcon />
                    View San Mateo area on Google Maps
                  </a>
                </div>
              )}
              <p className="visit-note">{visit.note}</p>
            </div>
            <DemoInquiry
              businessName={name}
              items={inquiryItems}
              messengerLabel={contact?.messengerLabel}
              phoneDisplay={contact?.phoneDisplay}
            />
          </section>
        </div>
      </main>
      <footer className="wrap">{name} · Fictional business demo</footer>
    </div>
  );
}
