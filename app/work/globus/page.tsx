import type { Metadata } from "next";
import GlobusCaseStudy from "@/components/GlobusCaseStudy";

export const metadata: Metadata = { title: "GLO-BUS case study" };

export default function GlobusPage() {
  return <GlobusCaseStudy />;
}
