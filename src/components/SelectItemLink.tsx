'use client';

import type { ReactNode } from 'react';

export default function SelectItemLink({
  itemLabel,
  className = 'item-pick',
  children,
}: {
  itemLabel: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#visit"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent('demo-select-item', { detail: itemLabel }));
      }}
    >
      {children}
    </a>
  );
}
