"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden className="t-progress" style={{ scaleX: scrollYProgress }} />;
}
