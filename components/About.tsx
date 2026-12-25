import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <>
      <PageHero title="Strategy, curiosity and a global mindset." lead="A Strategic Marketing graduate from the University of Wisconsin–River Falls." image="/images/korea/image2.jpg" />

      <section id="about" className="pt-20">
        <Reveal className="wrap grid items-start gap-10 md:grid-cols-[280px_1fr] md:gap-16">
          <Image src="/profile.jpg" alt="Owen Battis" width={600} height={750} sizes="280px" className="h-auto w-full max-w-[280px] rounded-[28px] border border-line shadow-[0_40px_90px_rgb(0_0_0/0.6)]" />
          <div className="space-y-6 font-display text-[clamp(22px,2.4vw,30px)] leading-snug">
            <p>
              I am passionate about understanding how businesses grow, how consumers make decisions, and how new technologies can create better solutions.
            </p>
            <p className="text-mut">
              Through competitive business simulations, international study and technology exploration, I have developed a mindset focused on learning quickly,
              adapting to challenges and creating meaningful results.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
