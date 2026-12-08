export default function CafeItemArt({ index }: { index: number }) {
  const variant = index % 4;
  return (
    <svg className="cafe-item-art" width="40" height="40" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="8" fill="#d4e9e2" />
      {variant === 0 && (
        <>
          <path d="M14 15h16l-2 19H16z" fill="#ffffff" stroke="#1e3932" strokeWidth="2" />
          <path d="M15 21h14l-1 10H16z" fill="#b87d4b" />
          <path d="M24 9l-2 12" stroke="#006241" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {variant === 1 && (
        <>
          <path d="M12 18h17v6a8.5 8.5 0 0 1-17 0z" fill="#006241" stroke="#1e3932" strokeWidth="2" />
          <path d="M29 20h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#1e3932" strokeWidth="2" />
          <path d="M11 32h19" stroke="#1e3932" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {variant === 2 && (
        <>
          <circle cx="22" cy="22" r="11" fill="#cba258" stroke="#1e3932" strokeWidth="2" />
          <path d="M17 22a5 5 0 0 1 10 0 3.5 3.5 0 0 1-7 0" fill="none" stroke="#1e3932" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {variant === 3 && (
        <>
          <path d="M14 14h16l-2 20H16z" fill="#e9f5f0" stroke="#1e3932" strokeWidth="2" />
          <circle cx="22" cy="24" r="4.5" fill="#cba258" />
          <path d="M19 14h6" stroke="#006241" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
