import Reveal from "@/components/ui/Reveal";

const facts = [
  ["#3", "GLO-BUS worldwide, game-to-date score"],
  ["3.85", "Major GPA, UW–River Falls"],
  ["6+", "Years in business operations"],
  ["1", "Semester at Korea University"],
];

export default function Facts() {
  return (
    <section className="pt-24">
      <Reveal className="wrap grid grid-cols-2 gap-7 md:grid-cols-4">
        {facts.map(([value, label]) => (
          <div key={label} className="border-t border-line pt-5">
            <p className="font-display text-[clamp(48px,6vw,84px)] leading-none">{value}</p>
            <p className="mt-2 text-sm text-mut">{label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
