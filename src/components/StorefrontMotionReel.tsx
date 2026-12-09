'use client';

import { useEffect, useRef } from 'react';

export default function StorefrontMotionReel() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let unmount: (() => void) | null = null;
    let loaded = false;

    const load = () => {
      if (loaded || disposed) return;
      loaded = true;
      import('./storefrontReelEngine').then(({ mountStorefrontReel }) => {
        if (disposed) return;
        unmount = mountStorefrontReel(canvas);
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => {
        disposed = true;
        unmount?.();
      };
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(canvas);

    return () => {
      disposed = true;
      observer.disconnect();
      unmount?.();
    };
  }, []);

  return (
    <section
      className="wrap section motion-reel-section"
      aria-label="Ame Digital storefront motion reel"
    >
      <div className="motion-reel-head">
        <h2>Go online, built to feel effortless</h2>
        <p>A quick look at what a phone-friendly storefront shows customers.</p>
      </div>

      <div className="motion-reel-frame">
        <canvas
          ref={canvasRef}
          width={960}
          height={540}
          className="motion-reel-canvas"
          role="img"
          aria-label="Looping Ame Digital storefront animation: Go Online toggle, one page with services, prices, and hours, and the Ame Digital end card"
        />
      </div>
    </section>
  );
}
