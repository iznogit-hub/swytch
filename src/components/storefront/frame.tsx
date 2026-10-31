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
    <div id={id} style={style} className={`st-card ${className}`}>
      {children}
    </div>
  );
}

export function Rule() {
  return <div className="ls-rule" aria-hidden="true" />;
}
