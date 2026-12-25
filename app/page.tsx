import Hero from "@/components/home/Hero";
import Facts from "@/components/home/Facts";
import Wallpaper from "@/components/home/Wallpaper";
import KoreaStrip from "@/components/home/KoreaStrip";
import WorkShowcase from "@/components/WorkShowcase";
import Closing from "@/components/ui/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Wallpaper />

      <section className="pt-32">
        <div className="wrap">
          <h2 className="h2">Selected work</h2>
          <WorkShowcase />
        </div>
      </section>

      <KoreaStrip />
      <Closing />
    </>
  );
}
