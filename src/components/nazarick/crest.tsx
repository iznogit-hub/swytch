export function Crest({ className = "nz-seal" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 92 92" aria-hidden="true">
      <circle cx="46" cy="46" r="42" fill="none" stroke="#d4b06a" strokeWidth="1.2" />
      <circle cx="46" cy="46" r="34" fill="none" stroke="#8e1b2c" strokeWidth="3" />
      <path d="M46 16 L58 38 L80 42 L64 58 L68 78 L46 68 L24 78 L28 58 L12 42 L34 38 Z" fill="none" stroke="#f0d7a2" strokeWidth="1.2" />
      <rect x="42" y="36" width="8" height="22" fill="#6d4ea3" />
      <circle cx="46" cy="34" r="4" fill="#d4b06a" />
    </svg>
  );
}
