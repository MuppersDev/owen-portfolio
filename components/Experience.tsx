import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Closing from "@/components/ui/Closing";

const experiences = [
  {
    date: "Jan 2020 – Present",
    role: "Administrative Assistant",
    company: "Industrial Health Services Network, Inc.",
    location: "Hudson, WI",
    description:
      "Supporting daily business operations through financial administration, data management, reporting support, and organizational coordination.",
    highlights: [
      "Manage accounts payable and receivable processes, including invoice tracking, payment records, and financial documentation.",
      "Maintain internal databases and organized records to support reporting accuracy and business operations.",
      "Coordinate scheduling, prepare meeting materials, and provide administrative support across company activities.",
    ],
    skills: [
      "Business Operations",
      "Financial Administration",
      "Data Management",
      "Process Coordination",
    ],
    current: true,
  },
  {
    date: "July 2019 – Dec 2020",
    role: "Electronic Sales Associate",
    company: "Target Corporation",
    location: "Hudson, WI",
    description:
      "Delivered customer-focused sales support while developing product expertise and communication skills across consumer technology categories.",
    highlights: [
      "Exceeded sales goals by providing personalized product recommendations and guiding customers through purchasing decisions.",
      "Developed expertise across electronics categories including televisions, gaming, audio, mobile devices, and accessories.",
      "Supported organized product displays, inventory accuracy, and efficient department operations.",
    ],
    skills: [
      "Customer Experience",
      "Sales Strategy",
      "Product Knowledge",
      "Communication",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <>
      <PageHero
        title="Business, operations and customers."
        lead="My professional experience combines administrative operations, financial coordination, customer engagement and practical problem solving."
        image="/images/korea/image16.jpg"
        focus="center 70%"
      />

      <section className="pt-20">
        <div className="wrap">
          <ol className="border-l border-line">
            {experiences.map((exp) => (
              <li key={exp.role} className="relative pb-16 pl-7 last:pb-0 md:pl-12">
                <span className={`absolute -left-[7px] top-3 h-[13px] w-[13px] rounded-full ${exp.current ? "bg-sun shadow-[0_0_18px_#ff8a5c]" : "bg-mut"}`} />
                <Reveal>
                  <p className="text-sm text-sun">{exp.date}{exp.current ? " (current)" : ""}</p>
                  <h2 className="h3 mt-2">{exp.role}</h2>
                  <p className="mt-2">{exp.company}, {exp.location}</p>
                  <p className="mt-4 max-w-2xl text-mut">{exp.description}</p>
                  <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-[15px] text-mut marker:text-sun">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="mt-5 max-w-2xl">{exp.skills.join(", ")}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Closing />
    </>
  );
}
