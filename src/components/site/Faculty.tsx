import s1 from "@/assets/staff-1.jpg";
import s2 from "@/assets/staff-2.jpg";
import s3 from "@/assets/staff-3.jpg";
import s4 from "@/assets/staff-4.jpg";

const FACULTY = [
  { name: "Mr. Kennedy", role: "Administrator", img: s1 },
  { name: "Fred Tetteh Asornya", role: "Headteacher", img: s2 },
  { name: "Ezekiel Obo Quayson", role: "Administrator", img: s3 },
  { name: "Ninson Ama Judith", role: "Bursar", img: s4 },
];

export const Faculty = () => {
  return (
    <section id="faculty" className="py-24 md:py-32 bg-secondary/40">
      <div className="container-prose">
        <div className="max-w-2xl mb-16 reveal">
          <p className="eyebrow mb-5">Faculty & Leadership</p>
          <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.1]">
            The educators who make Richjane home.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            A dedicated team of professionals — always at the service of your child's growth.
          </p>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          data-reveal-stagger="120"
        >
          {FACULTY.map((f) => (
            <figure key={f.name} className="reveal reveal-tilt group">
              <div className="relative img-zoom aspect-[4/5] bg-muted">
                <img
                  src={f.img}
                  alt={`Portrait of ${f.name}, ${f.role}`}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-[filter] duration-[1400ms]"
                  loading="lazy"
                  width={800}
                  height={1024}
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-accent/0 group-hover:ring-accent/50 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              <figcaption className="pt-5">
                <h3 className="font-serif text-xl text-primary transition-colors duration-500 group-hover:text-accent">{f.name}</h3>
                <p className="text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground mt-1">{f.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
