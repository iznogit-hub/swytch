export function PublisherSeal({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <span className="cb-seal">
      <svg className="cb-crest" viewBox="0 0 64 72" aria-hidden="true">
        <path
          d="M32 3 L58 14 V36 C58 52 46 64 32 69 C18 64 6 52 6 36 V14 Z"
          fill="var(--cb-crimson)"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path d="M20 20 H27 L35 42 V20 H44 V52 H36 L28 30 V52 H20 Z" fill="var(--cb-bone, #f6efe4)" />
      </svg>
      {wordmark ? <span className="cb-wordmark">LOYALTIES.SPACE</span> : null}
    </span>
  );
}
