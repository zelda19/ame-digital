'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, BrowserDots } from './Icons';

export type HeroDemoItem = {
  slug: string;
  name: string;
  kind: string;
  previewImage?: string;
  mobilePreviewImage?: string;
};

export default function HeroShowcase({ items }: { items: HeroDemoItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipInset, setClipInset] = useState<string | null>(null);
  const active = items[activeIndex] ?? items[0];

  const syncIndicator = useCallback(() => {
    const container = tabsRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!container || !activeTab) return;
    const totalWidth = container.scrollWidth;
    if (totalWidth <= 0) return;
    const leftPct = (activeTab.offsetLeft / totalWidth) * 100;
    const rightPct = ((totalWidth - (activeTab.offsetLeft + activeTab.offsetWidth)) / totalWidth) * 100;
    setClipInset(`inset(0 ${rightPct.toFixed(2)}% 0 ${leftPct.toFixed(2)}% round 8px)`);
  }, [activeIndex]);

  useEffect(() => {
    syncIndicator();
    window.addEventListener('resize', syncIndicator);
    return () => window.removeEventListener('resize', syncIndicator);
  }, [syncIndicator]);

  return (
    <div className="hero-showcase">
      <div className="hero-tabs-wrap">
        <div
          ref={tabsRef}
          className="hero-tabs"
          role="group"
          aria-label="Preview demo by business type"
        >
          {items.map((item, index) => (
            <button
              key={item.slug}
              ref={el => {
                tabRefs.current[index] = el;
              }}
              type="button"
              className="hero-tab"
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              {item.kind}
            </button>
          ))}
          {clipInset && (
            <div
              className="hero-tabs-overlay"
              aria-hidden="true"
              style={{ clipPath: clipInset }}
            >
              {items.map(item => (
                <span key={item.slug} className="hero-tab-overlay-item">
                  {item.kind}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <figure>
        <Link
          className="stage-link"
          href={`/${active.slug}/`}
          aria-label={`Open the ${active.name} demo`}
        >
          <div className="stage" aria-hidden="true">
            <div className="desktop">
              <div className="browser">
                <BrowserDots />
                <span className="browser-url">{active.slug}.demo</span>
              </div>
              <div className="stage-layers">
                {items.map((item, index) =>
                  item.previewImage ? (
                    <Image
                      key={item.slug}
                      className="shot stage-layer"
                      data-active={index === activeIndex}
                      src={item.previewImage}
                      alt=""
                      width={1200}
                      height={760}
                      priority={index === 0}
                    />
                  ) : null,
                )}
              </div>
            </div>
            <div className="phone">
              <div className="stage-layers stage-layers-phone">
                {items.map((item, index) =>
                  item.mobilePreviewImage ? (
                    <Image
                      key={item.slug}
                      className="shot stage-layer stage-layer-phone"
                      data-active={index === activeIndex}
                      src={item.mobilePreviewImage}
                      alt=""
                      width={390}
                      height={780}
                      priority={index === 0}
                    />
                  ) : null,
                )}
              </div>
            </div>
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
