import { BookOpen, Building2, Users } from "lucide-react";
import academic from "@/assets/pillar-academic.jpg";
import facilities from "@/assets/pillar-facilities.jpg";
import community from "@/assets/pillar-community.jpg";

const PILLARS = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    body: "An enriched Ghana Education Service curriculum, taught by seasoned faculty who make every lesson practical and lasting.",
    img: academic,
  },
  {
    icon: Building2,
    title: "Refined Facilities",
    body: "Spacious classrooms, modern science and ICT labs, full-coverage internet, 24-hour security and dependable backup power.",
    img: facilities,
  },
  {
    icon: Users,
    title: "A Caring Community",
    body: "A warm, God-fearing environment where every child is known, encouraged and prepared to lead with conviction.",
    img: community,
  },
];

export const Pillars = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div
          className="grid md:grid-cols-3 gap-6 md:gap-7"
          data-reveal-stagger="140"
        >
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="group image-card image-card-ticks aspect-[4/5] reveal reveal-blur cursor-pointer"
            >
              <img
                src={p.img}
                alt={p.title}
                className="image-card-img"
                loading="lazy"
                width={1024}
                height={1280}
              />
              <div className="image-card-overlay" />

              <div className="absolute top-5 left-5 z-[3] h-11 w-11 rounded-full border border-accent/60 backdrop-blur-md bg-primary/30 flex items-center justify-center transition-all duration-700 group-hover:bg-accent group-hover:border-accent">
                <p.icon
                  className="h-5 w-5 text-accent-soft transition-colors duration-700 group-hover:text-accent-foreground"
                  strokeWidth={1.5}
                />
              </div>

              <div className="image-card-content">
                <h3 className="font-serif text-[1.7rem] leading-tight text-primary-foreground mb-2">
                  {p.title}
                </h3>
                <span className="block h-px w-10 bg-accent" />
              </div>

              <div className="image-card-reveal">
                <p className="text-sm leading-relaxed text-primary-foreground/85 mt-3">
                  {p.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
