import type { Metadata } from "next";
import About from "@/components/About";
import Skills from "@/components/Skills";
import BeyondResume from "@/components/BeyondResume";
import Closing from "@/components/ui/Closing";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <About />
      <Skills />
      <BeyondResume />
      <Closing />
    </>
  );
}
