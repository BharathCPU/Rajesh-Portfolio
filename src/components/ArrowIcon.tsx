export function DoubleArrow({ className = 'ic' }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
      </svg>
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 6h9M6.5 2.5 10 6l-3.5 3.5" />
      </svg>
    </span>
  );
}

export function HeroArrow({ className = 'ah-arw' }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
        <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
        <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
  );
}
