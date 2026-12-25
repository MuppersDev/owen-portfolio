import type { Metadata } from "next";
import SwdashCaseStudy from "@/components/SwdashCaseStudy";

export const metadata: Metadata = { title: "SWDASH case study" };

export default function SwdashPage() {
  return <SwdashCaseStudy />;
}
