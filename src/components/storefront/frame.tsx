import type { CSSProperties, ReactNode } from "react";

export function Frame({
  children,
  className = "",
  id,
  style,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
}) {
  return (
    <div id={id} style={style} className={`ls-frame ${className}`}>
      <span className="ls-paint" aria-hidden="true" />
      <span className="ls-corner nw" aria-hidden="true" />
      <span className="ls-corner ne" aria-hidden="true" />
      <span className="ls-corner sw" aria-hidden="true" />
      <span className="ls-corner se" aria-hidden="true" />
      {children}
    </div>
  );
}

export function Rule() {
  return <div className="ls-rule" aria-hidden="true" />;
}
