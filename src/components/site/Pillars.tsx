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
    <section className="py-24 md:py-40 bg-white">
      <div className="container-prose">
        <div className="max-w-3xl mb-20 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Our Foundation</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">
            Excellence built on three <br className="hidden md:block" /> unwavering pillars.
          </h2>
        </div>

        <div
          className="grid md:grid-cols-3 gap-8 md:gap-10"
          data-reveal-stagger="140"
        >
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="group relative aspect-[4/5] overflow-hidden rounded-[10px] bg-primary reveal shadow-2xl"
            >
              <img
                src={p.img}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-all duration-[2000ms]"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent z-10" />

              <div className="absolute top-8 left-8 z-20 h-11 w-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-accent group-hover:border-accent transition-all duration-700">
                <p.icon
                  className="h-5 w-5 text-white"
                  strokeWidth={1.5}
                />
              </div>

              <div className="absolute inset-0 p-10 flex flex-col justify-end z-20">
                <h3 className="font-serif text-2xl md:text-3xl text-white mb-4 leading-tight">
                  {p.title}
                </h3>
                <p className="text-white/85 leading-relaxed text-sm">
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
