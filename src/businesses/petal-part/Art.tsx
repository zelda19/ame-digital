export default function SalonArt({ variant }: { variant: number }) {
  return variant % 2 === 0 ? (
    <>
      <path fill="#efe0d8" d="M0 0h320v200H0z" />
      <path fill="#c69b86" d="M0 150h320v50H0z" />
      <path d="M95 147V78a52 52 0 0 1 104 0v69z" fill="#fbf6f0" stroke="#966755" strokeWidth="4" />
      <path d="M107 107h80v37q0 14-14 14h-52q-14 0-14-14z" fill="#854e45" />
      <path d="M147 156v25m-20 0h40M249 163v-52m0 22-18-16m18 10 20-22" fill="none" stroke="#594a37" strokeWidth="4" />
    </>
  ) : (
    <>
      <path fill="#f5eae3" d="M0 0h320v200H0z" />
      <circle cx="118" cy="100" r="64" fill="#fbf6f0" stroke="#966755" strokeWidth="4" />
      <path d="M84 114c0-30 16-50 34-50s34 20 34 50c-8-10-18-14-34-14s-26 4-34 14Z" fill="#6b3e36" />
      <circle cx="118" cy="104" r="18" fill="#dfc1b3" />
      <rect x="206" y="48" width="66" height="104" rx="12" fill="#efe0d8" stroke="#854e45" strokeWidth="3.5" />
      <path d="M222 70h34M222 84h34M222 98h34M222 112h24" stroke="#854e45" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="239" cy="134" r="7" fill="#c69b86" />
    </>
  );
}
