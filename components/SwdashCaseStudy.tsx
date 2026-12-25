"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SwdashDemo from "./SwdashDemo";
import PageHero from "@/components/ui/PageHero";
import Closing from "@/components/ui/Closing";

const technologies = [
  "React",
  "TypeScript",
  "UI/UX Design",
  "Data Visualization",
  "User Research",
  "Product Development",
];

export default function SwdashCaseStudy() {
  return (
    <>
      <PageHero title="SWDASH" lead="Turning player frustration into an officially integrated game tool." image="/images/korea/image16.jpg" focus="center 35%">
        <Link href="/work" className="btn btn-ghost">Back to all work</Link>
      </PageHero>

      <section className="pt-16">
        <div className="wrap">
          <p className="max-w-3xl font-display text-[clamp(24px,2.6vw,34px)] leading-snug">
            A community-built dashboard designed to simplify Scapewatch&apos;s complex systems, organize gameplay data and help players make faster, smarter decisions.
          </p>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              ["Built", "Independently developed community tool"],
              ["Designed", "Around real player workflows"],
              ["Integrated", "Adopted into the official game experience"],
            ].map(([title, text]) => (
              <div key={title} className="border-t border-line pt-5">
                <p className="font-display text-4xl">{title}</p>
                <p className="mt-2 text-sm text-mut">{text}</p>
              </div>
            ))}
          </div>

        {/* Demo */}
        <section className="mt-28">
          <h2 className="h3">Interactive Demo</h2>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-mut">
            A portfolio recreation of SWDASH using mock data. The original tool
            connects with live game information, but this demo showcases the
            interface, organization, and user experience.
          </p>

          <div className="mt-12 flex justify-center">
            <SwdashDemo />
          </div>
        </section>

        {/* Challenge & Solution */}
        <section className="mt-32">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="panel p-8 md:p-10"
            >
              <h2 className="mt-4 text-[34px]">
                Data everywhere, answers nowhere.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mut">
                Scapewatch gives players access to a lot of information, but
                it&apos;s scattered across different menus, panels, and systems.
                Players were constantly switching between screens, doing mental
                math, and losing time just trying to figure out basic things.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { icon: "🔍", text: "XP rates, kill speeds, and efficiency — all calculated by hand" },
                  { icon: "📋", text: "Barter prices and deal quality hidden behind multiple clicks" },
                  { icon: "⏱️", text: "No session tracking — players couldn't measure their own progress" },
                  { icon: "🧩", text: "Important data like food healing and damage logs had no central view" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 text-base">{item.icon}</span>
                    <p className="text-sm leading-relaxed text-mut">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="panel p-8 md:p-10"
            >
              <h2 className="mt-4 text-[34px]">
                One dashboard. Everything you need.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mut">
                SWDASH pulls live game data into a single overlay panel that
                runs alongside gameplay. Every stat, rate, and log is
                calculated automatically and organized into tabs players
                actually use.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { icon: "📊", label: "XP Tracker", text: "Live session stats, XP rates, and level-up predictions" },
                  { icon: "⚔️", label: "Slay Panel", text: "Current task, kill speed, master progression" },
                  { icon: "💰", label: "Barter Intel", text: "Price tracking, deal tagging, trade history" },
                  { icon: "🍖", label: "Food & HP", text: "Healing efficiency, overheal tracking, damage log" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 text-base">{item.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-ink">{item.label}</p>
                      <p className="text-sm text-mut">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Recognition */}
        <section className="mt-32 panel p-10">

          <h2 className="mt-5 h3">
            Implemented into the official game
          </h2>

          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-ink">
            What started as a community-built tool became part of the official
            Scapewatch experience. The project showed how identifying user
            problems and building practical solutions can create meaningful
            product improvements.
          </p>
        </section>

        {/* Closing */}
        <section className="mt-32 panel p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h2 className="mt-4 text-[34px]">
                Find a real problem, build the right solution.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mut">
                SWDASH started because players were frustrated — and instead of
                waiting for someone else to fix it, I built the tool myself.
                Understanding the users, designing around their actual
                workflows, and shipping something people wanted to use every
                day is what made this project successful enough to be adopted
                into the game itself.
              </p>
            </div>
            <div className="lg:col-span-2">
              <ul className="list mt-4">
                {technologies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        </div>
      </section>
      <Closing />
    </>
  );
}
