import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Tilt from "@/components/fx/Tilt";
import Reveal from "@/components/ui/Reveal";
import TidelineWalkthrough from "@/components/TidelineWalkthrough";
import PageHero from "@/components/ui/PageHero";
import Closing from "@/components/ui/Closing";

export const metadata: Metadata = {
  title: "Tideline case study",
  description: "A launcher and flipping dashboard for Old School RuneScape, from idea to public release.",
};

const meta = [
  ["My role", "Product, design, testing, release"],
  ["Built with", "AI coding tools, Svelte, C++, Python"],
  ["Based on", "Bolt by Adamcake (AGPLv3)"],
  ["Status", "Public releases on GitHub"],
];

const decisions = [
  ["Trust before features", "Sign-in happens on the game company's own page. The launcher adds no analytics and never stores a password."],
  ["Updates people can rely on", "One installer, and updates are signed and checked before they run."],
  ["A name of its own", "The brand avoids the game's trademarks, credits the project it's built on and says it isn't affiliated."],
];

export default function TidelinePage() {
  return (
    <article>
      <PageHero title="Tideline" lead="Every game account in one launcher, with a dashboard that tracks what your trading earns." image="/images/korea/image4.jpg">
        <a href="/demo/wall.html" target="_blank" rel="noopener" className="btn max-md:hidden">Try the dashboard</a>
        <a href="https://github.com/tidelinegp/tideline" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View on GitHub</a>
        <Link href="/work" className="btn btn-ghost">Back to all work</Link>
      </PageHero>

      <Tilt className="mx-auto mt-16 max-w-4xl px-5">
        <Image src="/images/tideline/launcher.webp" alt="The Tideline launcher" width={2000} height={1371} loading="eager" unoptimized className="h-auto w-full rounded-2xl border border-line shadow-2xl" />
      </Tilt>

      <div className="wrap">
        <dl className="mt-16 grid grid-cols-2 gap-x-6 border-y border-line md:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label} className="py-5">
              <dt className="text-sm text-mut">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <Reveal className="mt-24 grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <h2 className="h2">The problem</h2>
          <div className="space-y-4 text-lg text-mut">
            <p>Playing several characters meant digging through menus to switch between them. Working out whether trading was making money meant a separate set of tools.</p>
            <p>I wanted one place for both, that looked good enough to leave open all day.</p>
          </div>
        </Reveal>

        <h2 className="mt-24 h2">What I built</h2>
        <TidelineWalkthrough />

        <h2 className="mt-24 h2">Decisions that mattered</h2>
        <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {decisions.map(([title, text]) => (
            <Reveal key={title}>
              <h3 className="text-[26px]">{title}</h3>
              <p className="mt-2 text-mut">{text}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-sm text-mut">
          Tideline is an unofficial fan project, not affiliated with or endorsed by Jagex. Screenshots use sample names.
        </p>
      </div>
      <Closing />
    </article>
  );
}
