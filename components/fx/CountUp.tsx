"use client";

import { useEffect, useState } from "react";

export default function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  // Server and first render show the real number, so it is right without JavaScript.
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start - 400) / 1300));
      setValue(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return <>{value.toFixed(decimals)}</>;
}
