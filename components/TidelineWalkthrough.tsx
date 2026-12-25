"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "One list of accounts",
    text: "A sidebar holds every account and character, shows which are running, and launches any of them in two clicks.",
    src: "/images/tideline/launcher.webp",
  },
  {
    title: "A goal you can watch",
    text: "Profit counts toward a target, with the pace, the next milestone and a rank that levels up as you earn.",
    src: "/images/tideline/goal.webp",
  },
  {
    title: "The market at a glance",
    text: "Category indexes start at 100, so a rune and a potion can be compared fairly over two weeks.",
    src: "/images/tideline/market.webp",
  },
];

export default function TidelineWalkthrough() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
      <div className="sticky top-[76px] z-10 h-[34vh] self-start lg:top-28 lg:h-[min(520px,70vh)]">
        <div className="relative h-full">
        {steps.map((step, i) => (
          <Image
            key={step.src}
            src={step.src}
            alt={step.title}
            fill
            loading="eager"
            unoptimized
            className={`rounded-xl object-contain transition duration-700 ${i === active ? "opacity-100" : "translate-y-6 scale-95 opacity-0"}`}
          />
        ))}
        </div>
      </div>

      <div>
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-55% 0px -40% 0px" }}
            className={`flex min-h-[56vh] flex-col justify-center transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-35"}`}
          >
            <h3 className="h3">{step.title}</h3>
            <p className="mt-3 text-mut">{step.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
