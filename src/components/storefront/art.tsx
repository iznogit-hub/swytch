import { MASCOT_SERVANT_NAME, MASCOT_SOVEREIGN_NAME } from "@/config/storefront";

export function HouseMark() {
  return (
    <svg className="ls-mark-svg" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M5 31 V15 L18 5 L31 15 V31" fill="none" stroke="#e7d3a1" strokeWidth="1.4" />
      <path d="M13 31 V20 H23 V31" fill="none" stroke="#8e1b2c" strokeWidth="1.4" />
      <circle cx="18" cy="15" r="2.2" fill="#c6a15a" />
    </svg>
  );
}

export function CoverPlate() {
  return (
    <svg viewBox="0 0 240 360" aria-hidden="true">
      <rect x="18" y="18" width="204" height="324" fill="none" stroke="#e7d3a1" strokeWidth="1.2" />
      <rect x="28" y="28" width="184" height="304" fill="none" stroke="#8e1b2c" strokeWidth="3" />
      <path d="M120 78 L168 150 L120 132 L72 150 Z" fill="none" stroke="#e7d3a1" />
      <circle cx="120" cy="188" r="28" fill="none" stroke="#c6a15a" />
      <path d="M120 168 V208 M100 188 H140" stroke="#8e1b2c" />
      <path d="M70 250 H170" stroke="#e7d3a1" strokeOpacity="0.7" />
      <path d="M78 286 H162" stroke="#e7d3a1" strokeOpacity="0.8" />
      <path d="M96 300 H144" stroke="#8e1b2c" />
    </svg>
  );
}

export function SovereignFigure() {
  return (
    <figure className="ls-mascot">
      <svg className="ls-float" viewBox="0 0 240 320" role="img" aria-label={`${MASCOT_SOVEREIGN_NAME}, a crowned skull`}>
        <circle cx="120" cy="128" r="78" fill="none" stroke="#c6a15a" strokeOpacity="0.45" />
        <path d="M48 214 L120 168 L192 214 L206 308 H34 Z" fill="#140c12" stroke="#e7d3a1" />
        <path d="M78 214 H162 L170 250 H70 Z" fill="#8e1b2c" stroke="#e7d3a1" />
        <path d="M74 86 L92 42 L108 78 L120 28 L132 78 L148 42 L166 86 L156 102 H84 Z" fill="#8e1b2c" stroke="#e7d3a1" />
        <circle cx="120" cy="34" r="5" fill="#c6a15a" />
        <ellipse cx="120" cy="146" rx="52" ry="58" fill="#1a1218" stroke="#f0d7a2" strokeWidth="2" />
        <ellipse cx="100" cy="140" rx="13" ry="16" fill="#07060a" stroke="#8e1b2c" />
        <ellipse cx="140" cy="140" rx="13" ry="16" fill="#07060a" stroke="#8e1b2c" />
        <path d="M120 150 L112 170 H128 Z" fill="#07060a" />
        <rect x="98" y="176" width="44" height="18" fill="none" stroke="#e7d3a1" />
        <path d="M106 176 V194 M114 176 V194 M122 176 V194 M130 176 V194" stroke="#c6a15a" />
      </svg>
      <figcaption>
        <p className="ls-kicker">Skull sovereign</p>
        <h3>{MASCOT_SOVEREIGN_NAME}</h3>
        <p>He keeps the standard of the tomb. A crown, a collar, and no living face.</p>
      </figcaption>
    </figure>
  );
}

export function ServantFigure() {
  return (
    <figure className="ls-mascot">
      <svg className="ls-float ls-delay" viewBox="0 0 240 320" role="img" aria-label={`${MASCOT_SERVANT_NAME}, who serves the sovereign`}>
        <path d="M120 46 C78 78 62 120 70 168 C78 214 96 250 120 308 C144 250 162 214 170 168 C178 120 162 78 120 46 Z" fill="#140c12" stroke="#e7d3a1" />
        <path d="M86 92 C86 60 154 60 154 92 L146 150 H94 Z" fill="#1a1218" stroke="#c6a15a" />
        <path d="M104 78 H136" stroke="#e7d3a1" />
        <path d="M128 70 C140 70 146 82 140 90" fill="none" stroke="#e7d3a1" />
        <circle cx="112" cy="108" r="2" fill="#e7d3a1" />
        <circle cx="128" cy="108" r="2" fill="#e7d3a1" />
        <rect x="150" y="168" width="36" height="52" fill="#100910" stroke="#e7d3a1" />
        <path d="M168 176 L180 196 L168 190 L156 196 Z" fill="none" stroke="#8e1b2c" />
        <rect x="58" y="188" width="10" height="36" fill="#c6a15a" />
        <ellipse className="ls-flame" cx="63" cy="180" rx="7" ry="10" fill="#8e1b2c" stroke="#f0d7a2" />
        <path d="M96 210 H144" stroke="#8e1b2c" />
      </svg>
      <figcaption>
        <p className="ls-kicker">In his service</p>
        <h3>{MASCOT_SERVANT_NAME}</h3>
        <p>She keeps the card, the candle, and the counsel he does not speak aloud.</p>
      </figcaption>
    </figure>
  );
}
