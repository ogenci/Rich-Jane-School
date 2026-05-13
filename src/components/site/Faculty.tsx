import s1 from "@/assets/staff-1.jpg";
import s2 from "@/assets/staff-2.jpg";
import s3 from "@/assets/staff-3.jpg";
import s4 from "@/assets/staff-4.jpg";
import { Mail, Phone } from "lucide-react";

const FACULTY = [
  { 
    name: "Fred Tetteh Asornya", 
    role: "Headteacher", 
    img: s2,
    email: "headteacher@richjaneschool.com",
    phone: "+233 546 848 062",
    isPrincipal: true
  },
  { 
    name: "Mr. Kennedy", 
    role: "Administrator", 
    img: s1,
    email: "kennedy@richjaneschool.com",
    phone: "+233 553 025 650"
  },
  { 
    name: "Ezekiel Obo Quayson", 
    role: "Administrator", 
    img: s3,
    email: "ezekiel@richjaneschool.com",
    phone: "+233 553 025 650"
  },
  { 
    name: "Ninson Ama Judith", 
    role: "Bursar", 
    img: s4,
    email: "judith@richjaneschool.com",
    phone: "+233 553 025 650"
  },
];

export const Faculty = () => {
  return (
    <section id="faculty" className="py-24 md:py-40 bg-white">
      <div className="container-prose">
        <div className="max-w-3xl mb-20 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Faculty & Leadership</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">
            The dedicated educators <br className="hidden md:block" /> behind our excellence.
          </h2>
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10"
          data-reveal-stagger="120"
        >
          {FACULTY.map((f) => (
            <figure 
              key={f.name} 
              className={`reveal group relative flex flex-col bg-muted/20 rounded-[10px] overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 ${f.isPrincipal ? "ring-2 ring-accent/20" : ""}`}
            >
              {/* Profile Image - Taller 4/6 Aspect Ratio */}
              <div className="relative aspect-[4/6] overflow-hidden bg-transparent">
                <img
                  src={f.img}
                  alt={`Portrait of ${f.name}`}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1400ms]"
                  loading="lazy"
                />
                
                {/* Principal Badge */}
                {f.isPrincipal && (
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-accent text-white text-[0.6rem] font-bold tracking-widest uppercase rounded-[4px] shadow-lg">
                      Leadership
                    </span>
                  </div>
                )}

                {/* Info Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <div className="space-y-3">
                    <a href={`mailto:${f.email}`} className="flex items-center gap-2 text-white/90 text-xs hover:text-accent transition-colors">
                      <Mail className="h-3.5 w-3.5" />
                      {f.email}
                    </a>
                    <a href={`tel:${f.phone}`} className="flex items-center gap-2 text-white/90 text-xs hover:text-accent transition-colors">
                      <Phone className="h-3.5 w-3.5" />
                      {f.phone}
                    </a>
                  </div>
                </div>
              </div>

              <figcaption className="p-6 bg-white flex-1 border-t border-border/50">
                <h3 className={`font-serif text-primary leading-tight mb-2 transition-colors duration-500 group-hover:text-accent ${f.isPrincipal ? "text-2xl md:text-[1.7rem]" : "text-xl"}`}>
                  {f.name}
                </h3>
                <p className="text-[0.65rem] tracking-[0.25em] uppercase text-muted-foreground font-bold">
                  {f.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
