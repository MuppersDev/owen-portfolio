import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/fx/Tilt";
import Closing from "@/components/ui/Closing";

const summary = [
  ["Education", "B.S. Strategic Marketing", "UW–River Falls, 3.853 GPA"],
  ["International", "Korea University", "Study abroad, global business and culture"],
  ["Experience", "Administrative Assistant", "Industrial Health Services Network, 2020 to now"],
];

export default function Resume() {
  return (
    <>
      <PageHero title="Resume" lead="Marketing strategy, business operations, analytics and international experience, all in one place." image="/images/korea/image2.jpg">
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn">View full resume</a>
        <a href="/resume.pdf" download className="btn btn-ghost">Download PDF</a>
        <a href="https://www.linkedin.com/in/owen-battis/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
      </PageHero>

      <section className="pt-16">
        <Reveal className="wrap grid gap-7 md:grid-cols-3">
          {summary.map(([label, value, sub]) => (
            <div key={label} className="border-t border-line pt-5">
              <p className="text-sm text-sun">{label}</p>
              <h2 className="mt-2 text-[28px]">{value}</h2>
              <p className="mt-2 text-sm text-mut">{sub}</p>
            </div>
          ))}
        </Reveal>

        <Tilt className="mx-auto mt-16 max-w-3xl px-6">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-white shadow-[0_60px_140px_rgb(0_0_0/0.7),0_0_120px_rgb(155_132_255/0.18)]">
            <Image src="/images/resume-preview.png" alt="Preview of Owen Battis's resume" width={1200} height={1600} unoptimized loading="eager" className="h-auto w-full" />
          </a>
        </Tilt>
      </section>
      <Closing />
    </>
  );
}
