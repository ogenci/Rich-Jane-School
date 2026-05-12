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
    <section className="py-24 md:py-32 bg-secondary/40">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="eyebrow mb-5">Safety & Wellbeing</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
            Peace of mind, woven into every school day.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Before children can excel, they must feel safe. Our six-layer safeguarding standard is
            non-negotiable.
          </p>
        </div>

        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          data-reveal-stagger="100"
        >
          {PROMISES.map((p) => (
            <div
              key={p.title}
              className="reveal reveal-blur group flex gap-5 p-6 bg-background border border-border card-rounded hover:border-accent/60 hover:-translate-y-1 transition-all duration-700 hover:shadow-card"
            >
              <div className="flex-shrink-0">
                <div className="h-12 w-12 border border-accent/40 flex items-center justify-center transition-transform duration-700 group-hover:rotate-[8deg] group-hover:border-accent">
                  <p.icon className="h-5 w-5 text-accent transition-transform duration-700 group-hover:scale-110" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
