import Link from 'next/link';
import type { BusinessConfig } from '../businesses/config';
import { ArtFigure } from './BusinessArt';
import { ArrowLeft } from './Icons';

type DemoLink = { slug: string; name: string; kind: string };

export default function BusinessPage({
  business,
  demos = [],
}: {
  business: BusinessConfig;
  demos?: DemoLink[];
}) {
  const { slug, name, headline, description, palette, typography, heroTone, frame, imagery, cta, offerings, gallery, visit } = business;
  return (
    <div
      className="business-page"
      data-palette={palette}
      data-face={typography}
      data-hero={heroTone}
      data-frame={frame}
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
      <header className="wrap bar">
        <strong>{name}</strong>
        <nav aria-label="Demo navigation">
          {offerings && <a href="#offerings">{offerings.title}</a>}
          <a href="#visit">{visit.navLabel}</a>
        </nav>
      </header>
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
