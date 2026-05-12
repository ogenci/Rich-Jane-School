import { ShieldCheck, Award, BookMarked, Landmark, GraduationCap } from "lucide-react";

const BADGES = [
  { icon: Landmark, label: "GES Accredited" },
  { icon: BookMarked, label: "Cambridge-Aligned Curriculum" },
  { icon: GraduationCap, label: "BECE Examination Centre" },
  { icon: ShieldCheck, label: "Child-Safeguarding Certified" },
  { icon: Award, label: "12+ Years of Excellence" },
];

export const Accreditations = () => {
  return (
    <section className="py-14 bg-secondary/50 border-y border-border overflow-hidden">
      <div className="container-prose">
        <p className="eyebrow justify-center inline-flex w-full mb-8 reveal">Recognised & Accredited</p>
        <div
          className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4"
          data-reveal-stagger="100"
        >
          {BADGES.map((b) => (
            <div
              key={b.label}
              className="reveal reveal-scale group flex flex-col items-center text-center gap-3 px-3 py-4 border-x border-transparent md:border-border/60 first:border-l-0 last:border-r-0"
            >
              <b.icon
                className="h-7 w-7 text-accent transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
                strokeWidth={1.25}
              />
              <p className="text-[0.7rem] tracking-[0.22em] uppercase text-primary leading-snug">
                {b.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
