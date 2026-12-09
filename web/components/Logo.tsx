// Questline mark: one continuous route with three milestone knots, ending in a marker.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--ink)" />
      <path
        d="M6 24 C 10 24, 10 16, 14 16 S 18 8, 22 8"
        fill="none"
        stroke="var(--thread)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="3.2 2.6"
      />
      <circle cx="6.5" cy="24" r="2.4" fill="var(--paper)" />
      <circle cx="14" cy="16" r="2.4" fill="var(--paper)" />
      <circle cx="22" cy="8" r="2.4" fill="var(--sun)" />
      <path d="M25 6.5 l3 -1.5 v5 l-3 -1.5z" fill="var(--sun)" />
    </svg>
  );
}
