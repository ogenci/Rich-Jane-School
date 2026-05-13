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
      "Discipline paired with warmth. Our son's reading and reasoning have transformed, and his character along with it.",
    name: "Dr. Kwame Appiah",
    role: "Parent · Junior High",
  },
  {
    poster: parent3,
    duration: "1:24",
    quote:
      "The campus feels like a second home, safe, beautifully kept, and full of life. The teachers truly partner with us.",
    name: "Mrs. Linda Owusu",
    role: "Parent · Pre-School",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 md:py-40 bg-white">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Parent Voices</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1]">
            In their own words.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
            Hear from the families who entrust us with their children's earliest, most
            formative years.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {STORIES.map((s, idx) => (
            <article
              key={s.name}
              className="reveal group flex flex-col border border-border rounded-[10px] overflow-hidden hover:border-accent/40 transition-all duration-500 bg-white hover:shadow-2xl hover:-translate-y-2"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Image Portrait */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={s.poster}
                  alt={`Portrait of ${s.name}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1400ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Caption block */}
              <div className="p-8 md:p-10 flex-1 flex flex-col">
                <p className="font-serif italic text-xl leading-relaxed text-foreground/85 mb-8">
                  "{s.quote}"
                </p>
                <div className="mt-auto pt-6 border-t border-border">
                  <div className="font-serif text-xl text-primary leading-tight">{s.name}</div>
                  <div className="mt-2 text-[0.65rem] tracking-[0.25em] uppercase text-accent font-bold">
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
