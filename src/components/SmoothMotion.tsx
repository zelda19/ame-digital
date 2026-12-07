'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const TARGETS = '.examples article, .band section, .contact section, #offerings, .gallery';

export default function SmoothMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nodes = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      el => el.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      entries => {
        let batch = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const delay = Math.min(batch * 70, 210);
          batch++;
          el.style.opacity = '';
          el.animate(
            [
              { opacity: 0, transform: 'translate3d(0, 18px, 0)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0)' },
            ],
            { duration: 640, delay, easing: EASE, fill: 'backwards' },
          );
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    for (const el of nodes) {
      el.style.opacity = '0';
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of nodes) el.style.opacity = '';
    };
  }, [pathname]);

  return null;
}
