import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

// each strength is shown with something real behind it
const capabilities = [
  {
    title: "Marketing strategy",
    text: "Consumer insights, market research and brand development, put to work running a company in the GLO-BUS simulation.",
    image: "/images/case-studies/globus-decisions.png",
    alt: "Pricing and advertising decisions in the GLO-BUS simulation",
    href: "/work/globus",
    span: "md:col-span-7",
  },
  {
    title: "Global perspective",
    text: "International business and cross-cultural communication, from a semester in Korea.",
    image: "/images/korea/image9.jpg",
    alt: "Volcanic rock arch, Jeju Island",
    href: "/education#korea",
    span: "md:col-span-5",
    focus: "object-center",
  },
  {
    title: "Business analysis",
    text: "Competitive and financial analysis, Excel, and making sense of data like these price indexes.",
    image: "/images/tideline/market.webp",
    alt: "Market Watch price indexes in Tideline",
    href: "/work/tideline",
    span: "md:col-span-5",
  },
  {
    title: "Technology and AI",
    text: "AI tools and automation, used to build and release a Windows app.",
    image: "/images/tideline/launcher.webp",
    alt: "The Tideline launcher",
    href: "/work/tideline",
    span: "md:col-span-7",
  },
];

export default function Skills() {
  return (
    <section className="pt-32">
      <div className="wrap">
        <h2 className="h2">What I bring</h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12">
          {capabilities.map((item) => (
            <Reveal key={item.title} className={item.span}>
              <Link href={item.href} className="group block">
                <div className="relative h-[240px] overflow-hidden rounded-xl md:h-[340px]">
                  <Image src={item.image} alt={item.alt} fill unoptimized className={`object-cover transition duration-700 group-hover:scale-105 ${item.focus ?? "object-left-top"}`} />
                </div>
                <h3 className="mt-4 text-[28px] group-hover:text-sun">{item.title}</h3>
                <p className="mt-1 max-w-lg text-mut">{item.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
