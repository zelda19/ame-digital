'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { BusinessConfig, BusinessImagery } from '../businesses/config';
import { BusinessArt } from './BusinessArt';
import { ArrowRight, ChevronLeftIcon, ChevronRightIcon } from './Icons';

export type ExampleCardItem = {
  slug: string;
  name: string;
  kind: string;
  meta: string;
  showcaseSummary: string;
  palette: BusinessConfig['palette'];
  typography: BusinessConfig['typography'];
  imagery: 'none' | BusinessImagery;
  featured?: boolean;
  previewImage?: string;
};

const SPOTLIGHT_SWITCH_MS = 4800;

export default function ExamplesShowcase({ items }: { items: ExampleCardItem[] }) {
  const initialIndex = Math.max(0, items.findIndex(entry => entry.featured));
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const active = items[activeIndex] ?? items[0];
  const rest = items.filter((_, index) => index !== activeIndex);

  useEffect(() => {
    if (paused || count <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % count);
    }, SPOTLIGHT_SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [paused, count, activeIndex]);

  return (
    <div
      className="examples"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <article
        key={active.slug}
        className="featured-card"
        data-palette={active.palette}
        data-face={active.typography}
        data-featured="true"
      >
        <Link
          href={`/${active.slug}/`}
          className="card-media-wrap featured-media-link"
          data-cursor={`View ${active.kind}`}
          aria-label={`Open the ${active.name} demo`}
        >
          {active.previewImage ? (
            <Image
              className="art"
              src={active.previewImage}
              alt={`Screenshot of the fictional ${active.name} demo`}
              width={1200}
              height={760}
            />
          ) : active.imagery !== 'none' ? (
            <BusinessArt imagery={active.imagery} />
          ) : null}
        </Link>
        <div className="card-body featured-body">
          {count > 1 && (
            <div className="spotlight-controls">
              <div className="spotlight-pills" role="group" aria-label="Select spotlight business">
                {items.map((item, index) => (
                  <button
                    key={item.slug}
                    type="button"
                    className="spotlight-pill"
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                  >
                    {item.kind}
                  </button>
                ))}
              </div>
              <div className="step-buttons" role="group" aria-label="Step through spotlight businesses">
                <button
                  type="button"
                  className="step-btn"
                  aria-label="Previous spotlight business"
                  onClick={() => setActiveIndex(current => (current - 1 + count) % count)}
                >
                  <ChevronLeftIcon />
                </button>
                <button
                  type="button"
                  className="step-btn"
                  aria-label="Next spotlight business"
                  onClick={() => setActiveIndex(current => (current + 1) % count)}
                >
                  <ChevronRightIcon />
                </button>
              </div>
            </div>
          )}
          <h3>{active.name}</h3>
          <p className="meta">{active.meta}</p>
          <p className="summary">{active.showcaseSummary}</p>
          <Link className="featured-cta" href={`/${active.slug}/`}>
            View {active.kind} demo <ArrowRight />
          </Link>
        </div>
      </article>

      {rest.map(entry => (
        <article
          key={entry.slug}
          data-palette={entry.palette}
          data-face={entry.typography}
          data-cursor={`View ${entry.kind}`}
        >
          {entry.previewImage ? (
            <div className="card-media-wrap">
              <Image
                className="art"
                src={entry.previewImage}
                alt={`Screenshot of the fictional ${entry.name} demo`}
                width={1200}
                height={760}
              />
            </div>
          ) : entry.imagery !== 'none' ? (
            <div className="card-media-wrap">
              <BusinessArt imagery={entry.imagery} />
            </div>
          ) : null}
          <div className="card-body">
            <h3>{entry.name}</h3>
            <p className="meta">{entry.meta}</p>
            <p className="summary">{entry.showcaseSummary}</p>
            <Link href={`/${entry.slug}/`}>
              View {entry.kind} demo <ArrowRight />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
