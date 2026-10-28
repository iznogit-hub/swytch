import { SERVANT, SOVEREIGN } from "@/config/storefront";

function PaintDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff1cc" />
        <stop offset="0.45" stopColor="#e0b85a" />
        <stop offset="1" stopColor="#7a5424" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff6df" />
        <stop offset="0.35" stopColor="#e7d3a1" stopOpacity="0.15" />
        <stop offset="1" stopColor="#8e1b2c" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${id}-void`} cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor="#3a2430" />
        <stop offset="1" stopColor="#07060a" />
      </radialGradient>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2" />
      </filter>
    </defs>
  );
}

export function HouseMark() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 38,
        height: 38,
        borderRadius: "50%",
        backgroundColor: "#1d4ed8",
        border: "2.5px solid #090d16",
        boxShadow: "2px 2px 0px #090d16",
        color: "#ffffff",
        fontFamily: "var(--font-comic-title)",
        fontSize: "1.25rem",
        letterSpacing: "0.04em",
        userSelect: "none",
      }}
      title="Loyalties Comics Group"
    >
      ★L
    </div>
  );
}

export function CoverPlate() {
  return (
    <svg viewBox="0 0 240 360" aria-hidden="true">
      <PaintDefs id="cover" />
      <rect width="240" height="360" fill="#10090e" />
      <path d="M-10 40 C40 10 90 80 150 30 C190 0 230 50 260 20 L260 110 C180 150 90 70 20 130 Z" fill="#8e1b2c" opacity="0.9" />
      <path d="M-20 70 C50 40 80 120 160 60 C210 30 240 80 270 50" fill="none" stroke="#f0d7a2" strokeWidth="14" strokeLinecap="round" opacity="0.85" />
      <path d="M18 20 C40 8 200 14 222 28 L228 40 L12 48 Z" fill="url(#cover-gold)" opacity="0.9" />
      <path d="M46 150 C46 92 194 92 194 168 C194 250 168 300 120 312 C72 300 46 246 46 168 Z" fill="url(#cover-void)" />
      <path d="M52 156 C58 100 184 104 188 168" fill="none" stroke="#fff1cc" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <path d="M78 196 C96 176 144 176 162 198 C150 214 90 214 78 196 Z" fill="#8e1b2c" />
      <path d="M120 188 L146 230 L120 218 L94 230 Z" fill="none" stroke="#e7d3a1" strokeWidth="3" />
      <path d="M28 300 C70 286 120 318 210 292" fill="none" stroke="#e7d3a1" strokeWidth="8" strokeLinecap="round" />
      <path d="M48 322 C90 310 150 334 196 314" fill="none" stroke="#8e1b2c" strokeWidth="5" strokeLinecap="round" />
      <circle cx="36" cy="250" r="4" fill="#e7d3a1" opacity="0.7" />
      <circle cx="206" cy="180" r="3" fill="#f6efe4" opacity="0.55" />
    </svg>
  );
}

export function SovereignFigure() {
  return (
    <figure className="ls-mascot">
      <svg className="ls-float" viewBox="0 0 240 320" role="img" aria-label={`${SOVEREIGN.name}, ${SOVEREIGN.title}`}>
        <PaintDefs id="sov" />
        <path d="M18 250 C40 150 70 170 120 150 C180 168 200 150 228 240 L214 308 H28 Z" fill="#14090f" />
        <path d="M36 230 C70 188 170 188 206 232 L198 268 H44 Z" fill="#8e1b2c" />
        <path d="M48 236 C80 206 160 206 194 238" fill="none" stroke="#fff1cc" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        <path d="M62 78 C78 28 108 18 120 22 C132 16 164 30 178 78 C168 96 72 98 62 78 Z" fill="#8e1b2c" />
        <path d="M74 70 L96 36 L112 68 L122 24 L136 66 L158 34 L170 74" fill="none" stroke="url(#sov-gold)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M78 118 C78 70 162 70 164 130 C166 190 146 214 120 216 C90 214 76 186 78 118 Z" fill="url(#sov-void)" />
        <path d="M84 124 C88 86 112 78 120 92" fill="none" stroke="#fff6df" strokeWidth="4" strokeLinecap="round" />
        <path d="M156 150 C168 120 176 150 164 176" fill="none" stroke="#8e1b2c" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
        <ellipse cx="104" cy="140" rx="14" ry="18" fill="#3a1458" transform="rotate(-8 104 140)" />
        <ellipse cx="146" cy="138" rx="13" ry="17" fill="#3a1458" transform="rotate(8 146 138)" />
        <ellipse cx="104" cy="140" rx="5" ry="7" fill="#b06cff" transform="rotate(-8 104 140)" />
        <ellipse cx="146" cy="138" rx="5" ry="7" fill="#b06cff" transform="rotate(8 146 138)" />
        <path d="M86 108 C100 98 140 98 156 108" fill="none" stroke="#2a241c" strokeWidth="5" strokeLinecap="round" />
        <path d="M58 214 C48 230 42 248 50 262" fill="none" stroke="#e7d3a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M188 214 C198 230 204 248 196 262" fill="none" stroke="#e7d3a1" strokeWidth="4" strokeLinecap="round" />
        <path d="M108 134 C112 128 116 132 114 138" fill="none" stroke="#e7d3a1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M120 152 L110 172 H130 Z" fill="#07060a" />
        <path d="M98 184 C104 176 136 176 144 186 C140 200 102 200 98 184 Z" fill="#1a1214" stroke="#e7d3a1" strokeWidth="2" />
        <path d="M108 184 V198 M118 182 V200 M128 184 V198" stroke="#c6a15a" strokeWidth="2" strokeLinecap="round" />
        <path d="M40 210 C20 180 30 140 18 120" fill="none" stroke="#e7d3a1" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      </svg>
      <figcaption>
        <p className="ls-kicker">{SOVEREIGN.office}</p>
        <h3>{SOVEREIGN.name}</h3>
        <p>{SOVEREIGN.title}</p>
        <p>{SOVEREIGN.caption}</p>
        <p>&ldquo;{SOVEREIGN.quote}&rdquo;</p>
      </figcaption>
    </figure>
  );
}

export function ServantFigure() {
  return (
    <figure className="ls-mascot">
      <svg className="ls-float ls-delay" viewBox="0 0 240 320" role="img" aria-label={`${SERVANT.name}, ${SERVANT.title}`}>
        <PaintDefs id="srv" />
        <path d="M120 36 C70 70 48 130 58 190 C70 250 92 292 120 312 C150 290 176 246 184 188 C196 120 168 64 120 36 Z" fill="#120910" />
        <path d="M92 48 C92 20 156 18 160 56 C164 96 150 140 120 150 C90 140 88 90 92 48 Z" fill="#1a1016" />
        <path d="M98 46 C104 24 150 22 156 52" fill="none" stroke="#fff6df" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M126 34 C146 30 158 48 150 64" fill="none" stroke="#e7d3a1" strokeWidth="3" strokeLinecap="round" />
        <path d="M112 58 L116 70 L112 74 L108 70 Z" fill="#c6a15a" />
        <path d="M148 62 L152 74 L148 78 L144 74 Z" fill="#c6a15a" />
        <path d="M108 92 C116 86 132 88 136 98" fill="none" stroke="#f6efe4" strokeWidth="2" strokeLinecap="round" />
        <path d="M86 168 C70 210 78 260 120 286" fill="none" stroke="#8e1b2c" strokeWidth="16" strokeLinecap="round" />
        <path d="M148 176 H188 C196 176 198 214 176 220 H150 Z" fill="#10090e" stroke="#e7d3a1" strokeWidth="2" />
        <path d="M168 186 L184 206 L166 198 L152 210 Z" fill="#8e1b2c" />
        <path d="M168 186 L180 200" fill="none" stroke="#fff1cc" strokeWidth="1.5" />
        <path d="M54 168 C48 150 62 142 66 160 C70 176 58 184 54 168 Z" fill="#e7d3a1" className="ls-flame" />
        <path d="M60 176 V230" stroke="#c6a15a" strokeWidth="6" strokeLinecap="round" />
        <path d="M78 214 C110 200 150 214 176 202" fill="none" stroke="#f0d7a2" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </svg>
      <figcaption>
        <p className="ls-kicker">{SERVANT.office}</p>
        <h3>{SERVANT.name}</h3>
        <p>{SERVANT.title}</p>
        <p>{SERVANT.caption}</p>
      </figcaption>
    </figure>
  );
}
