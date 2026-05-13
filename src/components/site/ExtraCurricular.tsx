const ACTIVITIES = [
  {
    no: "01",
    name: "UCMAS",
    body: "Mental arithmetic mastery, building focus, memory and confidence in young mathematicians.",
  },
  {
    no: "02",
    name: "Music & Dance",
    body: "Choir, instruments and traditional dance, a celebration of culture, rhythm and self-expression.",
  },
  {
    no: "03",
    name: "Sports",
    body: "Football, athletics and team play, discipline, teamwork and the joy of healthy competition.",
  },
];

export const ExtraCurricular = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-prose">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-5">Beyond the Classroom</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.1]">
              Where talent is discovered and character is shaped.
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-muted-foreground leading-relaxed reveal">
            Co-curricular life at Richjane is taken as seriously as academics. Through music, sport
            and competitive arithmetic, students discover passions, build resilience and learn to
            lead, values that follow them long after the school bell.
          </p>
        </div>

        <div
          className="grid md:grid-cols-3 border-t border-border"
          data-reveal-stagger="130"
        >
          {ACTIVITIES.map((a) => (
            <div
              key={a.name}
              className="reveal reveal-blur group py-10 md:py-12 md:px-8 border-b md:border-b-0 md:[&:not(:last-child)]:border-r border-border transition-colors duration-700 hover:bg-secondary/30"
            >
              <div className="font-serif text-3xl text-accent mb-6 transition-transform duration-700 group-hover:translate-x-2">{a.no}</div>
              <h3 className="font-serif text-2xl text-primary mb-3 transition-colors duration-500 group-hover:text-accent">{a.name}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
