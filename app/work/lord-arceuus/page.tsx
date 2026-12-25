import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/ui/PageHero";
import Closing from "@/components/ui/Closing";

export const metadata: Metadata = {
  title: "Lord Arceuus case study",
  description: "A Discord bot and brand for Ward, an Old School RuneScape clan: points, rank ups, submissions and boss records.",
};

const screens = [
  {
    title: "Post a drop, get credit",
    text: "A member posts a screenshot or forwards a drop and tags the team. Staff accept or deny it, shards are shared out and rank ups happen on their own.",
    image: "/images/ward/profile-panel.webp",
    alt: "A member profile card showing rank, shards, drops and splits",
  },
  {
    title: "Nothing gets lost",
    text: "Every drop and split is kept: a loot log, the biggest of each and who you play with most.",
    image: "/images/ward/lootlog-panel.webp",
    alt: "A loot log with biggest drop, biggest split and most frequent teammates",
  },
  {
    title: "Something new each month",
    text: "Wardens set challenges. Finishing them earns a relic, and collecting every relic opens a final run called the Inner Ward.",
    image: "/images/ward/wards-panel.webp",
    alt: "Monthly Ward challenges with progress bars and collected relics",
  },
  {
    title: "Records worth chasing",
    text: "Personal bests go on clan leaderboards, with gold, silver and bronze for the top three.",
    image: "/images/ward/records-panel.webp",
    alt: "Clan records for boss times with medals",
  },
];

const posters = [
  ["ranks-left", "Recruitment poster: climb the ten ranks"],
  ["raids", "Recruitment poster: raid together"],
  ["drops", "Recruitment poster: every drop counts"],
  ["wardens", "Recruitment poster: face the Wardens"],
];

const decisions = [
  ["Set the ranks from real data", "I looked at about 18 months of point records from an earlier clan to see how fast people really earn, then set the ten ranks around it."],
  ["A quick first win", "The first rank up is close, so a new member sees progress early. Later ranks take much longer."],
  ["Pictures over walls of text", "Profiles, leaderboards and records are drawn as images in the game's own style, sized to read on a phone."],
  ["A person has the last word", "The bot reads and tallies, but staff approve what counts, and nobody can approve their own proof."],
];

export default function LordArceuusPage() {
  return (
    <article>
      <PageHero title="Lord Arceuus" lead="A Discord bot, and the brand around it, for an Old School RuneScape clan called Ward." image="/images/ward/arceuus-scene.webp" focus="74% center">
        <Link href="/work" className="btn btn-ghost">Back to all work</Link>
      </PageHero>

      <div className="wrap">
        <Reveal className="mt-20 grid items-center gap-10 md:grid-cols-[240px_1fr] md:gap-16">
          <Image src="/images/ward/bot.webp" alt="Lord Arceuus, the bot's character" width={512} height={512} unoptimized className="h-auto w-40 rounded-full md:w-full" />
          <div className="max-w-2xl space-y-4 text-lg">
            <p className="font-display text-[clamp(26px,3vw,38px)] leading-snug">Clan points were being tracked by hand, from screenshots posted in a channel.</p>
            <p className="text-mut">
              I wanted members to get credit without chasing anyone, and staff to spend their time playing. I decided what the bot does, how points and ranks
              work and how it looks, and built it with AI coding tools in TypeScript. It runs in the clan&apos;s Discord server.
            </p>
          </div>
        </Reveal>

        <h2 className="mt-28 h2">What members see</h2>
        {screens.map((screen, i) => (
          <Reveal key={screen.title} className={`mt-14 grid items-center gap-8 lg:gap-14 ${i % 2 ? "lg:grid-cols-[0.6fr_1.4fr]" : "lg:grid-cols-[1.4fr_0.6fr]"}`}>
            <Image src={screen.image} alt={screen.alt} width={1600} height={900} unoptimized className={`h-auto w-full rounded-xl ${i % 2 ? "lg:order-2" : ""}`} />
            <div>
              <h3 className="text-[30px]">{screen.title}</h3>
              <p className="mt-3 text-mut">{screen.text}</p>
            </div>
          </Reveal>
        ))}
        <p className="mt-6 text-sm text-mut">The names and numbers in these pictures are made up.</p>

        <Reveal className="mt-28">
          <h2 className="h2">Then it needed members</h2>
          <p className="mt-5 max-w-2xl text-lg text-mut">
            A new clan has to look worth joining. I picked the name, chose the look and made a set of recruitment posters and in-channel guides to match.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {posters.map(([file, alt]) => (
            <Image key={file} src={`/images/ward/${file}.webp`} alt={alt} width={1920} height={1080} unoptimized className="h-auto w-full rounded-xl" />
          ))}
        </div>

        <h2 className="mt-28 h2">Decisions that mattered</h2>
        <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {decisions.map(([title, text]) => (
            <Reveal key={title}>
              <h3 className="text-[26px]">{title}</h3>
              <p className="mt-2 text-mut">{text}</p>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-sm text-mut">
          Ward is a player clan and Lord Arceuus an unofficial fan project, not affiliated with or endorsed by Jagex. Game artwork belongs to Jagex.
        </p>
      </div>
      <Closing />
    </article>
  );
}
