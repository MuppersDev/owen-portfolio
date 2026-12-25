import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function Closing() {
  return (
    <section className="py-36 text-center">
      <Reveal className="wrap">
        <h2 className="h2">
          <span className="glow">Hiring? Let&apos;s talk.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-mut">I&apos;m open to entry-level roles and project work.</p>
        <Link href="/contact" className="btn mt-8">Contact me</Link>
      </Reveal>
    </section>
  );
}
