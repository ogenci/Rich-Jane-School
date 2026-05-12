import bus from "@/assets/facility-bus.jpg";
import lab from "@/assets/facility-lab.jpg";
import ict from "@/assets/facility-ict.jpg";
import sports from "@/assets/facility-sports.jpg";

const ROWS = [
  {
    img: bus,
    eyebrow: "Safe & Sound Transport",
    title: "A trusted ride to school, every day.",
    body: "Our school buses serve Katamanso No. 1 & 2, Appolonia, New York and Atadeka — easing the morning for parents and giving students a calm, supervised start to the day.",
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
    body: "A modern ICT suite with networked workstations, Microsoft Office and curated educational software — students may also bring personal laptops for project work.",
  },
  {
    img: sports,
    eyebrow: "Sports & Open Grounds",
    title: "Room to run, room to grow.",
    body: "Spacious, well-maintained grounds for athletics, football and play — with full-coverage CCTV, 24-hour security and dependable backup power across campus.",
  },
];

export const Facilities = () => {
  return (
    <section id="campus" className="py-24 md:py-32 bg-secondary/30">
      <div className="container-prose">
        <div className="max-w-2xl mb-20 reveal">
          <p className="eyebrow mb-5">Campus & Facilities</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
            A campus designed around the needs of every learner.
          </h2>
        </div>

        <div className="space-y-24">
          {ROWS.map((r, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={r.title}
                className={`grid lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  reverse ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className={`lg:col-span-7 reveal ${reverse ? "reveal-right" : "reveal-left"}`}>
                  <div className="group image-card aspect-[16/11] shadow-card">
                    <img
                      src={r.img}
                      alt={r.title}
                      className="image-card-img"
                      loading="lazy"
                      width={1400}
                      height={1000}
                    />
                    <div className="image-card-overlay" />
                    <div className="image-card-content">
                      <span className="text-[0.62rem] tracking-[0.28em] uppercase text-accent-soft">
                        {r.eyebrow}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={`lg:col-span-5 reveal ${reverse ? "reveal-left" : "reveal-right"}`}>
                  <p className="eyebrow mb-5">{r.eyebrow}</p>
                  <h3 className="font-serif text-3xl md:text-4xl text-primary leading-tight mb-5">{r.title}</h3>
                  <span className="rule-grow mb-5" />
                  <p className="text-muted-foreground leading-relaxed">{r.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
