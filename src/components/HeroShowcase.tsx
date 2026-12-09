'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BrowserDots } from './Icons';

export type HeroDemoItem = {
  slug: string;
  name: string;
  kind: string;
  previewImage?: string;
  mobilePreviewImage?: string;
};

const AUTO_SWITCH_MS = 4500;

export default function HeroShowcase({ items }: { items: HeroDemoItem[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const count = items.length;
  const active = items[activeIndex] ?? items[0];
  const isInitial = activeIndex === 0;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      setInView(entries[0]?.isIntersecting ?? true);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || count <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % count);
    }, AUTO_SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [paused, inView, count, activeIndex]);

  return (
    <div
      ref={rootRef}
      className="hero-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="hero-tabs" role="group" aria-label="Preview demo by business type">
        {items.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            className="hero-tab"
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          >
            {item.kind}
          </button>
        ))}
      </div>
      <figure>
        <Link
          className="stage-link"
          href={`/${active.slug}/`}
          data-cursor={`View ${active.kind}`}
          aria-label={`Open the ${active.name} demo`}
        >
          <div className="stage" aria-hidden="true">
            <div className="desktop">
              <div className="browser"><BrowserDots /></div>
              {active.previewImage && (
                <Image
                  key={active.previewImage}
                  className="shot"
                  src={active.previewImage}
                  alt=""
                  width={1200}
                  height={760}
                />
              )}
            </div>
            {active.mobilePreviewImage && (
              <div className="phone">
                <Image
                  key={active.mobilePreviewImage}
                  className="shot"
                  src={active.mobilePreviewImage}
                  alt=""
                  width={390}
                  height={780}
                  priority={isInitial}
                />
              </div>
            )}
          </div>
        </Link>
        <figcaption className="stage-foot">
          <span>{active.name} (fictional demo)</span>
          <Link className="stage-open" href={`/${active.slug}/`}>
            Open {active.kind} demo <ArrowRight />
          </Link>
        </figcaption>
      </figure>
    </div>
  );
}
