import { Video, GraduationCap, Library, Play, ArrowRight } from "lucide-react";

const TILES = [
  {
    icon: Video,
    title: "Virtual Classes",
    body: "Students answer questions, submit assignments and revisit recorded lessons from the comfort of home.",
    img: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&q=80&w=800",
  },
  {
    icon: GraduationCap,
    title: "Faculty Supervision",
    body: "Teachers prepare assessments, share resources and record lessons online, staying connected to every student.",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
  },
  {
    icon: Library,
    title: "E-Library",
    body: "A growing collection of curated e-books available through the student portal, for quiet reading at any hour.",
    img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800",
  },
];

export const VirtualLearning = () => {
  return (
    <section className="py-24 md:py-40 bg-white overflow-hidden">
      <div className="container-prose">
        <div className="max-w-3xl mb-20 reveal">
          <p className="text-accent text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Digital Campus</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">
            Learning that travels <br className="hidden md:block" /> with your child.
          </h2>
          <p className="mt-8 text-muted-foreground leading-relaxed text-lg max-w-2xl">
            Our online platform brings classroom, faculty and library together, so every student
            has access to a complete RichJane education, from anywhere.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {TILES.map((t, i) => (
            <div
              key={t.title}
              className="group relative aspect-[4/5] md:aspect-[4/6] overflow-hidden rounded-[10px] bg-[#001a33] reveal shadow-2xl transition-all duration-700 hover:-translate-y-2"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Cinematic Image Background */}
              <img 
                src={t.img}
                alt={t.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-0 group-hover:scale-105 transition-all duration-[2000ms]"
                loading="lazy"
              />
              
              {/* Dynamic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001a33] via-[#001a33]/20 to-transparent z-10" />

              {/* Top Glassmorphism Icon - Colored by default */}
              <div className="absolute top-8 left-8 z-20">
                 <div className="h-14 w-14 rounded-[10px] bg-accent flex items-center justify-center border border-white/20 transition-all duration-700 shadow-xl group-hover:scale-110">
                   <t.icon className="h-6 w-6 text-white" strokeWidth={1.5} />
                 </div>
              </div>

              {/* Bottom Content Area - Visible by default */}
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 z-20">
                <div className="relative">
                  <h3 className="font-serif text-3xl text-white mb-4 leading-tight">
                    {t.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed text-sm line-clamp-3 mb-6">
                    {t.body}
                  </p>
                  
                  {/* Explore Link - Visible by default */}
                  <div className="flex items-center gap-2 text-accent text-[0.6rem] font-bold tracking-[0.25em] uppercase transition-all duration-500 group-hover:gap-3">
                    <span>Explore Platform</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>

              {/* Play Button Indicator */}
              <div className="absolute top-8 right-8 z-20">
                <div className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Play size={12} className="text-white fill-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
