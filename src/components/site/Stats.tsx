import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 480, suffix: "+", label: "Students Enrolled" },
  { value: 12, suffix: "", label: "Years of Excellence" },
  { value: 38, suffix: "", label: "Faculty & Staff" },
  { value: 4, suffix: "", label: "Academic Departments" },
];

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
}

const Stat = ({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) => {
  const v = useCountUp(value, active);
  return (
    <div className="text-center px-6 py-4">
      <div className="font-serif text-5xl md:text-6xl text-primary tabular-nums">
        {v}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-3 text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground">{label}</div>
    </div>
  );
};

export const Stats = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setActive(true),
      { threshold: 0.4 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-20 bg-background border-y border-border">
      <div className="container-prose" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
};
