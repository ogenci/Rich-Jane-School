import { useEffect, useRef, useState } from "react";
import { TrendingUp, GraduationCap, Trophy, Languages } from "lucide-react";

const OUTCOMES = [
  {
    icon: GraduationCap,
    value: 98,
    suffix: "%",
    title: "BECE Pass Rate",
    body: "Our Junior High graduates consistently transition into Ghana's most competitive senior high schools.",
  },
  {
    icon: TrendingUp,
    value: 14,
    prefix: "1:",
    title: "Teacher-to-Pupil Ratio",
    body: "Small, attentive classes ensure every learner is seen, challenged and personally mentored.",
  },
  {
    icon: Trophy,
    value: 40,
    suffix: "+",
    title: "Inter-School Awards",
    body: "From STEM olympiads to UCMAS competitions, our pupils consistently bring laurels home.",
  },
  {
    icon: Languages,
    value: 3,
    suffix: "",
    title: "Languages of Study",
    body: "English, French and a Ghanaian language — equipping pupils for a connected, global future.",
  },
];

function useCount(target: number, active: boolean, duration = 1500) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return v;
}

const OutcomeCard = ({ o, i, active }: { o: typeof OUTCOMES[number]; i: number; active: boolean }) => {
  const v = useCount(o.value, active, 1400 + i * 100);
  return (
    <div
      className="reveal reveal-blur group bg-background p-8 md:p-10 transition-colors duration-700 hover:bg-secondary/50"
      style={{ transitionDelay: `${i * 110}ms` }}
    >
      <o.icon
        className="h-7 w-7 text-accent mb-6 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3"
        strokeWidth={1.25}
      />
      <div className="font-serif text-5xl md:text-6xl text-primary tabular-nums leading-none">
        {(o as any).prefix ?? ""}
        {v}
        <span className="text-accent">{o.suffix ?? ""}</span>
      </div>
      <h3 className="mt-5 font-serif text-xl text-primary">{o.title}</h3>
      <span className="rule-grow my-4" />
      <p className="text-sm text-muted-foreground leading-relaxed">{o.body}</p>
    </div>
  );
};

export const Outcomes = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      threshold: 0.3,
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="eyebrow mb-5">Outcomes That Speak</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
            Results parents trust. Futures children own.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Excellence at Richjane is measurable. Here's what a Richjane education delivers, year after year.
          </p>
        </div>

        <div
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border"
        >
          {OUTCOMES.map((o, i) => (
            <OutcomeCard key={o.title} o={o} i={i} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
};
