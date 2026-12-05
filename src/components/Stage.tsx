import type { CSSProperties, ReactNode } from "react";
export function Stage({ children, lit = 1, className = "", plain = false }: { children: ReactNode; lit?: number; className?: string; plain?: boolean }) {
  return (
    <div className={`stage ${plain ? "plain" : ""} ${className}`} style={{ "--lit": lit } as CSSProperties}>
      {!plain && <div className="beam" />}
      {!plain && <div className="fixture" />}
      <div className="shoe">{children}</div>
      
    </div>
  );
}