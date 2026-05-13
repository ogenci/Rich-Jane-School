import { ArrowUpRight } from "lucide-react";
import preschool from "@/assets/dept-preschool.jpg";
import lower from "@/assets/dept-lower.jpg";
import upper from "@/assets/dept-upper.jpg";
import jhs from "@/assets/dept-jhs.jpg";

const DEPTS = [
  {
    name: "Pre-School",
    age: "Ages 2 – 5",
    img: preschool,
    body: "A bright, play-rich beginning where curiosity, language and confidence take their first joyful steps.",
  },
  {
    name: "Lower Primary",
    age: "Class 1 – 3",
    img: lower,
    body: "Foundational literacy, numeracy and discovery, taught with patience, structure and warmth.",
  },
  {
    name: "Upper Primary",
    age: "Class 4 – 6",
    img: upper,
    body: "Independent reading, critical thinking and the formation of strong, lifelong study habits.",
  },
  {
    name: "Junior High",
    age: "JHS 1 – 3",
    img: jhs,
    body: "Academic rigour and character, preparing students for senior secondary excellence and beyond.",
  },
];

export const Departments = () => {
  return (
    <section id="academics" className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="section-no mb-6">Academic Departments</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-[-0.015em]">
            A continuous journey of learning, from the very first day.
          </h2>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7"
          data-reveal-stagger="120"
        >
          {DEPTS.map((d) => (
            <article
              key={d.name}
              className="group image-card image-card-ticks aspect-[1/2] rounded-[10px] reveal reveal-blur cursor-pointer"
            >
              <img
                src={d.img}
                alt={`${d.name} at Richjane`}
                className="image-card-img"
                loading="lazy"
                width={1200}
                height={1500}
              />
              <div className="image-card-overlay" />

              {/* Top-right hover arrow */}
              <div className="absolute top-4 right-4 z-[3] h-10 w-10 rounded-full border border-primary-foreground/30 backdrop-blur-md bg-primary/20 flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 transition-all duration-700">
                <ArrowUpRight className="h-4 w-4 text-primary-foreground" strokeWidth={1.5} />
              </div>

              <div className="image-card-content">
                <div className="text-[0.62rem] tracking-[0.28em] uppercase text-accent-soft mb-2">
                  {d.age}
                </div>
                <h3 className="font-serif text-2xl md:text-[1.7rem] leading-tight text-primary-foreground">
                  {d.name}
                </h3>
              </div>

              <div className="image-card-reveal">
                <span className="block h-px w-10 bg-accent mb-4" />
                <p className="text-sm leading-relaxed text-primary-foreground/85">
                  {d.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
