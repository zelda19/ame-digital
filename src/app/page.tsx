import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { businesses } from '../businesses/entries';
import { BusinessArt } from '../components/BusinessArt';
import DemoCursor from '../components/DemoCursor';
import { ArrowRight, BrowserDots } from '../components/Icons';

const headline = ['Let customers', 'find you online'];
const headlineLines = headline.map((line, row) => ({
  line,
  offset: headline.slice(0, row).reduce((sum, prev) => sum + [...prev].length, 0),
}));

export default function Home() {
  const featuredBusiness = businesses.find(entry => entry.featured) ?? businesses[0];
  const stageCaption = featuredBusiness.mobilePreviewImage
    ? `${featuredBusiness.name} on desktop and phone (fictional demo)`
    : `${featuredBusiness.name} preview (fictional demo)`;

  return (
    <>
      <div className="site-head">
        <header className="wrap bar">
          <div className="brand">
            <strong>Ame Digital</strong>
            <span>San Mateo, Rizal</span>
          </div>
          <nav aria-label="Main navigation">
            <a href="#examples">Demos</a>
            <a href="#process">How it works</a>
            <a href="#inquire">Inquire</a>
          </nav>
        </header>
      </div>
      <main>
        <div className="site-hero">
          <section className="wrap hero">
            <div>
              <h1 className="typing-headline">
                <span className="sr-only">{headline.join(' ')}</span>
                {headlineLines.map(({ line, offset }, row) => (
                  <span key={line} aria-hidden="true">
                    {row > 0 && <br />}
                    {[...line].map((letter, column) => (
                      <span key={column} style={{ '--letter': offset + column + 1 } as CSSProperties}>{letter}</span>
                    ))}
                  </span>
                ))}
              </h1>
              <p>Show what you offer, when you’re open, and how to reach you, on a website built for small businesses in San Mateo, Rizal.</p>
              <div className="actions">
                <a className="button" href="#examples">Explore the demos</a>
                <a href="#inquire">How inquiries work</a>
              </div>
              <p className="note">Fictional examples. No messages are sent.</p>
            </div>
            <figure>
              <Link
                className="stage-link"
                href={`/${featuredBusiness.slug}/`}
                data-cursor={`View ${featuredBusiness.kind}`}
                aria-label={`Open the featured ${featuredBusiness.name} demo`}
              >
                <div className="stage" aria-hidden="true">
                  <div className="desktop">
                    <div className="browser"><BrowserDots /></div>
                    {featuredBusiness.previewImage ? (
                      <Image className="shot" src={featuredBusiness.previewImage} alt="" width={1200} height={760} priority />
                    ) : featuredBusiness.imagery !== 'none' ? (
                      <BusinessArt imagery={featuredBusiness.imagery} />
                    ) : null}
                  </div>
                  {featuredBusiness.mobilePreviewImage && (
                    <div className="phone">
                      <Image className="shot" src={featuredBusiness.mobilePreviewImage} alt="" width={390} height={780} priority />
                    </div>
                  )}
                </div>
              </Link>
              <figcaption>{stageCaption}</figcaption>
            </figure>
          </section>
        </div>

        <section className="wrap section" id="examples">
          <h2>Picture your business here</h2>
          <p>{businesses.length} fictional sites built from one template. Each puts what its customers ask about first.</p>
          <div className="examples">
            {businesses.map(({ slug, name, kind, showcaseSummary, palette, typography, imagery, featured, previewImage, offerings, gallery }) => {
              const contents = [offerings?.title, offerings && 'Prices', gallery && 'Gallery', 'Hours'].filter(Boolean).join(' · ');
              return (
                <article key={slug} data-palette={palette} data-face={typography} data-featured={featured ? 'true' : undefined} data-cursor={`View ${kind}`}>
                  {previewImage ? (
                    <div className="card-media-wrap">
                      <Image className="art" src={previewImage} alt={`Screenshot of the fictional ${name} demo`} width={1200} height={760} />
                    </div>
                  ) : imagery !== 'none' ? (
                    <div className="card-media-wrap">
                      <BusinessArt imagery={imagery} />
                    </div>
                  ) : null}
                  <div className="card-body">
                    <h3>{name}</h3>
                    <p className="meta">{contents}</p>
                    <p className="summary">{showcaseSummary}</p>
                    <Link href={`/${slug}/`}>View {kind} demo <ArrowRight /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <div className="band">
          <div className="wrap section pair">
            <section id="benefits">
              <h2>Make the next step easy</h2>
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
              <p className="note">Demo only. No message will be sent.</p>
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
      <div className="site-foot">
        <footer className="wrap">Ame Digital · San Mateo, Rizal · Fictional examples</footer>
      </div>
      <DemoCursor />
    </>
  );
}
