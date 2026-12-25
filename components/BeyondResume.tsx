import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

export default function BeyondResume() {
  return (
    <section className="pt-32">
      <Reveal className="wrap grid items-center gap-10 md:grid-cols-[1fr_380px] md:gap-16">
        <div>
          <h2 className="h2">Beyond the resume</h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg text-mut">
            <p>
              Years of competitive soccer shaped how I approach teamwork, preparation, and continuous improvement. Rock climbing and snowboarding reflect my
              interest in learning new skills, adapting quickly, and embracing challenges.
            </p>
            <p>
              Living and studying in South Korea expanded my understanding of different cultures, communication styles, and perspectives. From AI projects to
              gaming communities, I enjoy experimenting with technology and building creative solutions.
            </p>
          </div>
        </div>
        <Image src="/images/korea/image5.jpg" alt="Coastal skyride over the ocean" width={800} height={1000} sizes="380px" className="h-auto w-full rounded-xl" />
      </Reveal>
    </section>
  );
}
