'use client';

import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  charIntervalMs?: number;
  className?: string;
}

export function TypewriterText({
  text,
  charIntervalMs = 45,
  className,
}: TypewriterTextProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    if (reducedMotion) {
      rafId = requestAnimationFrame(() => {
        setCount(text.length);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const startTime = performance.now();
    let lastCount = 0;

    const tick = (now: number) => {
      const nextCount = Math.min(text.length, Math.floor((now - startTime) / charIntervalMs));
      if (nextCount !== lastCount) {
        lastCount = nextCount;
        setCount(nextCount);
      }
      if (nextCount < text.length) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [text, charIntervalMs]);

  const isComplete = count >= text.length;

  return (
    <span className={className} style={{ display: 'grid' }}>
      <span
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {text}
      </span>
      <span aria-hidden="true" style={{ gridArea: '1 / 1', visibility: 'hidden' }}>
        {text}
      </span>
      <span aria-hidden="true" style={{ gridArea: '1 / 1' }}>
        {text.slice(0, count)}
        {!isComplete && (
          <span
            style={{
              display: 'inline-block',
              width: '0.08em',
              height: '0.85em',
              marginLeft: '0.08em',
              verticalAlign: '-0.06em',
              backgroundColor: 'currentColor',
              opacity: 0.75,
            }}
          />
        )}
      </span>
    </span>
  );
}
