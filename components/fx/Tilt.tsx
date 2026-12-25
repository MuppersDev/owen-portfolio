"use client";

import { ReactNode, useEffect, useRef } from "react";

export default function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      const k = Math.min(1, Math.max(0, (innerHeight - el.getBoundingClientRect().top) / (innerHeight * 0.75)));
      el.style.setProperty("--rx", `${(16 * (1 - k)).toFixed(2)}deg`);
      el.style.setProperty("--sc", (0.92 + 0.08 * k).toFixed(3));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className={`t-tilt ${className}`}>
      {children}
    </div>
  );
}
