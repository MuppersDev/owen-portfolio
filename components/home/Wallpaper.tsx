"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";

const points = [
  ["Out of the way", "With no mouse or keys for a while, the data fades and only the picture is left."],
  ["Live prices", "Profit by day, progress to a goal and what to do next, from live market data."],
  ["Your pictures", "Any photo can sit behind it. This one is from my semester abroad."],
];

export default function Wallpaper() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(false);
  const [state, setState] = useState<"loading" | "resting" | "awake">("loading");
  const [scale, setScale] = useState(1);

  // The wallpaper is laid out for a monitor, so a small frame shows a wider page scaled down.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const sizer = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / 1200)));
    sizer.observe(el);
    return () => sizer.disconnect();
  }, []);

  useEffect(() => {
    // The demo tells this page when it has loaded and whether it is awake.
    const hear = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (e.data === "demo-awake") setState("awake");
      if (e.data === "demo-resting") setState("resting");
    };
    window.addEventListener("message", hear);

    // Load it only when nearly on screen, and not on phones, where it is too small to use.
    let watcher: IntersectionObserver | undefined;
    if (window.innerWidth >= 760 && box.current) {
      watcher = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setLoad(true);
            watcher?.disconnect();
          }
        },
        { rootMargin: "600px" },
      );
      watcher.observe(box.current);
    }
    return () => {
      window.removeEventListener("message", hear);
      watcher?.disconnect();
    };
  }, []);

  return (
    <section id="wallpaper" className="pt-32">
      <Reveal className="wrap text-center">
        <h2 className="h2">
          My dashboard is my <span className="glow">wallpaper.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-mut">
          Left alone, it&apos;s a photo I took in Korea and the time. One click, and a market dashboard rises out of it.
        </p>
      </Reveal>

      <div className="mx-auto mt-12 max-w-[min(1600px,max(760px,calc((100vh-220px)*16/9)))] px-5">
        <div ref={box} className="relative aspect-video overflow-hidden rounded-[18px] border border-white/20 bg-black shadow-[0_60px_140px_rgb(0_0_0/0.75),0_0_140px_rgb(255_138_92/0.2)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- the same file the demo uses, so it is only fetched once */}
          <img src="/demo/bg/korea.jpg" alt="A Korea University street with azaleas" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          {load && (
            <iframe
              ref={frame}
              src="/demo/wall.html"
              title="Playable Tideline wallpaper demo"
              style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }}
              className={`absolute left-0 top-0 max-w-none origin-top-left border-0 transition-opacity duration-700 ${state === "loading" ? "opacity-0" : "opacity-100"}`}
            />
          )}
          {state === "resting" && (
            <span className="hint pointer-events-none absolute bottom-[7%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-night/85 px-5 py-2.5 text-sm">
              Click the wallpaper to wake it
            </span>
          )}
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap justify-center gap-8 text-sm">
        {state !== "loading" && (
          <button type="button" className="link" onClick={() => frame.current?.contentWindow?.postMessage("demo-sleep", window.location.origin)}>
            Back to wallpaper
          </button>
        )}
        <a href="/demo/wall.html" target="_blank" rel="noopener" className="link max-md:hidden">
          Open full screen
        </a>
        <p className="px-5 text-center text-mut md:hidden">Open this page on a computer to play with the dashboard.</p>
      </div>
      <p className="relative mx-auto mt-3.5 max-w-3xl px-5 text-center text-[13px] text-mut">
        The real dashboard, running on a saved snapshot of market prices with made-up accounts. Nothing you do here is saved. Unofficial fan project, not affiliated with Jagex.
      </p>

      <Reveal className="wrap mt-14 grid gap-7 md:grid-cols-3">
        {points.map(([title, text]) => (
          <div key={title} className="border-t border-line pt-5">
            <h3 className="text-[26px]">{title}</h3>
            <p className="mt-2 text-sm text-mut">{text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
