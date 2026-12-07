import type { BusinessImagery } from '../businesses/config';

export function BusinessArt({ imagery }: { imagery: BusinessImagery }) {
  return (
    <svg className="art" viewBox="0 0 320 200" aria-hidden="true">
      {imagery === 'salon' && (
        <>
          <path fill="#ecd7ce" d="M0 0h320v200H0z" />
          <path fill="#c69b86" d="M0 150h320v50H0z" />
          <path d="M95 147V78a52 52 0 0 1 104 0v69z" fill="#faf5ef" stroke="#966755" strokeWidth="4" />
          <path d="M107 107h80v37q0 14-14 14h-52q-14 0-14-14z" fill="#854e45" />
          <path d="M147 156v25m-20 0h40M249 163v-52m0 22-18-16m18 10 20-22" fill="none" stroke="#594a37" strokeWidth="4" />
        </>
      )}
      {imagery === 'cafe' && (
        <>
          <path fill="#95a185" d="M0 0h320v200H0z" />
          <path fill="#abb698" d="M0 0h208L0 163z" />
          <circle cx="116" cy="91" r="67" fill="#dcc9a7" />
          <path d="M153 70q53-11 37 20-7 13-29 17" fill="none" stroke="#faf0d7" strokeWidth="13" />
          <circle cx="116" cy="88" r="48" fill="#faf0d7" />
          <circle cx="116" cy="88" r="40" fill="#946040" />
          <path d="M116 112q-42-28-16-36 12-3 16 9 13-19 27-7 7 11-27 34" fill="#eed0a3" />
          <ellipse cx="242" cy="144" rx="50" ry="41" fill="#e1caaa" />
          <circle cx="242" cy="141" r="30" fill="#bc844a" />
          <path d="M226 139q21-24 34 0t-22 14q-8-6 7-14" fill="none" stroke="#75462a" strokeWidth="3" />
        </>
      )}
      {imagery === 'bike' && (
        <>
          <path fill="#292b28" d="M0 0h320v200H0z" />
          <path d="M0 169h320M0 183h320M0 24h174" stroke="#5d6055" />
          <circle cx="79" cy="132" r="40" fill="none" stroke="#ded7c5" strokeWidth="3" />
          <circle cx="246" cy="132" r="40" fill="none" stroke="#ded7c5" strokeWidth="3" />
          <path d="M79 132l59-75 39 75H79l131-69-72-6 108 75-38-94h22M122 52h37" fill="none" stroke="#f88a54" strokeWidth="6" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export function ArtFigure({
  imagery,
  caption = 'Original illustration',
}: {
  imagery: BusinessImagery;
  caption?: string;
}) {
  return (
    <figure>
      <BusinessArt imagery={imagery} />
      <figcaption>{caption} · photography placeholder</figcaption>
    </figure>
  );
}
