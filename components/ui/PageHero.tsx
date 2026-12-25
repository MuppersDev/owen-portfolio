import Image from "next/image";
import { ReactNode } from "react";

interface PageHeroProps {
  title: string;
  lead: string;
  image: string;
  /** where to keep the photo's focus when it is cropped */
  focus?: string;
  children?: ReactNode;
}

export default function PageHero({ title, lead, image, focus = "center", children }: PageHeroProps) {
  return (
    <header className="relative flex min-h-[68vh] items-end overflow-hidden">
      <Image src={image} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="drift object-cover" style={{ objectPosition: focus }} />
      <div className="shade" />
      <div className="wrap relative pb-12 pt-36">
        <h1 className="max-w-[16em] text-[clamp(46px,7vw,100px)]">
          <span className="t-line"><span>{title}</span></span>
        </h1>
        <p className="t-up mt-5 max-w-2xl text-lg text-ink/85 [animation-delay:0.25s]">{lead}</p>
        {children && <div className="t-up mt-8 flex flex-wrap gap-3.5 [animation-delay:0.35s]">{children}</div>}
      </div>
    </header>
  );
}
