import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const photos = [
  { src: "/images/korea/image4.jpg", alt: "Korea University campus in bloom", w: 2560, h: 1440 },
  { src: "/images/korea/image2.jpg", alt: "Traditional palace architecture", w: 2560, h: 1440 },
  { src: "/images/korea/image9.jpg", alt: "Volcanic rock arch, Jeju Island", w: 800, h: 1000 },
  { src: "/images/korea/image6.jpg", alt: "Handmade ceramic vase", w: 800, h: 1000 },
  { src: "/images/korea/image5.jpg", alt: "Coastal skyride over the ocean", w: 800, h: 1000 },
];

export default function KoreaStrip() {
  return (
    <section className="pt-32">
      <Reveal className="wrap flex flex-wrap items-end justify-between gap-4">
        <h2 className="h2">A semester in Korea</h2>
        <Link href="/education" className="text-sun underline-offset-4 hover:underline">Read about it</Link>
      </Reveal>
      <div className="film mt-11" aria-label="Photos from Korea">
        <div>
          {[...photos, ...photos].map((photo, i) => (
            <Image
              key={i}
              src={photo.src}
              alt={i < photos.length ? photo.alt : ""}
              width={photo.w}
              height={photo.h}
              sizes="600px"
              className="h-[220px] w-auto rounded-2xl md:h-[320px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
