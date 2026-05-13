import { ShieldCheck, BusFront, Camera, HeartPulse, Fingerprint, Zap } from "lucide-react";

const PROMISES = [
  {
    icon: Camera,
    title: "24-Hour Surveillance",
    body: "CCTV-monitored campus and trained security personnel on-site, day and night.",
  },
  {
    icon: Fingerprint,
    title: "Verified Pickup Protocol",
    body: "Children are released only to pre-authorised guardians, every single day.",
  },
  {
    icon: BusFront,
    title: "Safe & Sound Bus System",
    body: "GPS-tracked buses, vetted drivers and onboard chaperones across Greater Accra.",
  },
  {
    icon: HeartPulse,
    title: "On-Campus First Aid",
    body: "Trained staff and a stocked clinic ready to respond to any wellness need.",
  },
  {
    icon: Zap,
    title: "Uninterrupted Power",
    body: "Full backup generators ensure learning never pauses, even during outages.",
  },
  {
    icon: ShieldCheck,
    title: "Child Safeguarding Policy",
    body: "A clear, enforced code of conduct protecting every child's dignity and safety.",
  },
];

export const Safety = () => {
  return (
    <section className="py-24 md:py-40 bg-muted/30 overflow-hidden">
      <div className="container-prose">
        <div className="mx-auto bg-white rounded-[10px] p-12 md:p-24 shadow-2xl border border-border/50 reveal">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Safety & Wellbeing</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1] mb-8">
              Peace of mind, woven into <br className="hidden md:block" /> every school day.
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Before children can excel, they must feel safe. Our six-layer safeguarding standard is
              non-negotiable and strictly enforced across all campus operations.
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12"
            data-reveal-stagger="100"
          >
            {PROMISES.map((p) => (
              <div
                key={p.title}
                className="reveal reveal-blur group flex flex-col items-center text-center gap-6"
              >
                <div className="h-16 w-16 bg-accent/5 rounded-2xl flex items-center justify-center transition-all duration-700 group-hover:bg-accent group-hover:-translate-y-2 group-hover:rotate-6">
                  <p.icon className="h-7 w-7 text-accent transition-colors duration-700 group-hover:text-white" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-primary mb-3">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
