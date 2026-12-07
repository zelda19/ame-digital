'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from './Icons';

export default function DemoCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      const next = fine.matches && !reduce.matches;
      setEnabled(next);
      if (!next) {
        delete document.documentElement.dataset.demoCursor;
        setVisible(false);
        setPressed(false);
      }
    };

    syncEnabled();
    fine.addEventListener('change', syncEnabled);
    reduce.addEventListener('change', syncEnabled);
    return () => {
      fine.removeEventListener('change', syncEnabled);
      reduce.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let active = false;

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      if (wrapRef.current) {
        wrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (Math.abs(tx - x) > 0.15 || Math.abs(ty - y) > 0.15) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const hide = () => {
      if (!active) return;
      active = false;
      delete document.documentElement.dataset.demoCursor;
      setVisible(false);
      setPressed(false);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        hide();
        return;
      }
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');
      if (!target) {
        hide();
        return;
      }

      tx = e.clientX;
      ty = e.clientY;
      const next = target.dataset.cursor ?? '';
      if (next) setLabel(next);

      if (!active) {
        active = true;
        document.documentElement.dataset.demoCursor = 'active';
        x = tx;
        y = ty;
        if (wrapRef.current) {
          wrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
        setVisible(true);
      }
      schedule();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && active) setPressed(true);
    };
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('blur', hide);
    document.addEventListener('pointerleave', hide);

    return () => {
      delete document.documentElement.dataset.demoCursor;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('scroll', hide);
      window.removeEventListener('blur', hide);
      document.removeEventListener('pointerleave', hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={wrapRef} className="demo-cursor" aria-hidden="true">
      <span className="demo-cursor-pill" data-visible={visible} data-pressed={pressed}>
        <span>{label}</span>
        <ArrowRight className="icon" />
      </span>
    </div>
  );
}
