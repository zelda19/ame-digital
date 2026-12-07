import Link from 'next/link';
import type { BusinessConfig } from '../businesses/config';
import { ArtFigure } from './BusinessArt';

export default function BusinessPage({ business }: { business: BusinessConfig }) {
  const { name, headline, description, palette, typography, heroTone, frame, imagery, cta, offerings, gallery, visit } = business;
  return (
    <div
      className="business-page"
      data-palette={palette}
      data-face={typography}
      data-hero={heroTone}
      data-frame={frame}
    >
      <header className="wrap bar">
        <strong>{name}</strong>
        <nav aria-label="Demo navigation">
          {offerings && <a href="#offerings">{offerings.title}</a>}
          <a href="#visit">{visit.navLabel}</a>
          <Link href="/">Back to showcase</Link>
        </nav>
      </header>
      <main>
        <div className="demo-hero">
          <section className="wrap hero">
            <div>
              <p className="label">Fictional business demo</p>
              <h1>{headline}</h1>
              <p>{description}</p>
              <div className="actions">
                <a className="button" href={cta.target}>{cta.label}</a>
                {cta.target === '#offerings' && <a href="#visit">{visit.navLabel}</a>}
              </div>
              <p className="hero-hours"><strong>Sample hours:</strong> {visit.hours}</p>
            </div>
            {imagery !== 'none' && <ArtFigure imagery={imagery} />}
          </section>
        </div>
        {offerings && (
          <section className="wrap section" id="offerings">
            <h2>{offerings.title}</h2>
            <p>{offerings.note}</p>
            <dl className="service-list">
              {offerings.items.map(([itemName, price]) => (
                <div key={itemName}>
                  <dt>{itemName}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {gallery && imagery !== 'none' && (
          <section className="wrap section">
            <h2>Gallery</h2>
            <p>{gallery.note}</p>
            <div className="gallery">
              {gallery.captions.map(caption => (
                <ArtFigure key={caption} imagery={imagery} caption={caption} />
              ))}
            </div>
          </section>
        )}
        <div className="band">
          <section className="wrap section" id="visit">
            <h2>{visit.title}</h2>
            <p><strong>Sample hours:</strong> {visit.hours}</p>
            <p>{visit.note}</p>
          </section>
        </div>
      </main>
      <footer className="wrap">{name} · Fictional business demo</footer>
    </div>
  );
}
