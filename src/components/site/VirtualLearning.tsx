import { Video, GraduationCap, Library } from "lucide-react";

const TILES = [
  {
    icon: Video,
    title: "Virtual Classes",
    body: "Students answer questions, submit assignments and revisit recorded lessons from the comfort of home — a seamless extension of the classroom.",
  },
  {
    icon: GraduationCap,
    title: "Faculty Supervision",
    body: "Teachers prepare assessments, share resources and record lessons online — staying connected to every student, wherever learning happens.",
  },
  {
    icon: Library,
    title: "E-Library",
    body: "A growing collection of curated e-books available through the student portal — for quiet reading at any hour.",
  },
];

export const VirtualLearning = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-forest text-primary-foreground">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="eyebrow !text-accent-soft mb-5">Digital Campus</p>
          <h2 className="font-serif text-4xl md:text-5xl leading-[1.1]">
            Learning that travels with your child.
          </h2>
          <p className="mt-6 text-primary-foreground/75 leading-relaxed">
            Our online platform brings classroom, faculty and library together — so every student
            has access to a complete Richjane education, from anywhere.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-primary-foreground/10">
          {TILES.map((t, i) => (
            <div
              key={t.title}
              className="bg-primary p-10 reveal"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <t.icon className="h-9 w-9 text-accent mb-8" strokeWidth={1.25} />
              <h3 className="font-serif text-2xl mb-3">{t.title}</h3>
              <span className="block h-px w-12 bg-accent mb-5" />
              <p className="text-primary-foreground/75 leading-relaxed text-sm">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
