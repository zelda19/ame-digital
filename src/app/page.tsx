import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { businesses } from '../businesses/entries';
import { BusinessArt } from '../components/BusinessArt';

const headline = ['Let customers', 'find you online.'];

export default function Home() {
  return (
    <>
      <header className="wrap bar">
        <strong>Ame Digital</strong>
        <nav aria-label="Main navigation">
          <a href="#examples">Demos</a>
          <a href="#process">Process</a>
          <a href="#inquire">Inquire</a>
        </nav>
      </header>
      <main>
        <section className="wrap hero">
          <div>
            <p className="label">Websites for small businesses in San Mateo, Rizal</p>
            <h1 className="typing-headline" aria-label={headline.join(' ')}>
              {headline.map((line, row) => (
                <span key={line} aria-hidden="true">
                  {row > 0 && <br />}
                  {[...line].map((letter, column) => (
                    <span key={column} style={{ '--letter': row * headline[0].length + column + 1 } as CSSProperties}>{letter}</span>
                  ))}
                </span>
              ))}
            </h1>
            <p>Show what you offer, when you’re open, and how to reach you—all on a website that feels like your business.</p>
            <div className="actions">
              <a className="button" href="#examples">Explore the demos</a>
              <a href="#inquire">How inquiries work</a>
            </div>
            <p>Fictional examples — no message will be sent.</p>
          </div>
          <figure>
            <Link
              className="stage-link"
              href="/moss-kettle/"
              aria-label="Open the featured Moss & Kettle Café demo"
            >
              <div className="stage" aria-hidden="true">
                <div className="desktop">
                  <div className="browser">● ● ●</div>
                  <Image
                    className="shot"
                    src="/previews/moss-kettle-desktop.png"
                    alt=""
                    width={1200}
                    height={760}
                    priority
                  />
                </div>
                <div className="phone">
                  <Image
                    className="shot"
                    src="/previews/moss-kettle-mobile.png"
                    alt=""
                    width={390}
                    height={780}
                    priority
                  />
                </div>
              </div>
            </Link>
            <figcaption>
              Actual desktop and phone screenshots of the fictional Moss &amp; Kettle Café demo
            </figcaption>
          </figure>
        </section>
        <section className="wrap section" id="examples">
          <h2>Picture your business here.</h2>
          <p>Three fictional sites, starting with Moss &amp; Kettle Café.</p>
          <div className="examples">
            {businesses.map(({ slug, name, kind, showcaseSummary, palette, typography, imagery, featured, previewImage }) => (
              <article
                key={slug}
                data-palette={palette}
                data-face={typography}
                data-featured={featured ? 'true' : undefined}
              >
                {previewImage ? (
                  <div className="card-media-wrap">
                    <Image
                      className="art card-media"
                      src={previewImage}
                      alt={`Screenshot of the fictional ${name} demo`}
                      width={1200}
                      height={760}
                    />
                  </div>
                ) : imagery !== 'none' ? (
                  <div className="card-media-wrap">
                    <div className="card-media">
                      <BusinessArt imagery={imagery} />
                    </div>
                  </div>
                ) : null}
                <div className="card-body">
                  {featured && <p className="label">Featured demo</p>}
                  <h3>{name}</h3>
                  <p>{showcaseSummary}</p>
                  <Link href={`/${slug}/`}>
                    View {kind} demo <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="band">
          <div className="wrap section pair">
            <section id="benefits">
              <h2>Make the next step easy.</h2>
              <ul>
                <li>Answer common questions.</li>
                <li>Make details easy to read on a phone.</li>
                <li>Give customers a clear way to reach you.</li>
              </ul>
            </section>
            <section id="process">
              <h2>How it works</h2>
              <ol>
                <li>Tell us about your business.</li>
                <li>Review a design with your content.</li>
                <li>Check the site before it goes live.</li>
              </ol>
            </section>
          </div>
        </div>
        <div className="contact">
          <section className="wrap section prep" id="inquire">
            <div>
              <h2>What should customers find first?</h2>
              <p>Have these ready when you inquire. They help decide what goes first on your site.</p>
              <p>Demo only — no message will be sent.</p>
            </div>
            <ul>
              <li><strong>What you do</strong>Your business type, what you offer, and where customers find you.</li>
              <li><strong>Common questions</strong>The three things customers ask you most often.</li>
              <li><strong>Hours and contact</strong>When you’re open and how customers should reach you.</li>
              <li><strong>Photos, if you have them</strong>Your work, your products, or your space.</li>
            </ul>
          </section>
        </div>
      </main>
      <footer className="wrap">Ame Digital · San Mateo, Rizal · Fictional examples</footer>
    </>
  );
}
