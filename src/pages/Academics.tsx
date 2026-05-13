import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { AdmissionsCTA } from "@/components/site/AdmissionsCTA";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowRight, BookOpen, Calculator, Globe, Microscope, Palette, Terminal } from "lucide-react";
import hero from "@/assets/facility-lab.jpg";

const STAGES = [
  {
    title: "Preschool & Early Years",
    age: "Ages 2 – 5",
    body: "A nurturing environment where curiosity is sparked through play-based learning and discovery.",
    img: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Primary Education",
    age: "Ages 6 – 11",
    body: "Building a rigorous foundation in literacy and numeracy while fostering critical thinking and character.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Junior High School",
    age: "Ages 12 – 15",
    body: "Preparing students for global success and BECE excellence through a specialized, tech-forward curriculum.",
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
  }
];

const Academics = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <SiteHeader />
      
      <main>
        {/* 1. Cinematic Hero */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
          <img src={hero} alt="Academics" className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110 animate-ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
          
          <div className="container-prose relative z-10 text-center">
            <p className="text-secondary text-[0.7rem] tracking-[0.35em] uppercase font-bold mb-8 reveal">Academic Excellence</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] tracking-tight mb-10 reveal">
              The standard <br /> of learning.
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed reveal">
              We provide a curriculum that challenges the mind and nurtures the heart, preparing students for a lifetime of success and leadership.
            </p>
          </div>
        </section>

        {/* 2. Philosophy Quote */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose text-center">
            <div className="max-w-4xl mx-auto reveal">
              <span className="section-no mb-10">01 — Philosophy</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight mb-12 italic">
                "Education is not the filling of a pail, <br className="hidden md:block" /> but the lighting of a fire."
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                At RichJane, our academic philosophy is rooted in the belief that every child is a unique learner. We blend international best practices with local context to create a curriculum that is both globally relevant and locally grounded.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Educational Stages */}
        <section className="py-24 md:py-40 bg-muted/30 overflow-hidden">
          <div className="container-prose">
            <div className="mb-20 reveal">
              <span className="section-no mb-8">02 — Stages</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight">
                A foundation built <br /> for every milestone.
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {STAGES.map((s, i) => (
                <div key={s.title} className="image-card aspect-[4/6] reveal" style={{ transitionDelay: `${i * 150}ms` }}>
                  <img src={s.img} alt={s.title} className="image-card-img" />
                  <div className="image-card-overlay" />
                  <div className="image-card-content">
                    <p className="text-secondary text-[0.6rem] tracking-[0.25em] uppercase font-bold mb-4">{s.age}</p>
                    <h3 className="font-serif text-3xl text-white leading-tight">{s.title}</h3>
                  </div>
                  <div className="image-card-reveal">
                    <p className="text-white/80 leading-relaxed text-sm mb-6">{s.body}</p>
                    <div className="flex items-center gap-2 text-secondary text-[0.6rem] font-bold tracking-[0.25em] uppercase">
                      <span>Learn More</span>
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. STEM & Innovation */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose grid lg:grid-cols-2 gap-20 items-center">
            <div className="reveal reveal-left">
              <span className="section-no mb-8">03 — Innovation</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight mb-8">
                Designed for the <br /> digital frontier.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-12">
                Our STEM curriculum integrates computer science, engineering principles, and laboratory practice from an early age, ensuring students are confident creators in a tech-driven world.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-4">
                  <div className="h-12 w-12 rounded-[10px] bg-primary/5 flex items-center justify-center">
                    <Terminal className="text-primary h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-xl text-primary">Coding & ICT</h4>
                  <p className="text-sm text-muted-foreground">Mastering digital literacy and programming foundations.</p>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="h-12 w-12 rounded-[10px] bg-primary/5 flex items-center justify-center">
                    <Microscope className="text-primary h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-xl text-primary">Scientific Inquiry</h4>
                  <p className="text-sm text-muted-foreground">Hands-on experimentation in our modern laboratories.</p>
                </div>
              </div>
            </div>
            
            <div className="reveal reveal-right relative">
              <div className="aspect-square rounded-[10px] overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" alt="STEM" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-secondary p-10 rounded-[10px] shadow-xl text-white max-w-[240px]">
                <p className="text-[0.65rem] tracking-[0.2em] uppercase font-bold mb-4 opacity-70">Focus Area</p>
                <h4 className="font-serif text-2xl leading-tight">Algorithmic Thinking</h4>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Core Subjects Grid */}
        <section className="py-24 md:py-40 bg-primary text-white">
          <div className="container-prose">
            <div className="text-center max-w-3xl mx-auto mb-24 reveal">
              <span className="text-secondary text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">The RichJane Standard</span>
              <h2 className="font-serif text-4xl md:text-6xl leading-tight">Our Core Curriculum</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { icon: BookOpen, title: "Literacy & Languages", body: "Focus on English proficiency and French as a secondary language." },
                { icon: Calculator, title: "Mathematics", body: "Problem-solving and logical reasoning at international standards." },
                { icon: Globe, title: "Social Studies", body: "Exploring our history, culture, and global connectivity." },
                { icon: Palette, title: "Creative Arts", body: "Nurturing expression through music, visual arts, and performance." },
              ].map((item, i) => (
                <div key={item.title} className="reveal flex flex-col gap-6" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="h-14 w-14 rounded-full border border-white/20 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Success Metrics */}
        <section className="py-24 md:py-40 bg-white overflow-hidden">
          <div className="container-prose grid lg:grid-cols-2 gap-20 items-center">
            <div className="reveal reveal-left">
              <div className="aspect-[4/5] rounded-[10px] overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" alt="Graduation" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <div className="reveal reveal-right">
              <span className="section-no mb-8">04 — Outcomes</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight mb-8">
                Results that open <br /> every door.
              </h2>
              <div className="space-y-10">
                <div className="flex gap-8 items-start">
                  <div className="text-4xl md:text-5xl font-serif text-secondary">100%</div>
                  <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-2">BECE Pass Rate</h4>
                    <p className="text-muted-foreground text-sm">Consistent distinctions across all core subjects year over year.</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="text-4xl md:text-5xl font-serif text-secondary">A+</div>
                  <div>
                    <h4 className="font-bold text-sm tracking-widest uppercase mb-2">Academic Standing</h4>
                    <p className="text-muted-foreground text-sm">Recognized as a premier institution for academic rigor in the region.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Final Admissions CTA */}
        <AdmissionsCTA />
      </main>

      <SiteFooter />
    </div>
  );
};

export default Academics;
