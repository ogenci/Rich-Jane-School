import { Button } from "@/components/ui/button";

export const AdmissionsCTA = () => {
  return (
    <section id="admissions" className="relative py-24 md:py-32 bg-primary text-primary-foreground overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none float-soft"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, hsl(var(--accent)) 0, transparent 40%), radial-gradient(circle at 80% 80%, hsl(var(--accent)) 0, transparent 40%)",
        }}
      />
      <div className="container-prose relative text-center max-w-3xl reveal reveal-blur">
        <p className="eyebrow !text-accent-soft justify-center inline-flex mb-6">Admissions Open</p>
        <h2 className="font-serif text-4xl md:text-6xl leading-[1.1] mb-6">
          Begin the admission journey.
        </h2>
        <p className="text-primary-foreground/80 leading-relaxed max-w-xl mx-auto mb-10">
          Our environment is warm and welcomes new families with open arms. Speak to our admissions
          team and visit campus at your convenience.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button asChild className="shimmer bg-accent hover:bg-accent/90 text-accent-foreground rounded-none h-12 px-8 tracking-[0.18em] uppercase text-xs shadow-gold transition-transform duration-500 hover:-translate-y-0.5">
            <a href="#contact" data-magnetic="0.18">Request a Visit</a>
          </Button>
          <Button asChild variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-none h-12 px-8 tracking-[0.18em] uppercase text-xs transition-transform duration-500 hover:-translate-y-0.5">
            <a href="tel:+233546848062" data-magnetic="0.15">Call Admissions</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
