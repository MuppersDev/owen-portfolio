import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Closing from "@/components/ui/Closing";
import ImageModal from "./ImageModal";

const achievements = [
  {
    label: "Game-to-Date Score (GTDS)",
    value: "#3 Worldwide",
  },
  {
    label: "Earnings Per Share (EPS)",
    value: "#3 Worldwide",
  },
  {
    label: "Stock Price",
    value: "#9 Worldwide",
  },
  {
    label: "Return on Equity (ROE)",
    value: "#27 Worldwide",
  },
];

const images = [
  {
    src: "/images/case-studies/globus-rankings.png",
    title: "Global Ranking Recognition",
    description:
      "Official GLO-BUS recognition confirming global performance rankings.",
  },
  {
    src: "/images/case-studies/globus-decisions.png",
    title: "Strategic Decision Dashboard",
    description:
      "Year 12 decisions showing market share, segment performance, pricing, and competitive strategy.",
  },
  {
    src: "/images/case-studies/globus-results.png",
    title: "Class Performance Comparison",
    description:
      "Final simulation comparison showing performance against competing teams.",
  },
];

export default function GlobusCaseStudy() {
  return (
    <>
      <PageHero title="GLO-BUS business simulation" lead="International Best-Strategy Invitational invitee." image="/images/korea/image2.jpg">
        <Link href="/work" className="btn btn-ghost">Back to all work</Link>
      </PageHero>

      <section className="pt-16">
        <div className="wrap">
          <Reveal>
            <p className="max-w-3xl font-display text-[clamp(24px,2.6vw,34px)] leading-snug">
              Managed a simulated global company through competitive decision making across marketing, finance, operations, R&amp;D, human resources and strategy.
            </p>
            <p className="mt-5 max-w-3xl text-mut">
              The simulation required analyzing market data, responding to competitors and maximizing long-term shareholder value.
            </p>
          </Reveal>

          <h2 className="h2 mt-24">Global rankings</h2>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.08} className="border-t border-line pt-5">
                <p className="font-display text-[84px] leading-none">{a.value.split(" ")[0]}</p>
                <p className="mt-2 text-sm text-mut">{a.label}, worldwide</p>
              </Reveal>
            ))}
          </div>

          <h2 className="h2 mt-28">Evidence and strategy</h2>
          <p className="mt-4 max-w-3xl text-mut">Documentation from the simulation showing strategic decisions, competitive positioning and final results.</p>
          <div className="mt-10 space-y-6">
            {images.map((image) => (
              <Reveal key={image.src} className="panel p-5 md:p-9">
                <h3 className="text-[30px]">{image.title}</h3>
                <p className="mt-2 text-mut">{image.description}</p>
                <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                  <ImageModal src={image.src} alt={image.title} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
