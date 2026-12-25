"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import SpotCard from "@/components/fx/SpotCard";
import Reveal from "@/components/ui/Reveal";

const email = "battisowen@gmail.com";
const linkedin = "https://www.linkedin.com/in/owen-battis/";
const interests = ["Marketing Strategy", "Brand Management", "Business Analytics", "Insurance", "AI Projects", "Business Operations"];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <PageHero
        title="Let's work together."
        lead="I'm always open to connecting with professionals, recruiters and organizations hiring in marketing, business, data analysis, insurance or AI projects."
        image="/images/korea/image16.jpg"
      />

      <section id="contact" className="pb-36 pt-16">
        <Reveal className="wrap">
          <SpotCard className="panel p-7 md:p-14">
            <p className="text-mut">Email is the quickest way to reach me.</p>
            <a href={`mailto:${email}`} className="mt-2 block break-all font-display text-[clamp(21px,5.6vw,72px)] leading-tight transition hover:text-sun">
              {email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href={`mailto:${email}`} className="btn">Send an email</a>
              <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
                {copied ? "Copied" : "Copy address"}
              </button>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Connect on LinkedIn</a>
            </div>
          </SpotCard>
        </Reveal>

        <Reveal className="wrap mt-20 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="h3">What I&apos;m looking for</h2>
            <p className="mt-4 text-mut">
              Work in marketing, business operations, data analysis, insurance and AI projects. Open to full-time roles, internships and collaborative projects.
            </p>
            <p className="mt-4 text-mut">Based in Wisconsin, United States.</p>
          </div>
          <div>
            <h2 className="h3">Areas of interest</h2>
            <ul className="list mt-5">
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
