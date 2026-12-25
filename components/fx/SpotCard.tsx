"use client";

import { ReactNode } from "react";

export default function SpotCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`t-card ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
