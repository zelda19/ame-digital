'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { BusinessConfig } from '../businesses/config';
import { ArrowRight, BrowserDots } from './Icons';

export type ExampleCardItem = {
  slug: string;
  name: string;
  kind: string;
  area?: string;
  meta: string;
  showcaseSummary: string;
  palette: BusinessConfig['palette'];
  typography: BusinessConfig['typography'];
  previewImage?: string;
  mobilePreviewImage?: string;
};

type PreviewMode = 'desktop' | 'mobile';

export default function ExamplesShowcase({ items }: { items: ExampleCardItem[] }) {
  const [mode, setMode] = useState<PreviewMode>('desktop');

  return (
    <div className="work-showcase">
      <div className="work-toolbar">
        <p className="work-count">{items.length} interactive San Mateo, Rizal demos</p>
        <div
          className="view-toggle"
          role="group"
          aria-label="Choose preview device view"
          data-mode={mode}
        >
          <span className="view-toggle-thumb" aria-hidden="true" />
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={mode === 'desktop'}
            onClick={() => setMode('desktop')}
          >
            Desktop view
          </button>
          <button
            type="button"
            className="view-toggle-btn"
            aria-pressed={mode === 'mobile'}
            onClick={() => setMode('mobile')}
          >
            Mobile view
          </button>
        </div>
      </div>

      <div className="work-grid" data-view={mode}>
        {items.map(entry => {
          const isMobile = mode === 'mobile' && Boolean(entry.mobilePreviewImage);
          return (
            <article
              key={entry.slug}
              className="work-card"
              data-palette={entry.palette}
              data-face={entry.typography}
            >
              <div className="work-media">
                {entry.previewImage && (
                  <div
                    className="work-layer work-layer-desktop"
                    data-active={!isMobile}
                    aria-hidden={isMobile}
                  >
                    <div className="work-browser-frame">
                      <div className="work-browser-bar" aria-hidden="true">
                        <BrowserDots />
                        <span className="work-browser-url">{entry.slug}.demo</span>
                      </div>
                      <div className="work-shot-wrap">
                        <Image
                          className="work-shot"
                          src={entry.previewImage}
                          alt={`Desktop preview of the fictional ${entry.name} website`}
                          width={1200}
                          height={760}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {entry.mobilePreviewImage && (
                  <div
                    className="work-layer work-layer-mobile"
                    data-active={isMobile}
                    aria-hidden={!isMobile}
                  >
                    <div className="work-phone-frame">
                      <Image
                        className="work-shot"
                        src={entry.mobilePreviewImage}
                        alt={`Mobile preview of the fictional ${entry.name} website`}
                        width={390}
                        height={780}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="work-body">
                <div className="work-tags">
                  <span className="work-kind">{entry.kind}</span>
                  {entry.area && <span className="work-area">{entry.area}</span>}
                </div>
                <h3>{entry.name}</h3>
                <p className="summary">{entry.showcaseSummary}</p>
                <p className="meta">{entry.meta}</p>
                <Link className="work-link" href={`/${entry.slug}/`}>
                  Open {entry.kind} demo <ArrowRight />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
