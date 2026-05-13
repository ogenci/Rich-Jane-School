import bus from "@/assets/facility-bus.jpg";
import lab from "@/assets/facility-lab.jpg";
import ict from "@/assets/facility-ict.jpg";
import sports from "@/assets/facility-sports.jpg";

const ROWS = [
  {
    img: bus,
    eyebrow: "Safe & Sound Transport",
    title: "A trusted ride to school, every day.",
    body: "Our school buses serve Katamanso No. 1 & 2, Appolonia, New York and Atadeka, easing the morning for parents and giving students a calm, supervised start to the day.",
  },
  {
    img: lab,
    eyebrow: "Science Laboratory",
    title: "Where curiosity meets practice.",
    body: "Our ultra-modern science laboratory is equipped for experimentation at every level, with strict safety protocols and dedicated faculty supervision.",
  },
  {
    img: ict,
    eyebrow: "ICT & Computer Lab",
    title: "Confident, capable digital citizens.",
    body: "A modern ICT suite with networked workstations, Microsoft Office and curated educational software, students may also bring personal laptops for project work.",
  },
  {
    img: sports,
    eyebrow: "Sports & Open Grounds",
    title: "Room to run, room to grow.",
    body: "Spacious, well-maintained grounds for athletics, football and play, with full-coverage CCTV, 24-hour security and dependable backup power across campus.",
  },
];

export const Facilities = () => {
  return (
    <section id="campus" className="py-24 md:py-40 bg-background overflow-hidden">
      <div className="container-prose">
        <div className="max-w-3xl mb-20 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Campus & Facilities</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">
            An environment designed around <br className="hidden md:block" /> the needs of every learner.
          </h2>
        </div>

        <div className="flex flex-col gap-10">
          {ROWS.map((r, i) => {
            return (
              <div
                key={r.title}
                className="md:sticky group relative aspect-[16/10] md:aspect-[16/7] overflow-hidden rounded-[10px] bg-black reveal shadow-2xl transition-transform duration-700"
                style={{ 
                  top: `calc(80px + ${i * 20}px)`,
                  transitionDelay: `${i * 120}ms`,
                  zIndex: i + 10
                }}
              >
                {/* Image Background */}
                <img
                  src={r.img}
                  alt={r.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-[2000ms]"
                  loading="lazy"
                />
                
                {/* Permanent Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent z-10" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-end z-20">
                  <div className="mb-auto">
                    <span className="inline-block px-4 py-1.5 bg-accent text-white rounded-[4px] text-[0.65rem] font-bold tracking-[0.2em] uppercase">
                      {r.eyebrow}
                    </span>
                  </div>
                  
                  <div className="relative max-w-2xl">
                    <h3 className="font-serif text-3xl md:text-5xl text-white mb-6 leading-tight">
                      {r.title}
                    </h3>
                    <p className="text-white/85 leading-relaxed text-base md:text-lg">
                      {r.body}
                    </p>
                  </div>
                </div>

                {/* Decorative Edge */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl -translate-x-1/4 -translate-y-1/4" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
