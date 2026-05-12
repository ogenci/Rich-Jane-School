import { Play } from "lucide-react";
import parent1 from "@/assets/parent-1.jpg";
import parent2 from "@/assets/parent-2.jpg";
import parent3 from "@/assets/parent-3.jpg";

const STORIES = [
  {
    poster: parent1,
    duration: "1:42",
    quote:
      "Choosing Richjane was the best decision we made for our daughter. She comes home each day curious and confident.",
    name: "Mrs. Akosua Mensah",
    role: "Parent · Upper Primary",
  },
  {
    poster: parent2,
    duration: "2:08",
    quote:
      "Discipline paired with warmth. Our son's reading and reasoning have transformed — and his character along with it.",
    name: "Dr. Kwame Appiah",
    role: "Parent · Junior High",
  },
  {
    poster: parent3,
    duration: "1:24",
    quote:
      "The campus feels like a second home — safe, beautifully kept, and full of life. The teachers truly partner with us.",
    name: "Mrs. Linda Owusu",
    role: "Parent · Pre-School",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="eyebrow mb-5">Parent Voices</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
            In their own words.
          </h2>
          <p className="mt-6 text-foreground/70 leading-relaxed">
            Short films from the families who entrust us with their children's earliest, most
            formative years.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {STORIES.map((s, idx) => (
            <article
              key={s.name}
              className="reveal group flex flex-col border border-border card-rounded overflow-hidden hover:border-accent transition-all duration-500 bg-secondary/30 hover:shadow-card hover:-translate-y-1"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Video frame */}
              <div className="relative aspect-[4/5] overflow-hidden bg-primary/90">
                <img
                  src={s.poster}
                  alt={`Video portrait of ${s.name}`}
                  loading="lazy"
                  width={832}
                  height={1024}
                  className="absolute inset-0 h-full w-full object-cover opacity-95 group-hover:scale-[1.04] transition-transform duration-[1400ms] ease-out"
                />
                {/* gradient veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-primary/30" />

                {/* top meta bar */}
                <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-3">
                  <span className="flex items-center gap-2 text-[0.65rem] tracking-[0.25em] uppercase text-background/95">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    Film
                  </span>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-background/85 font-mono">
                    {s.duration}
                  </span>
                </div>

                {/* play button */}
                <button
                  type="button"
                  aria-label={`Play testimonial from ${s.name}`}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="relative flex h-16 w-16 items-center justify-center border border-accent/90 bg-background/10 transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:scale-110">
                    <Play
                      className="h-5 w-5 text-background translate-x-[1px] transition-colors duration-500 group-hover:text-primary"
                      strokeWidth={1.5}
                      fill="currentColor"
                    />
                  </span>
                </button>

                {/* corner ticks */}
                <span className="absolute top-2 left-2 h-3 w-3 border-l border-t border-accent/70" />
                <span className="absolute top-2 right-2 h-3 w-3 border-r border-t border-accent/70" />
                <span className="absolute bottom-2 left-2 h-3 w-3 border-l border-b border-accent/70" />
                <span className="absolute bottom-2 right-2 h-3 w-3 border-r border-b border-accent/70" />
              </div>

              {/* Caption block — unified inside same bordered card */}
              <div className="p-6 md:p-7 flex-1 flex flex-col">
                <p className="font-serif italic text-[1.05rem] leading-relaxed text-foreground/85 mb-6">
                  "{s.quote}"
                </p>
                <div className="mt-auto pt-5 border-t border-border/70">
                  <div className="font-serif text-lg text-primary leading-tight">{s.name}</div>
                  <div className="mt-1.5 text-[0.65rem] tracking-[0.25em] uppercase text-accent">
                    {s.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
