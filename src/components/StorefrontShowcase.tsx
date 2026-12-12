'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { TypewriterText } from './TypewriterText';
import { businesses } from '../businesses/entries';
import { siteConfig } from '../config/site';

export function StorefrontShowcase() {
  const [activeSlug, setActiveSlug] = useState(businesses[0].slug);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const active = businesses.find((b) => b.slug === activeSlug) ?? businesses[0];
  const activeIndex = businesses.findIndex((b) => b.slug === active.slug);

  const handleSelectFromHero = (slug: string) => {
    setActiveSlug(slug);
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="sf-hero">
        <div className="sf-container">
          <div className="sf-grid-12">
            <div className="sf-hero-meta">
              <div>
                <div style={{ fontWeight: 600 }}>Ame Digital</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--sf-muted)' }}>
                  {siteConfig.location}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.875rem', color: 'var(--sf-muted)' }}>
                  Websites for local shops, clinics, and service businesses.
                </div>
              </div>
            </div>

            <div className="sf-hero-main">
              <div className="sf-eyebrow">Web Design &amp; Development</div>
              <h1 className="sf-h1">
                <TypewriterText text="Websites built for local businesses" />
              </h1>
              <p className="sf-hero-lead">
                We build websites for shops, service businesses and independent brands. Show your products, share your services and make your business easier to contact.
              </p>
              <div className="sf-hero-actions">
                <a href="#contact" className="sf-btn-primary">
                  Request a free preview
                </a>
                <a href="#work" className="sf-btn-secondary">
                  View concept websites
                </a>
              </div>
            </div>
          </div>

          <div className="sf-index-strip" aria-label="Live demo index">
            {businesses.map((biz, idx) => (
              <button
                key={biz.slug}
                type="button"
                className="sf-index-item"
                onClick={() => handleSelectFromHero(biz.slug)}
              >
                <span className="sf-index-num">0{idx + 1}</span>
                <span className="sf-index-title">{biz.name}</span>
                <span className="sf-index-sub">{biz.kind}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="sf-section">
        <div className="sf-container">
          <div className="sf-section-header">
            <div className="sf-section-num">01 / Concept websites</div>
            <div className="sf-section-title-wrap">
              <h2 className="sf-h2">Sample websites built to show what is possible.</h2>
            </div>
          </div>

          <div className="sf-specimen-layout">
            <div className="sf-specimen-tabs" role="tablist" aria-label="Concept websites">
              {businesses.map((biz, idx) => {
                const isSelected = biz.slug === active.slug;
                return (
                  <button
                    key={biz.slug}
                    type="button"
                    role="tab"
                    id={`tab-${biz.slug}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${biz.slug}`}
                    className="sf-specimen-tab"
                    onClick={() => setActiveSlug(biz.slug)}
                  >
                    <span className="sf-tab-num">Concept 0{idx + 1}</span>
                    <span className="sf-tab-name">{biz.name}</span>
                    <span className="sf-tab-meta">{biz.kind}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="sf-specimen-detail"
              role="tabpanel"
              id={`panel-${active.slug}`}
              aria-labelledby={`tab-${active.slug}`}
            >
              <div className="sf-specimen-head">
                <div>
                  <div className="sf-mono" style={{ color: 'var(--sf-accent)', marginBottom: 8 }}>
                    Concept 0{activeIndex + 1} · {active.kind}
                  </div>
                  <h3 className="sf-specimen-title">{active.name}</h3>
                  <p className="sf-specimen-summary">{active.showcaseSummary}</p>
                </div>
                <Link href={`/${active.slug}/`} className="sf-btn-primary">
                  Open concept site <span className="sf-btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="sf-media-toggle" role="group" aria-label="Preview device">
                <button
                  type="button"
                  className="sf-media-toggle-btn"
                  aria-pressed={previewMode === 'desktop'}
                  onClick={() => setPreviewMode('desktop')}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  className="sf-media-toggle-btn"
                  aria-pressed={previewMode === 'mobile'}
                  onClick={() => setPreviewMode('mobile')}
                >
                  Mobile
                </button>
              </div>

              <div className="sf-specimen-media" data-preview-mode={previewMode}>
                <div className="sf-media-frame sf-media-frame--desktop">
                  <Image
                    src={`/previews/${active.slug}-desktop.png`}
                    alt={`${active.name} desktop website preview`}
                    width={1200}
                    height={750}
                  />
                  <div className="sf-media-caption">Desktop</div>
                </div>
                <div className="sf-media-frame sf-media-frame--mobile">
                  <Image
                    src={`/previews/${active.slug}-mobile.png`}
                    alt={`${active.name} mobile website preview`}
                    width={390}
                    height={844}
                  />
                  <div className="sf-media-caption">Mobile</div>
                </div>
              </div>

              <details className="sf-specimen-details">
                <summary>Concept details</summary>
                <div className="sf-specimen-facts">
                  <div className="sf-fact-box">
                    <div className="sf-fact-label">Type</div>
                    <div className="sf-fact-value">Sample concept site</div>
                  </div>
                  <div className="sf-fact-box">
                    <div className="sf-fact-label">Location</div>
                    <div className="sf-fact-value">{active.location?.area ?? 'San Mateo, Rizal'}</div>
                  </div>
                  <div className="sf-fact-box">
                    <div className="sf-fact-label">Business category</div>
                    <div className="sf-fact-value">{active.kind}</div>
                  </div>
                  <div className="sf-fact-box">
                    <div className="sf-fact-label">Preview link</div>
                    <div className="sf-fact-value">/{active.slug}/</div>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
