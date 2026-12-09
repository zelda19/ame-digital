import type { CSSProperties, ReactNode } from 'react';
import { businesses } from '../businesses/entries';
import ContactInquiry from '../components/ContactInquiry';
import DemoCursor from '../components/DemoCursor';
import ExamplesShowcase from '../components/ExamplesShowcase';
import HeroShowcase from '../components/HeroShowcase';
import StorefrontMotionReel from '../components/StorefrontMotionReel';
import {
  FacebookBrandIcon,
  MailIcon,
  MessengerBrandIcon,
  TikTokBrandIcon,
} from '../components/Icons';
import { siteConfig } from '../config/site';

const headline = ['Let customers', 'find you online'];
const headlineLines = headline.map((line, row) => ({
  line,
  offset: headline.slice(0, row).reduce((sum, prev) => sum + [...prev].length, 0),
}));

type SocialItem = {
  label: string;
  href?: string;
  external?: boolean;
  icon: ReactNode;
};

function SocialIconRow() {
  const items: SocialItem[] = [
    { label: 'Facebook', href: siteConfig.facebookUrl, external: true, icon: <FacebookBrandIcon /> },
    { label: 'Messenger', href: siteConfig.messengerUrl, external: true, icon: <MessengerBrandIcon /> },
    { label: 'TikTok', href: siteConfig.tiktokUrl, external: true, icon: <TikTokBrandIcon /> },
    { label: 'Email', href: siteConfig.email ? `mailto:${siteConfig.email}` : undefined, icon: <MailIcon /> },
  ];

  return (
    <div className="social-row" aria-label="Social and contact channels">
      {items.map(({ label, href, external, icon }) =>
        href ? (
          <a
            key={label}
            className="social-icon"
            href={href}
            aria-label={label}
            title={label}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
          >
            {icon}
          </a>
        ) : (
          <span
            key={label}
            className="social-icon"
            role="img"
            aria-label={`${label} (not yet linked)`}
            title={label}
          >
            {icon}
          </span>
        ),
      )}
    </div>
  );
}

export default function Home() {
  const heroItems = businesses.map(
    ({ slug, name, kind, imagery, previewImage, mobilePreviewImage }) => ({
      slug,
      name,
      kind,
      imagery,
      previewImage,
      mobilePreviewImage,
    }),
  );
  const exampleItems = businesses.map(
    ({
      slug,
      name,
      kind,
      showcaseSummary,
      palette,
      typography,
      imagery,
      featured,
      previewImage,
      offerings,
      secondaryOfferings,
      gallery,
      location,
    }) => {
      const sampleArea = location
        ? `Sample area: ${location.area.replace(/,\s*San Mateo,\s*Rizal$/i, '')}`
        : undefined;
      const meta = [
        sampleArea,
        offerings?.title,
        secondaryOfferings?.title,
        offerings && 'Prices',
        gallery && 'Gallery',
        'Hours',
      ]
        .filter(Boolean)
        .join(' · ');
      return {
        slug,
        name,
        kind,
        meta,
        showcaseSummary,
        palette,
        typography,
        imagery,
        featured,
        previewImage,
      };
    },
  );

  return (
    <>
      <div className="site-head">
        <header className="wrap bar">
          <div className="brand">
            <strong>{siteConfig.brandName}</strong>
            <span>{siteConfig.location}</span>
          </div>
          <nav aria-label="Main navigation">
            <a href="#examples">Demos</a>
            <a href="#pilot">Free pilot</a>
            <a href="#inquire">Contact</a>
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
              <p>Show what you offer, when you’re open, and how to reach you, on a website built for small businesses in {siteConfig.location}.</p>
              <div className="actions">
                <a className="button" href="#examples">Explore the demos</a>
                <a href="#inquire">Request a free preview</a>
              </div>
              <p className="note">{businesses.length} fictional {siteConfig.location} demos · Built from one reusable template</p>
            </div>
            <HeroShowcase items={heroItems} />
          </section>
        </div>

        <section className="wrap section" id="examples">
          <h2>Picture your business here</h2>
          <p>{businesses.length} fictional {siteConfig.location} sites built from one template. Each puts what local customers ask about first.</p>
          <ExamplesShowcase items={exampleItems} />
        </section>

        <StorefrontMotionReel />

        <div className="band">
          <div className="wrap section pair">
            <section id="pilot">
              <h2>{siteConfig.pilotOffer.heading}</h2>
              <p className="pair-lead">{siteConfig.pilotOffer.summary}</p>
              <ul>
                {siteConfig.pilotOffer.deliverables.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="pilot-note">{siteConfig.pilotOffer.footnote}</p>
            </section>
            <section id="process">
              <h2>How it works</h2>
              <ol>
                <li>Send your approved services, prices, hours, and contact details.</li>
                <li>Review a phone-friendly preview and request one revision.</li>
                <li>Share quick feedback, and decide separately if you want to go live.</li>
              </ol>
            </section>
          </div>
        </div>

        <div className="contact">
          <section className="wrap section prep" id="inquire">
            <div>
              <h2>Start with a free preview</h2>
              <p>Have these details ready when you reach out. They shape what customers see first on your phone-friendly preview.</p>
              <ul className="prep-list">
                <li><strong>What you offer &amp; prices</strong>Your approved menu, services, or starting rates.</li>
                <li><strong>Hours &amp; landmark</strong>When you’re open and how local customers find your spot.</li>
                <li><strong>Where inquiries should go</strong>Your active Facebook/Messenger page or business phone number.</li>
              </ul>
              <SocialIconRow />
            </div>
            <ContactInquiry siteConfig={siteConfig} />
          </section>
        </div>
      </main>
      <div className="site-foot">
        <footer className="wrap">{siteConfig.brandName} · {siteConfig.location} · Interactive fictional demos</footer>
      </div>
      <DemoCursor />
    </>
  );
}
