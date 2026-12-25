import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <header className="relative flex h-screen min-h-[640px] items-end overflow-hidden">
      <Image src="/images/korea/image16.jpg" alt="Sunset over a Korean city skyline" fill loading="eager" fetchPriority="high" sizes="100vw" className="drift object-cover" />
      <div className="shade" />
      <div className="wrap relative pb-[9vh]">
        <h1 className="text-[clamp(46px,min(8.4vw,14vh),124px)]">
          <span className="t-line"><span>Curious about markets,</span></span>
          <span className="t-line"><span className="glow">and about the world.</span></span>
        </h1>
        <div className="t-up mt-7 flex items-center gap-4 [animation-delay:0.35s]">
          <Image src="/profile.jpg" alt="Owen Battis" width={124} height={124} className="h-[62px] w-[62px] rounded-full border-2 border-white object-cover object-[50%_30%]" />
          <p>
            Owen Battis
            <br />
            <span className="text-ink/75">Marketing, business, data and AI projects</span>
          </p>
        </div>
        <div className="t-up mt-8 flex flex-wrap gap-3.5 [animation-delay:0.45s]">
          <Link href="/work" className="btn">See my work</Link>
          <Link href="/resume" className="btn btn-ghost">Resume</Link>
        </div>
      </div>
    </header>
  );
}
