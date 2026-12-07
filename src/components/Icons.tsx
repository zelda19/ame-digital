export function ArrowRight({ className = 'icon arrow' }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8h9M8.5 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeft() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.5 8h-9M7.5 4l-4 4 4 4" />
    </svg>
  );
}

export function BrowserDots() {
  return (
    <svg width="34" height="8" viewBox="0 0 34 8" aria-hidden="true">
      <circle cx="4" cy="4" r="3" fill="currentColor" opacity=".8" />
      <circle cx="15" cy="4" r="3" fill="currentColor" opacity=".5" />
      <circle cx="26" cy="4" r="3" fill="currentColor" opacity=".3" />
    </svg>
  );
}
