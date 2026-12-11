import './storefront.css';
import { siteConfig } from '../config/site';
import { contactConfig } from '../lib/contact';
import { StorefrontShowcase } from '../components/StorefrontShowcase';
import { ContactInquiry } from '../components/ContactInquiry';

export default function HomePage() {
  return (
    <div className="storefront">
      <a href="#main-content" className="sf-skip-link">
        Skip to content
      </a>

      <header className="sf-header">
        <div className="sf-container sf-header-inner">
          <a href="#" className="sf-brand">
            <span className="sf-brand-mark" aria-hidden="true" />
            <span>{siteConfig.brandName}</span>
          </a>

          <nav className="sf-nav" aria-label="Primary navigation">
            <a href="#work">Concepts</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#contact" className="sf-nav-cta">
              Free preview
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <StorefrontShowcase />

        <section id="services" className="sf-section">
          <div className="sf-container">
            <div className="sf-section-header">
              <div className="sf-section-num">02 / Services</div>
              <div className="sf-section-title-wrap">
                <h2 className="sf-h2">What goes into every website.</h2>
              </div>
            </div>

            <div className="sf-cap-grid">
              {siteConfig.services.map((service, idx) => (
                <div key={service.title} className="sf-cap-cell">
                  <div className="sf-cap-num">0{idx + 1}</div>
                  <h3 className="sf-cap-title">{service.title}</h3>
                  <p className="sf-cap-desc">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="sf-baseline-strip" aria-label="Included baseline">
              <span className="sf-mono" style={{ color: 'var(--sf-muted)' }}>
                INCLUDED BASELINE:
              </span>
              {siteConfig.includedBaseline.map((item) => (
                <span key={item} className="sf-baseline-item">
                  + {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="sf-section">
          <div className="sf-container">
            <div className="sf-section-header">
              <div className="sf-section-num">03 / Process</div>
              <div className="sf-section-title-wrap">
                <h2 className="sf-h2">How we work together.</h2>
              </div>
            </div>

            <div className="sf-process-grid">
              {siteConfig.processSteps.map((step, idx) => (
                <div key={step.title} className="sf-process-step">
                  <div className="sf-process-num">STEP 0{idx + 1}</div>
                  <h3 className="sf-process-title">{step.title}</h3>
                  <p className="sf-process-desc">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="sf-section" style={{ borderBottom: 'none' }}>
          <div className="sf-container">
            <div className="sf-section-header">
              <div className="sf-section-num">04 / Free preview</div>
              <div className="sf-section-title-wrap">
                <h2 className="sf-h2">Request a free one-page preview.</h2>
              </div>
            </div>

            <ContactInquiry />
          </div>
        </section>
      </main>

      <footer className="sf-footer">
        <div className="sf-container sf-footer-inner">
          <span>
            {siteConfig.brandName} · {siteConfig.location}
          </span>
          <div className="sf-footer-links">
            <a
              href={contactConfig.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Messenger
            </a>
            <a href={`mailto:${contactConfig.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
