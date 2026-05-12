import portrait from "@/assets/about-portrait.jpg";

const VALUES = [
  {
    label: "Mission",
    body: "To provide high-quality education and childcare in a safe, respectful and inclusive environment that builds a foundation for lifelong learning.",
  },
  {
    label: "Vision",
    body: "To raise well-rounded, confident and responsible individuals who aspire to their full potential — in a happy, supportive and equitable community.",
  },
  {
    label: "Core Values",
    body: "Excellence, discipline, faith and service — producing students prepared for the highest academic standards and the world of work.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/40">
      <div className="container-prose grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal reveal-left relative">
          <div className="absolute -top-4 -left-4 right-8 bottom-8 border border-accent hidden md:block float-soft" />
          <div className="img-zoom relative shadow-card">
            <img
              src={portrait}
              alt="Headmistress of Richjane Educational Complex in the school library"
              className="relative w-full h-[560px] object-cover"
              loading="lazy"
              width={1024}
              height={1024}
            />
          </div>
        </div>

        <div className="reveal reveal-right">
          <p className="section-no mb-6">N° 01 — A Note of Welcome</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.05] tracking-[-0.015em] mb-8">
            Where every child is known, and every potential is nurtured.
          </h2>
          <p className="dropcap text-foreground/85 leading-[1.75] mb-5 text-[1.02rem]">
            We warmly welcome you to Richjane Educational Complex — a community of enthusiastic,
            creative learners prepared to continue their intellectual, emotional and physical
            development in an environment that values the whole child.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Our pool of qualified, committed and oriented professionals brings wide experience to
            the classroom. We are God-fearing, friendly and caring — and we believe the years your
            child spends with us will be the most fulfilling of their early life.
          </p>

          <div
            className="space-y-6 border-t border-border pt-8"
            data-reveal-stagger="120"
          >
            {VALUES.map((v) => (
              <div key={v.label} className="reveal grid grid-cols-[140px_1fr] gap-6">
                <div className="text-[0.7rem] tracking-[0.25em] uppercase text-accent pt-1">{v.label}</div>
                <p className="text-foreground/80 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
