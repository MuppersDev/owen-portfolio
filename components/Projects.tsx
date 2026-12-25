import PageHero from "@/components/ui/PageHero";
import Closing from "@/components/ui/Closing";
import WorkShowcase from "@/components/WorkShowcase";

export default function Projects() {
  return (
    <>
      <PageHero title="Selected work" lead="Products I've built, markets I've studied and a company I ran in simulation." image="/images/korea/image4.jpg" />
      <div className="wrap">
        <WorkShowcase />
      </div>
      <Closing />
    </>
  );
}
