import type { ReactNode } from 'react';
import { businesses } from '../businesses/entries';
import ContactInquiry from '../components/ContactInquiry';
import ExamplesShowcase from '../components/ExamplesShowcase';
import HeroShowcase from '../components/HeroShowcase';
import {
  ArrowRight,
  CheckIcon,
  FacebookBrandIcon,
  MailIcon,
  MessengerBrandIcon,
  PhoneIcon,
  TikTokBrandIcon,
} from '../components/Icons';
import { siteConfig } from '../config/site';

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
    <div className="social-block">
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
      {siteConfig.phone && (
        <a className="contact-phone-link" href={siteConfig.phone.href}>
          <PhoneIcon />
          <span>{siteConfig.phone.display}</span>
        </a>
      )}
    </div>
  );
}

export default function Home() {
  const heroItems = businesses.map(
    ({ slug, name, kind, previewImage, mobilePreviewImage }) => ({
      slug,
      name,
      kind,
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
      previewImage,
      mobilePreviewImage,
      offerings,
      secondaryOfferings,
      gallery,
      location,
    }) => {
      const area = location
        ? location.area.replace(/,\s*San Mateo,\s*Rizal$/i, '')
        : undefined;
      const meta = [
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
        area,
        meta,
        showcaseSummary,
        palette,
        typography,
        previewImage,
        mobilePreviewImage,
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
            <a href="#examples">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#inquire">Contact</a>
          </nav>
        </header>
      </div>

      <main>
        <div className="site-hero">
          <section className="wrap hero">
            <div className="hero-copy">
              <h1 className="hero-reveal">
                Let customers
                <br />
                find you online
              </h1>
              <p className="hero-reveal hero-reveal-delay-1">
                Show what you offer, when you’re open, and how to reach you, on a website built for
                small businesses in {siteConfig.location}.
              </p>
              <div className="actions hero-reveal hero-reveal-delay-2">
                <a className="button" href="#examples">
                  Explore the demos <ArrowRight />
                </a>
                <a className="button-secondary" href="#inquire">
                  Request a free preview
                </a>
              </div>
              <p className="note hero-reveal hero-reveal-delay-2">
                {businesses.length} live {siteConfig.location} demos · Mobile-first · No upfront commitment
              </p>
            </div>
            <HeroShowcase items={heroItems} />
          </section>
        </div>

        <section className="wrap section" id="examples">
          <h2>Picture your business here</h2>
          <p>
            Four fictional {siteConfig.location} websites built around what local customers ask
            first. Switch between desktop and mobile previews, or open any site to try it live.
          </p>
          <ExamplesShowcase items={exampleItems} />
        </section>

        <section className="services-section" id="services">
          <div className="wrap section services-layout">
            <div className="services-intro">
              <h2>Websites built around what customers ask</h2>
              <p>
                Every site is designed to be clear on a phone screen, fast to load on mobile data,
                and simple for customers to act on without digging through social posts.
              </p>
              <div className="baseline-block">
                <h3>Included in every build</h3>
                <ul className="baseline-list">
                  {siteConfig.includedBaseline.map(item => (
                    <li key={item}>
                      <CheckIcon />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="services-list">
              {siteConfig.services.map(service => (
                <article key={service.title} className="service-item">
                  <div className="service-item-head">
                    <h3>{service.title}</h3>
                    <p className="service-fit">{service.fit}</p>
                  </div>
                  <p className="service-desc">{service.description}</p>
                  <ul className="service-highlights">
                    {service.highlights.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="band">
          <div className="wrap section process-grid">
            <section id="process">
              <h2>How it works</h2>
              <p className="pair-lead">
                Straightforward steps from first message to live site. You review a working preview
                first and decide separately if you want to launch.
              </p>
              <ol className="process-list">
                {siteConfig.processSteps.map(step => (
                  <li key={step.title}>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="pilot-card" id="pilot">
              <h2>{siteConfig.pilotOffer.heading}</h2>
              <p className="pair-lead">{siteConfig.pilotOffer.summary}</p>
              <ul className="pilot-list">
                {siteConfig.pilotOffer.deliverables.map(item => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="pilot-note">{siteConfig.pilotOffer.footnote}</p>
              <div className="pilot-action">
                <a className="button" href="#inquire">
                  Start with a free preview <ArrowRight />
                </a>
              </div>
            </aside>
          </div>
        </div>

        <div className="contact">
          <section className="wrap section prep" id="inquire">
            <div>
              <h2>Start with a free preview</h2>
              <p>
                Have these details ready when you reach out. They shape what customers see first on
                your phone-friendly preview.
              </p>
              <ul className="prep-list">
                <li>
                  <strong>What you offer &amp; prices</strong>
                  Your approved menu, services, or starting rates
                </li>
                <li>
                  <strong>Hours &amp; landmark</strong>
                  When you’re open and how local customers find your spot
                </li>
                <li>
                  <strong>Where inquiries should go</strong>
                  Your active Facebook/Messenger page or business phone number
                </li>
              </ul>
              <SocialIconRow />
            </div>
            <ContactInquiry siteConfig={siteConfig} />
          </section>
        </div>
      </main>

      <div className="site-foot">
        <footer className="wrap footer-inner">
          <span>
            {siteConfig.brandName} · {siteConfig.location} · Interactive fictional demos
          </span>
          <div className="footer-links">
            <a href="#examples">Work</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#inquire">Contact</a>
          </div>
        </footer>
      </div>
    </>
  );
}
