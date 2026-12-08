/** Friendly illustrated female assistant avatar for Aditi (inline SVG, no external image). */
export function AditiAvatar({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Aditi">
      <circle cx="32" cy="32" r="32" fill="#ffffff" />
      <circle cx="32" cy="32" r="30" fill="#e7f3ee" />
      {/* hair back + bun */}
      <circle cx="32" cy="15" r="7" fill="#2b1d16" />
      <path d="M14 34c0-12 8-20 18-20s18 8 18 20v12H14z" fill="#2b1d16" />
      {/* neck + shoulders (green top) */}
      <rect x="27" y="40" width="10" height="8" rx="3" fill="#c98f6b" />
      <path d="M12 64c1-10 9-16 20-16s19 6 20 16z" fill="#0f5d4f" />
      <path d="M27 48l5 6 5-6" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* face */}
      <ellipse cx="32" cy="32" rx="12" ry="13.5" fill="#d9a07a" />
      {/* fringe */}
      <path d="M19.5 29c2-8 8-11.5 13-11.5 6 0 11 4 12 11-5-1-10-4-12.5-7.5C30 25 25 28 19.5 29z" fill="#2b1d16" />
      {/* eyes, smile, bindi */}
      <circle cx="27.5" cy="33" r="1.4" fill="#2b1d16" />
      <circle cx="36.5" cy="33" r="1.4" fill="#2b1d16" />
      <path d="M28 38.5c2.4 2.2 5.6 2.2 8 0" fill="none" stroke="#8a3b2b" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="27.6" r="1" fill="#b3262d" />
      {/* headset */}
      <path d="M19 33c0-8 5.8-14 13-14s13 6 13 14" fill="none" stroke="#0f5d4f" strokeWidth="2" />
      <rect x="16.5" y="31" width="4.5" height="7" rx="2" fill="#0f5d4f" />
      <path d="M19 38c1 4 5 5.5 9 5.5" fill="none" stroke="#0f5d4f" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
