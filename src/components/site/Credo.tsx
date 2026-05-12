/**
 * Editorial credo / pull-quote section.
 * A premium "trust & authority" device borrowed from magazine layouts —
 * a single oversized statement, set in the serif, framed by gold rules.
 */
export const Credo = () => {
  return (
    <section className="relative py-28 md:py-40 bg-background overflow-hidden grain">
      <div className="container-prose relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal flex items-center justify-center gap-4 mb-10">
            <span className="block h-px w-16 bg-accent/60" />
            <span className="text-[0.65rem] tracking-[0.32em] uppercase text-accent">Our Credo</span>
            <span className="block h-px w-16 bg-accent/60" />
          </div>

          <blockquote className="reveal reveal-blur">
            <p className="font-serif text-3xl md:text-5xl lg:text-[3.5rem] leading-[1.15] text-primary tracking-[-0.01em]">
              <span className="text-accent">“</span>
              We do not prepare children for examinations alone — we prepare them
              for a <em className="text-accent not-italic font-serif">life of consequence</em>:
              honest, curious, courageous, and useful to the world they will inherit.
              <span className="text-accent">”</span>
            </p>
          </blockquote>

          <div className="reveal mt-12 flex flex-col items-center gap-2">
            <span className="block h-px w-10 bg-accent" />
            <p className="text-[0.7rem] tracking-[0.28em] uppercase text-muted-foreground">
              The Headmistress · Richjane Educational Complex
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
