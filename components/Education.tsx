import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Closing from "@/components/ui/Closing";

const koreaHighlights = [
  "Studying abroad at Korea University Sejong Campus expanded my understanding of international environments, cultural differences, and global communication.",
  "I traveled throughout Korea, including Seoul, Busan, Jeju, Jeonju, Daejeon, Sejong, Gongju and Cheongju, experiencing different communities and regions.",
  "I studied Korean culture, language, ceramics, art history and human resource management, and spent time in museums, cafés, parks and cultural sites.",
];

const landscapePhotos = [
  { src: "/images/korea/image16.jpg", alt: "Sunset over the city skyline" },
  { src: "/images/korea/image4.jpg", alt: "Korea University campus in bloom" },
  { src: "/images/korea/image2.jpg", alt: "Traditional palace architecture" },
];

const portraitPhotos = [
  { src: "/images/korea/image9.jpg", alt: "Volcanic rock arch, Jeju Island" },
  { src: "/images/korea/image6.jpg", alt: "Handmade ceramic vase" },
  { src: "/images/korea/image5.jpg", alt: "Coastal skyride over the ocean" },
];

const schools = [
  {
    name: "University of Wisconsin–River Falls",
    degree: "Bachelor of Science in Strategic Marketing",
    when: "Dec 2025",
    text: "Completed a business-focused marketing degree centered around strategy, consumer insights, international business, sales, research, finance, and analytics.",
    tags: ["Major GPA: 3.85", "Dean's List", "Senior Merit", "Marketing Strategy", "International Business", "Business Analytics"],
  },
  {
    name: "Century College",
    degree: "Associate of Arts in Liberal Arts & Sciences",
    when: "2021 to Dec 2023",
    text: "Completed foundational coursework across humanities, social sciences, communication, and general education before transferring to the University of Wisconsin–River Falls.",
    tags: ["Graduated with Highest Distinction"],
  },
];

export default function Education() {
  return (
    <>
      <PageHero
        title="Business foundations and a global semester."
        lead="Strategic marketing, international experience and a curiosity for different cultures and perspectives."
        image="/images/korea/image4.jpg"
      />

      <section className="pt-20">
        <div className="wrap grid gap-14 md:grid-cols-[1.4fr_1fr] md:gap-20">
          {schools.map((school, i) => (
            <Reveal key={school.name}>
              <h2 className={i === 0 ? "h2" : "h3"}>{school.name}</h2>
              <p className="mt-4 text-lg">{school.degree}</p>
              <p className="text-sm text-sun">{school.when}</p>
              <p className="mt-4 max-w-xl text-mut">{school.text}</p>
              <p className="mt-4 max-w-xl">{school.tags.join(", ")}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="korea" className="pt-24">
        <div className="wrap">
          <Reveal>
            <p className="text-sm text-sun">Spring 2025</p>
            <h2 className="h2 mt-2">Korea University, <span className="glow">Sejong.</span></h2>
            <p className="mt-5 max-w-2xl text-mut">
              Completed a study abroad program through the University of Wisconsin System. Studied Korean culture, language, ceramics, art history, and human
              resource management while developing cross-cultural communication skills.
            </p>
          </Reveal>

          <Reveal className="mt-8 gap-12 text-mut md:columns-2">
            {koreaHighlights.map((text) => (
              <p key={text} className="mb-4 break-inside-avoid">{text}</p>
            ))}
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {landscapePhotos.map((photo, i) => (
              <Reveal key={photo.src} className={i === 0 ? "md:col-span-2" : ""}>
                <div className="relative aspect-video overflow-hidden rounded-3xl border border-line">
                  <Image src={photo.src} alt={photo.alt} fill sizes={i === 0 ? "1150px" : "(max-width: 768px) 100vw, 580px"} className="object-cover transition duration-700 hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {portraitPhotos.map((photo) => (
              <Reveal key={photo.src}>
                <div className="overflow-hidden rounded-3xl border border-line">
                  <Image src={photo.src} alt={photo.alt} width={800} height={1000} sizes="(max-width: 768px) 50vw, 380px" className="h-auto w-full transition duration-700 hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
