import { useRef } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { useReveal } from "@/hooks/use-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Heart, Shield, BookOpen, Compass, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { About as PrincipalMessage } from "@/components/site/About";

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



const About = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-secondary selection:text-white">
      <ScrollProgress />
      <SiteHeader />
      
      <main>
        {/* 1. Hero Section - Prologue */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2000" alt="RichJane Legacy" className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
          
          <div className="container-prose relative z-10 text-center flex flex-col items-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-secondary text-[0.7rem] tracking-[0.4em] uppercase font-bold mb-8"
            >
              RichJane Educational Complex
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1.2 }}
              className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif font-medium leading-[1.1] text-white mb-10 capitalize tracking-tight"
            >
              A legacy of <br className="hidden md:block"/> light.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-white/80 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-light"
            >
              Discover the history, the vision, and the uncompromising standards that make RichJane a beacon of excellence.
            </motion.p>
          </div>
        </section>

        {/* 2. Our Origins (The Journey) */}
        <section className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose">
            <div className="mb-16 md:mb-24 text-center">
              <span className="section-no mb-8 mx-auto">01 — Origins</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-primary leading-[1.05] tracking-tight">
                A journey born from <br className="hidden md:block" /> a singular vision.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
              {/* Step 1 */}
              <FadeUpSection className="flex flex-col gap-6 group">
                <div className="aspect-[4/5] rounded-[15px] overflow-hidden shadow-2xl relative w-full border-4 border-white/40">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" alt="The Beginning" speed={0.15} />
                  </div>
                </div>
                <div>
                  <span className="text-secondary text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-3 block">The Seed</span>
                  <p className="text-xl md:text-2xl font-serif text-primary leading-snug mb-3">
                    "It started with a belief that education should heal, not just instruct."
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Founded over a decade ago in Katamanso, RichJane began as a sanctuary for passionate minds. We didn't just want to build a school; we wanted to craft an environment where every child felt a profound sense of belonging.
                  </p>
                </div>
              </FadeUpSection>

              {/* Step 2 */}
              <FadeUpSection className="flex flex-col gap-6 group">
                <div className="aspect-[4/5] rounded-[15px] overflow-hidden shadow-2xl relative w-full border-4 border-white/40">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" alt="The Growth" speed={0.15} />
                  </div>
                </div>
                <div>
                  <span className="text-secondary text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-3 block">The Growth</span>
                  <p className="text-xl md:text-2xl font-serif text-primary leading-snug mb-3">
                    A sprawling community bound by shared values.
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    As our walls expanded, so did our family. What began as a small initiative rapidly blossomed into a massive campus of intellectual rigor and Christian values, becoming a cornerstone of excellence in Ghana.
                  </p>
                </div>
              </FadeUpSection>

              {/* Step 3 */}
              <FadeUpSection className="flex flex-col gap-6 group">
                <div className="aspect-[4/5] rounded-[15px] overflow-hidden shadow-2xl relative w-full border-4 border-white/40">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1200" alt="The Present" speed={0.15} />
                  </div>
                </div>
                <div>
                  <span className="text-secondary text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-3 block">The Legacy</span>
                  <p className="text-xl md:text-2xl font-serif text-primary leading-snug mb-3">
                    A testament to what is possible when relentless dedication meets a higher purpose.
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Today, we stand as a testament to what is possible when relentless dedication meets a higher purpose. The journey is ongoing, and every new student adds a vibrant stroke to our masterpiece.
                  </p>
                </div>
              </FadeUpSection>
            </div>
          </div>
        </section>

        {/* 3. The Principal's Message (Reused Homepage Component) */}
        <div className="bg-primary">
          <PrincipalMessage />
        </div>

        {/* 4. Core Philosophy */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-primary/10 pb-12">
              <div>
                <span className="section-no mb-8">03 — Philosophy</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">The pillars of <br /> our institution.</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-sm mt-8 md:mt-0">
                A highly intentional framework designed to construct the leaders of tomorrow.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-y-16 md:divide-x-[0.5px] md:divide-primary/30">
              {[
                { num: "I", title: "Moral Integrity", desc: "We believe that true education forms the character before it shapes the mind. It is the absolute foundation of our pedagogy." },
                { num: "II", title: "Academic Rigor", desc: "Our international curriculum challenges students to exceed global standards, fostering a deep, unrelenting curiosity." },
                { num: "III", title: "Holistic Care", desc: "Every child is known, loved, and nurtured in an environment designed for ultimate psychological and emotional safety." }
              ].map((val, i) => (
                <FadeUpSection key={val.title} className={`relative ${i === 0 ? 'md:pr-12' : i === 1 ? 'md:px-12' : 'md:pl-12'}`}>
                  <div className="font-serif text-7xl text-secondary/30 mb-8 font-light tracking-tighter">{val.num}</div>
                  <h3 className="font-sans text-sm font-bold tracking-[0.2em] uppercase text-primary mb-6">{val.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">{val.desc}</p>
                </FadeUpSection>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Meet Our Team (Replaced Environment) */}
        <section className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-primary/10 pb-12">
              <div>
                <span className="section-no mb-8">04 — The Team</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">Meet our <br /> leadership.</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-sm mt-8 md:mt-0">
                A collective of visionary educators and industry veterans dedicated to shaping the future.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16">
              {[
                { name: "Mrs. Abigail Mensah", role: "Principal & Founder", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
                { name: "Dr. Samuel Osei", role: "Head of Academics", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
                { name: "Grace Addo", role: "Dean of Students", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" },
                { name: "Michael Kwarteng", role: "Director of Arts", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
                { name: "Sarah Nartey", role: "Head of Sciences", img: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&q=80&w=400" },
                { name: "Kwame Boateng", role: "Director of Athletics", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
                { name: "Linda Appiah", role: "Head of Humanities", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=400" },
                { name: "David Ofori", role: "Chief Financial Officer", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" },
                { name: "Rebecca Asare", role: "Head of Admissions", img: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&q=80&w=400" },
              ].map((member, i) => (
                <FadeUpSection key={member.name} className="group">
                  <div className="aspect-[4/5] overflow-hidden rounded-[2px] mb-6 bg-primary/5 relative">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0 grayscale-[20%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <h3 className="font-serif text-2xl text-primary mb-1 group-hover:text-secondary transition-colors duration-500">{member.name}</h3>
                  <p className="text-[0.65rem] tracking-[0.2em] uppercase font-bold text-muted-foreground">{member.role}</p>
                </FadeUpSection>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How to Apply (Replaced Leadership) */}
        <section className="py-24 md:py-40 bg-white relative z-10">
          <div className="container-prose">
            <div className="text-center max-w-3xl mx-auto mb-24 md:mb-32">
              <span className="section-no mb-8 mx-auto">05 — Admission</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-8">
                How to join our <br /> legacy.
              </h2>
              <p className="text-muted-foreground text-lg">
                Our admissions process is designed to be as thorough as it is welcoming, ensuring that every student who walks through our doors is ready to thrive.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 relative">
              {/* Connecting line for desktop */}
              <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-[1px] bg-primary/10 -z-10" />

              {[
                { 
                  step: "01", 
                  title: "Discovery & Inquiry", 
                  desc: "Connect with our admissions team to learn about our curriculum, culture, and whether we are the right fit for your family." 
                },
                { 
                  step: "02", 
                  title: "Application & Assessment", 
                  desc: "Submit your comprehensive application and have your child complete an age-appropriate entrance assessment." 
                },
                { 
                  step: "03", 
                  title: "The Campus Visit", 
                  desc: "Experience the RichJane environment firsthand, tour the facilities, and engage in a conversational family interview." 
                },
                { 
                  step: "04", 
                  title: "Acceptance & Enrollment", 
                  desc: "Receive your formal offer and complete the onboarding process to officially join the RichJane legacy." 
                }
              ].map((val) => (
                <FadeUpSection key={val.step} className="bg-white p-8 border-[0.5px] border-primary/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] rounded-[20px] relative group hover:-translate-y-2 transition-transform duration-500">
                  <div className="h-20 w-20 rounded-full bg-primary text-secondary flex items-center justify-center font-serif text-3xl mx-auto -mt-16 mb-8 border-8 border-white shadow-xl transition-transform duration-500 group-hover:scale-110">
                    {val.step}
                  </div>
                  <h3 className="font-sans text-lg font-bold tracking-[0.1em] text-primary mb-4 text-center">{val.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed text-center">{val.desc}</p>
                </FadeUpSection>
              ))}
            </div>

            <div className="mt-20 text-center">
              <Link 
                to="/admissions" 
                className="inline-flex items-center gap-4 bg-primary text-white rounded-full h-14 pl-8 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 group"
              >
                Begin Application
                <span className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                  <ArrowRight className="h-4 w-4 text-white transition-all duration-500 group-hover:text-primary group-hover:-rotate-45" strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 7. Institutional Impact (Stats) */}
        <section className="py-24 md:py-32 bg-primary text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, white 0, transparent 40%)" }} />
          <div className="container-prose relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              {[
                { label: "Founded", value: "2012" },
                { label: "Student Body", value: "800+" },
                { label: "Faculty", value: "120+" },
                { label: "Alumni Network", value: "3k+" }
              ].map((stat, i) => (
                <FadeUpSection key={i} className="flex flex-col items-center">
                  <div className="font-serif text-5xl md:text-7xl text-secondary mb-4 drop-shadow-lg">{stat.value}</div>
                  <div className="text-[0.65rem] tracking-[0.3em] uppercase font-bold text-white/60">{stat.label}</div>
                </FadeUpSection>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Final CTA - The Floating Card */}
        <section className="py-24 md:py-40 bg-muted/30 overflow-hidden relative">
          <div className="container-prose relative z-10">
            <div className="bg-primary rounded-[20px] md:rounded-[40px] p-10 md:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]">
              
              {/* Decorative Glow Elements */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

              <div className="relative z-10 lg:w-1/2 text-center lg:text-left">
                <span className="text-secondary text-[0.7rem] tracking-[0.4em] uppercase font-bold mb-8 block">08 — The Next Step</span>
                <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-12">
                  Your legacy <br className="hidden md:block" /> awaits <br className="hidden md:block" /> with us.
                </h2>
                <Link 
                  to="/admissions" 
                  className="inline-flex items-center gap-4 bg-white text-primary rounded-full h-14 pl-8 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:-translate-y-1 group"
                >
                  Apply For Admission
                  <span className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:scale-110">
                    <ArrowRight className="h-4 w-4 text-primary transition-all duration-500 group-hover:text-white group-hover:-rotate-45" strokeWidth={2.5} />
                  </span>
                </Link>
              </div>

              <div className="relative z-10 lg:w-5/12 w-full max-w-md mx-auto">
                <div className="aspect-[3/4] md:aspect-[4/5] rounded-[15px] overflow-hidden shadow-2xl md:rotate-3 hover:rotate-0 transition-all duration-700 border-4 md:border-8 border-white/10 group bg-white/5">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage 
                      src="https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&q=80&w=1200" 
                      alt="Apply Now" 
                      speed={0.15}
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
};

export default About;
