import type { Metadata } from "next";
import Resume from "@/components/Resume";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return <Resume />;
}
