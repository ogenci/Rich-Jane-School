import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useReveal } from "@/hooks/use-reveal";

// Reusable Parallax Component
const ParallaxImage = ({ src, alt, className = "", speed = 0.25 }: { src: string, alt: string, className?: string, speed?: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden relative w-full h-full ${className}`}>
      <motion.img src={src} alt={alt} style={{ y }} className="w-full h-[150%] object-cover absolute top-[-25%] left-0" />
    </div>
  );
};

const FadeUpSection = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.section 
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.section>
);

const Journal = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="pt-0">
        {/* 1. Hero Section */}
        <section className="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <ParallaxImage 
            src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=2000" 
            alt="Journal Hero" 
            speed={0.4}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent mix-blend-multiply" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center p-8 z-10 pt-20">
            <FadeUpSection>
              <span className="text-secondary text-[0.7rem] md:text-[0.8rem] tracking-[0.3em] uppercase font-bold mb-6 block drop-shadow-md">Updates & Editorials</span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] text-white leading-[1.05] tracking-tight drop-shadow-xl">
                The Journal.
              </h1>
            </FadeUpSection>
          </div>
        </section>

        {/* 2. Featured Article */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container-prose">
            <FadeUpSection className="group cursor-pointer">
              <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                <div className="aspect-[4/3] md:aspect-[3/4] lg:aspect-square overflow-hidden rounded-[2px] relative w-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border-[0.5px] border-primary/10">
                  <img 
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200" 
                    alt="Featured Article" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="text-secondary text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-6 block">Featured Story</span>
                  <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-8 group-hover:text-secondary transition-colors duration-500">
                    Redefining the standard of global pedagogy.
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    An exclusive interview with our Head of Academics on how RichJane is integrating emerging technologies into the foundational curriculum to prepare students for an uncharted future.
                  </p>
                  <div className="flex items-center gap-4 border-t border-primary/10 pt-8 mt-8">
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-primary">By Editorial Board</span>
                    <span className="text-primary/20">•</span>
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground">Oct 12, 2026</span>
                  </div>
                </div>
              </div>
            </FadeUpSection>
          </div>
        </section>

        {/* 3. Latest Articles Grid */}
        <section className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose">
            <div className="mb-16 border-b border-primary/10 pb-8 flex justify-between items-end">
              <h2 className="font-serif text-3xl md:text-4xl text-primary">Latest Dispatches</h2>
              <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground hidden md:block hover:text-secondary cursor-pointer transition-colors">View Archive</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
              {[
                {
                  category: "Campus Life",
                  title: "The annual arts symposium draws international acclaim.",
                  excerpt: "Students from all over the world gathered to witness the stunning exhibitions crafted by our senior cohort.",
                  date: "Oct 05, 2026",
                  img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800"
                },
                {
                  category: "Alumni",
                  title: "Where are they now? Class of 2020 catches up.",
                  excerpt: "We sat down with some of our most distinguished graduates to hear about their journey through Ivy League institutions.",
                  date: "Sep 28, 2026",
                  img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800"
                },
                {
                  category: "Athletics",
                  title: "A historic victory at the regional championships.",
                  excerpt: "The RichJane track and field team shattered three long-standing records in a breathtaking performance.",
                  date: "Sep 20, 2026",
                  img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800"
                },
                {
                  category: "Admissions",
                  title: "Navigating the application process for the upcoming term.",
                  excerpt: "Everything you need to know about preparing your child for the RichJane entrance assessment.",
                  date: "Sep 15, 2026",
                  img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800"
                },
                {
                  category: "Innovation",
                  title: "The launch of our new robotics laboratory.",
                  excerpt: "A state-of-the-art facility designed to foster engineering and programming skills from an early age.",
                  date: "Sep 02, 2026",
                  img: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=800"
                },
                {
                  category: "Community",
                  title: "Our ongoing commitment to local outreach.",
                  excerpt: "How our students are making a tangible difference in the Katamanso community through weekend service projects.",
                  date: "Aug 28, 2026",
                  img: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&q=80&w=800"
                }
              ].map((article, i) => (
                <FadeUpSection key={i} className="group cursor-pointer flex flex-col h-full">
                  <div className="aspect-[4/3] overflow-hidden rounded-[2px] mb-8 border-[0.5px] border-primary/10 relative shadow-[0_15px_30px_-10px_rgba(0,0,0,0.05)]">
                    <img 
                      src={article.img} 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0 grayscale-[10%]"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/5 shadow-sm">
                      <span className="text-[0.55rem] font-bold tracking-[0.2em] uppercase text-primary">{article.category}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl lg:text-3xl text-primary leading-snug mb-4 group-hover:text-secondary transition-colors duration-500">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="border-t border-primary/10 pt-4 mt-auto">
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground">{article.date}</span>
                  </div>
                </FadeUpSection>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Newsletter Subscribe */}
        <section className="py-24 md:py-40 bg-white border-t border-primary/5">
          <div className="container-prose text-center max-w-2xl mx-auto">
            <span className="text-secondary text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-6 block">Stay Updated</span>
            <h2 className="font-serif text-4xl md:text-5xl text-primary leading-[1.05] tracking-tight mb-8">
              Subscribe to our <br /> editorial newsletter.
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Receive the latest insights, campus news, and educational thought leadership directly in your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow h-14 bg-muted/30 border border-primary/10 rounded-full px-6 text-sm outline-none focus:border-primary/30 transition-colors placeholder:text-muted-foreground/50"
              />
              <button className="h-14 bg-primary text-white rounded-full px-8 text-[0.7rem] font-bold tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                Subscribe
              </button>
            </form>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
};

export default Journal;
