import Image from "next/image";
import Link from "next/link";
import Tilt from "@/components/fx/Tilt";
import SpotCard from "@/components/fx/SpotCard";
import Reveal from "@/components/ui/Reveal";

const features = [
  {
    title: "Tideline",
    text: "A Windows launcher and flipping dashboard for Old School RuneScape. It's public, open source, and updates itself.",
    skills: "Product, design, AI-assisted development",
    link: "Read the case study",
    href: "/work/tideline",
    image: { src: "/images/tideline/launcher.webp", alt: "The Tideline launcher with accounts, characters and a Play button", width: 2000, height: 1371 },
  },
  {
    title: "Reading a market",
    text: "Inside Tideline: seven category price indexes, margins after tax, and alerts when a price drops well below its usual level.",
    skills: "Data analysis, pricing, visualization",
    link: "See how it works",
    href: "/work/tideline",
    image: { src: "/images/tideline/market.webp", alt: "Market Watch price indexes in Tideline", width: 2000, height: 1570 },
  },
  {
    title: "Lord Arceuus",
    text: "A Discord bot for a game clan: points, rank ups, submissions and boss records, plus the clan's name, look and recruitment posters.",
    skills: "Community, brand, product design",
    link: "Meet the bot",
    href: "/work/lord-arceuus",
    image: { src: "/images/ward/profile-panel.webp", alt: "A clan member profile card drawn by the bot", width: 1600, height: 900 },
  },
];

const globus = [
  ["#3", "Game-to-date score"],
  ["#3", "Earnings per share"],
  ["#9", "Stock price"],
  ["#27", "Return on equity"],
];

const gauges = [
  ["Good deal", "78%"],
  ["Neutral", "49%"],
  ["Poor deal", "21%"],
];

export default function WorkShowcase() {
  return (
    <>
      {features.map((item, i) => (
        <Reveal key={item.title} className="mt-12">
          <article className={`panel grid items-center gap-9 p-7 md:p-12 lg:gap-14 ${i % 2 ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]"}`}>
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h3 className="h3">{item.title}</h3>
              <p className="mt-4 text-mut">{item.text}</p>
              <p className="mt-4 text-sm text-sun">{item.skills}</p>
              <Link href={item.href} className="btn mt-7">{item.link}</Link>
            </div>
            <Tilt>
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                unoptimized
                className="h-auto w-full rounded-2xl border border-line shadow-[0_40px_90px_rgb(0_0_0/0.6),0_0_90px_rgb(155_132_255/0.16)]"
              />
            </Tilt>
          </article>
        </Reveal>
      ))}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Link href="/work/globus" className="block">
          <SpotCard className="panel h-full p-7 transition duration-300 hover:-translate-y-1.5 hover:border-rose md:p-11">
            <h3 className="h3">GLO-BUS simulation</h3>
            <p className="mt-3 text-mut">Ran a company&apos;s marketing, production and finance decisions against teams worldwide.</p>
            <div className="mt-7 grid grid-cols-2 gap-5">
              {globus.map(([value, label]) => (
                <div key={label} className="border-t border-line pt-3">
                  <p className="font-display text-5xl leading-none">{value}</p>
                  <p className="mt-1.5 text-[13px] text-mut">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-7 text-sun">View case study</p>
          </SpotCard>
        </Link>

        <Link href="/work/swdash" className="block">
          <SpotCard className="panel h-full p-7 transition duration-300 hover:-translate-y-1.5 hover:border-rose md:p-11">
            <h3 className="h3">SWDASH</h3>
            <p className="mt-3 text-mut">
              A community dashboard for the game Scapewatch. The game&apos;s creator recognized it and later built it into the official game.
            </p>
            <div className="mt-8 space-y-6" aria-hidden>
              {gauges.map(([label, at]) => (
                <div key={label}>
                  <p className="mb-2 text-sm text-mut">{label}</p>
                  <div className="t-gauge" style={{ "--p": at } as React.CSSProperties} />
                </div>
              ))}
            </div>
            <p className="mt-7 text-sun">View case study</p>
          </SpotCard>
        </Link>
      </div>
    </>
  );
}
