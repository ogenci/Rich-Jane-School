import { useRef } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { useReveal } from "@/hooks/use-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Heart, Music, Trophy, Users, BookOpen, Coffee, Compass } from "lucide-react";
import { Link } from "react-router-dom";

// Parallax Image Component for heavy scroll animations
const ParallaxImage = ({ src, alt, className = "", speed = 0.25 }: { src: string, alt: string, className?: string, speed?: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Calculate movement based on speed. speed=0.25 means 25% movement up and down.
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);

  return (
    <div ref={ref} className={`overflow-hidden relative w-full h-full ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ y }}
        className="w-full h-[150%] object-cover absolute top-[-25%] left-0"
      />
    </div>
  );
};

const BurstImage = ({ src, alt, scrollYProgress, posX, posY, burstScale, burstOpacity }: any) => {
  const x = useTransform(scrollYProgress, [0.6, 0.8], ["0%", posX]);
  const y = useTransform(scrollYProgress, [0.6, 0.8], ["0%", posY]);
  
  return (
    <motion.div 
      className="absolute inset-0 shadow-2xl rounded-2xl overflow-hidden border-4 border-white bg-white"
      style={{ scale: burstScale, opacity: burstOpacity, x, y, zIndex: 5 }}
    >
      <img src={src} className="w-full h-full object-cover" alt={alt} />
    </motion.div>
  );
};

const CultureBurst = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const imgs = [
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac", // 1
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644", // 2
    "https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206", // 3
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", // 4
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b", // 5
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5", // 6
    "https://images.unsplash.com/photo-1517649763962-0c623066013b", // 7
    "https://images.unsplash.com/photo-1546519638-68e109498ffc", // 8
    "https://images.unsplash.com/photo-1552667466-07770ae110d0", // 9
  ].map(s => s + "?auto=format&fit=crop&q=80&w=800");

  const gridScale = useTransform(scrollYProgress, [0.6, 0.8], [1, 0.45]);

  // Image 1: Pops up early, stays central, then moves to grid pos [0,0]
  const img1Scale = useTransform(scrollYProgress, [0, 0.1, 0.6, 0.8], [0.5, 1, 1, 1]);
  const img1Opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);
  const img1X = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "-105%"]);
  const img1Y = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "-105%"]);
  const img1Rot = useTransform(scrollYProgress, [0.1, 0.6, 0.8], [-5, -5, 0]);

  // Image 2: Stacks up
  const img2Scale = useTransform(scrollYProgress, [0.1, 0.2, 0.6, 0.8], [0.5, 1, 1, 1]);
  const img2Opacity = useTransform(scrollYProgress, [0.1, 0.15], [0, 1]);
  const img2X = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "0%"]);
  const img2Y = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "-105%"]);
  const img2Rot = useTransform(scrollYProgress, [0.2, 0.6, 0.8], [5, 5, 0]);

  // Image 3: Stacks up
  const img3Scale = useTransform(scrollYProgress, [0.2, 0.3, 0.6, 0.8], [0.5, 1, 1, 1]);
  const img3Opacity = useTransform(scrollYProgress, [0.2, 0.25], [0, 1]);
  const img3X = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "105%"]);
  const img3Y = useTransform(scrollYProgress, [0.6, 0.8], ["0%", "-105%"]);
  const img3Rot = useTransform(scrollYProgress, [0.3, 0.6, 0.8], [-2, -2, 0]);

  const burstOpacity = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]);
  const burstScale = useTransform(scrollYProgress, [0.6, 0.8], [0.5, 1]);

  const burstTransforms = [
    { x: "-105%", y: "0%" },
    { x: "0%", y: "0%" },
    { x: "105%", y: "0%" },
    { x: "-105%", y: "105%" },
    { x: "0%", y: "105%" },
    { x: "105%", y: "105%" },
  ];

  return (
    <div ref={containerRef} className="h-[400vh] relative bg-muted/30">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        <motion.div 
           className="absolute z-50 text-center pointer-events-none"
           style={{ 
             opacity: useTransform(scrollYProgress, [0.5, 0.6], [1, 0]),
             y: useTransform(scrollYProgress, [0.5, 0.6], [0, -50])
           }}
        >
           <span className="section-no mb-8 bg-white/80 backdrop-blur-md px-6 py-2 rounded-full inline-block shadow-sm">01 — The Culture</span>
           <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mt-6 bg-white/80 backdrop-blur-md px-8 py-4 rounded-2xl shadow-sm">
             A tapestry of <br /> diverse brilliance.
           </h2>
        </motion.div>

        <motion.div 
          className="relative w-[280px] h-[380px] md:w-[350px] md:h-[480px]"
          style={{ scale: gridScale }}
        >
          <motion.div 
            className="absolute inset-0 shadow-2xl rounded-2xl overflow-hidden border-4 border-white bg-white"
            style={{ scale: img1Scale, opacity: img1Opacity, x: img1X, y: img1Y, rotate: img1Rot, zIndex: 30 }}
          >
            <img src={imgs[0]} className="w-full h-full object-cover" alt="Culture 1" />
          </motion.div>
          <motion.div 
            className="absolute inset-0 shadow-2xl rounded-2xl overflow-hidden border-4 border-white bg-white"
            style={{ scale: img2Scale, opacity: img2Opacity, x: img2X, y: img2Y, rotate: img2Rot, zIndex: 20 }}
          >
            <img src={imgs[1]} className="w-full h-full object-cover" alt="Culture 2" />
          </motion.div>
          <motion.div 
            className="absolute inset-0 shadow-2xl rounded-2xl overflow-hidden border-4 border-white bg-white"
            style={{ scale: img3Scale, opacity: img3Opacity, x: img3X, y: img3Y, rotate: img3Rot, zIndex: 10 }}
          >
            <img src={imgs[2]} className="w-full h-full object-cover" alt="Culture 3" />
          </motion.div>

          {burstTransforms.map((pos, i) => (
            <BurstImage 
              key={i} 
              src={imgs[i+3]} 
              alt={`Culture ${i+4}`} 
              scrollYProgress={scrollYProgress} 
              posX={pos.x} 
              posY={pos.y} 
              burstScale={burstScale} 
              burstOpacity={burstOpacity} 
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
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

const StudentLife = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-secondary selection:text-white">
      <ScrollProgress />
      <SiteHeader />
      
      <main>
        {/* 1. Hero Section - The Awakening */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=2000" alt="Student Life Hero" className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
          
          <div className="container-prose relative z-10 text-center flex flex-col items-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-secondary text-[0.7rem] tracking-[0.4em] uppercase font-bold mb-8"
            >
              RichJane Campus Life
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 1.2 }}
              className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif font-medium leading-[1.1] text-white mb-10 capitalize tracking-tight"
            >
              Beyond <br className="hidden md:block"/> the Classroom.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-white/80 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed font-light"
            >
              A vibrant ecosystem where intellect, character, and lifelong friendships are forged daily.
            </motion.p>
          </div>
        </section>

        {/* 2. The Culture - Cinematic Burst Scroll Animation */}
        <CultureBurst />

        {/* 3. Spiritual & Character Formation */}
        <FadeUpSection className="bg-primary text-white py-24 md:py-40 overflow-hidden relative">
          <div className="absolute inset-0 opacity-20">
            <ParallaxImage 
              src="https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?auto=format&fit=crop&q=80&w=2000" 
              alt="Spiritual Growth Background" 
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
          
          <div className="container-prose relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <span className="text-secondary text-[0.7rem] tracking-[0.3em] uppercase font-bold mb-8 block">02 — Formation</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-10">Rooted in <br /> higher purpose.</h2>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  Our Christian foundation provides a moral compass that guides everything we do. Through chapel services, mentorship, and community outreach, students develop a deep sense of empathy, integrity, and spiritual resilience.
                </p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-6 mt-12">
                    <div className="aspect-[3/4] rounded-[10px] overflow-hidden">
                      <ParallaxImage src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" alt="Mentorship" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="aspect-[3/4] rounded-[10px] overflow-hidden">
                      <ParallaxImage src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800" alt="Community" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUpSection>

        {/* 4. Architecture (Replaced Boarding) */}
        <section className="relative h-[90vh] overflow-hidden">
          <ParallaxImage 
            src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=2000" 
            alt="Campus Architecture" 
            speed={0.5}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/40" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center p-8">
            <FadeUpSection className="max-w-4xl bg-white/10 backdrop-blur-md p-12 md:p-20 rounded-[10px] border border-white/20 shadow-2xl">
              <span className="text-secondary text-[0.7rem] tracking-[0.3em] uppercase font-bold mb-6 block drop-shadow-md">03 — Architecture</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] tracking-tight mb-8 drop-shadow-lg">A masterpiece of <br /> modern design.</h2>
              <p className="text-white/90 text-lg md:text-xl leading-relaxed drop-shadow-md">
                Our campus infrastructure is designed to inspire. From state-of-the-art laboratories to expansive creative studios, every space is meticulously crafted to elevate the learning experience and foster innovation.
              </p>
            </FadeUpSection>
          </div>
        </section>

        {/* 5. Athletics & Dynamism */}
        <FadeUpSection className="py-24 md:py-40 bg-white">
          <div className="container-prose">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
              <div>
                <span className="section-no mb-8">04 — Athletics</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight">Forged in <br /> competition.</h2>
              </div>
              <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
                Physical education is integral to the RichJane philosophy. We breed champions who understand the value of teamwork, discipline, and sheer determination.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 h-[400px] md:h-[600px] rounded-[10px] overflow-hidden group">
                <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                  <ParallaxImage src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1200" alt="Sports" className="w-full h-full" />
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="h-[200px] md:h-[288px] rounded-[10px] overflow-hidden group">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800" alt="Basketball" className="w-full h-full" />
                  </div>
                </div>
                <div className="h-[200px] md:h-[288px] rounded-[10px] overflow-hidden group">
                  <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                    <ParallaxImage src="https://images.unsplash.com/photo-1552667466-07770ae110d0?auto=format&fit=crop&q=80&w=800" alt="Track" className="w-full h-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUpSection>

        {/* 6. Creative Arts Gallery */}
        <FadeUpSection className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose text-center mb-20">
            <span className="section-no mb-8">05 — Expression</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-8">The canvas of <br /> imagination.</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              From symphony orchestras to avant-garde theatre, our creative arts programs give students the platform to express their deepest emotions and highest ideals.
            </p>
          </div>
          
          <div className="container-prose">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              <motion.div whileHover={{ y: -10 }} className="aspect-[3/4] rounded-[10px] overflow-hidden shadow-lg mt-12">
                <ParallaxImage src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=600" alt="Music" />
              </motion.div>
              <motion.div whileHover={{ y: -10 }} className="aspect-[3/4] rounded-[10px] overflow-hidden shadow-lg">
                <ParallaxImage src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=600" alt="Art" />
              </motion.div>
              <motion.div whileHover={{ y: -10 }} className="aspect-[3/4] rounded-[10px] overflow-hidden shadow-lg mt-24">
                <ParallaxImage src="https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&q=80&w=600" alt="Theatre" />
              </motion.div>
              <motion.div whileHover={{ y: -10 }} className="aspect-[3/4] rounded-[10px] overflow-hidden shadow-lg mt-8">
                <ParallaxImage src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=600" alt="Dance" />
              </motion.div>
            </div>
          </div>
        </FadeUpSection>

        {/* 7. Leadership & Global Citizenship */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose">
            <div className="bg-primary rounded-[10px] shadow-2xl overflow-hidden flex flex-col lg:flex-row items-stretch">
              <div className="lg:w-1/2 p-12 md:p-20 text-white flex flex-col justify-center">
                <span className="text-secondary text-[0.6rem] tracking-[0.3em] uppercase font-bold mb-8 block">06 — Leadership</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-8">Architects of <br /> the future.</h2>
                <p className="text-white/70 leading-relaxed mb-12">
                  We don't just teach history; we prepare students to make it. Through Model UN, debate clubs, and student government, RichJane students learn the art of diplomacy, public speaking, and actionable leadership.
                </p>
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center">
                    <Compass size={20} className="text-secondary" />
                  </div>
                  <div className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center">
                    <Users size={20} className="text-secondary" />
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 relative min-h-[400px]">
                <ParallaxImage 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student Leadership" 
                  className="absolute inset-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. The Dining Experience */}
        <FadeUpSection className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative h-[600px] rounded-[10px] overflow-hidden shadow-2xl group">
              <div className="w-full h-full transition-transform duration-1000 group-hover:scale-105">
                <ParallaxImage 
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=1200" 
                  alt="Dining Hall" 
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="section-no mb-8">07 — Nourishment</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-10">
                Where family <br /> gathers daily.
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed mb-10">
                The dining hall is the social nexus of RichJane. It's where rigorous days are punctuated by laughter, shared meals, and culinary excellence curated by top-tier nutritionists.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-sm font-bold text-primary tracking-widest uppercase">
                  <Coffee size={16} className="text-secondary" /> Farm-to-Table Ingredients
                </li>
                <li className="flex items-center gap-4 text-sm font-bold text-primary tracking-widest uppercase">
                  <Coffee size={16} className="text-secondary" /> Global Cuisine Options
                </li>
                <li className="flex items-center gap-4 text-sm font-bold text-primary tracking-widest uppercase">
                  <Coffee size={16} className="text-secondary" /> Dietary Accommodations
                </li>
              </ul>
            </div>
          </div>
        </FadeUpSection>

        {/* 9. Final CTA - Join the Family */}
        <section className="py-24 md:py-40 bg-muted/30 overflow-hidden relative">
          <div className="container-prose relative z-10">
            <div className="bg-primary rounded-[20px] md:rounded-[40px] p-10 md:p-20 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]">
              
              {/* Decorative Glow Elements */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

              <div className="relative z-10 lg:w-1/2 text-center lg:text-left">
                <span className="text-secondary text-[0.7rem] tracking-[0.4em] uppercase font-bold mb-8 block">08 — The Future</span>
                <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-12">
                  Your story <br className="hidden md:block" /> belongs <br className="hidden md:block" /> in our halls.
                </h2>
                <Link 
                  to="/admissions" 
                  className="inline-flex items-center gap-4 bg-white text-primary rounded-full h-14 pl-8 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:-translate-y-1 group"
                >
                  Begin Your Journey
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
                      alt="Graduation" 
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

export default StudentLife;
