import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useReveal } from "@/hooks/use-reveal";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Contact as InquiryForm } from "@/components/site/Contact";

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

const Contact = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-secondary selection:text-white">
      <SiteHeader />

      <main className="pt-0">
        {/* 1. Hero Section */}
        <section className="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <ParallaxImage 
            src="/assets/images/contact-hero.png" 
            alt="RichJane School Environment" 
            speed={0.4}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="absolute inset-0 flex items-center justify-center text-center p-8 z-10 pt-20">
            <FadeUpSection>
              <span className="text-secondary text-[0.7rem] md:text-[0.8rem] tracking-[0.3em] uppercase font-bold mb-6 block drop-shadow-md">Connect With Us</span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-[5.5rem] text-white leading-[1.05] tracking-tight drop-shadow-xl">
                Get in Touch.
              </h1>
            </FadeUpSection>
          </div>
        </section>

        {/* 2. Contact Grid */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose">
            <div className="grid lg:grid-cols-12 gap-20 lg:gap-24 items-start">
              {/* Left Column: Info */}
              <div className="lg:col-span-5">
                <FadeUpSection>
                  <span className="section-no mb-8">01 — Inquiries</span>
                  <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-12">
                    How can we <br /> assist you?
                  </h2>
                  <p className="text-muted-foreground text-xl leading-relaxed mb-16">
                    Whether you are a prospective parent, an alumnus, or a member of the community, we are here to provide the information you need.
                  </p>

                  <div className="space-y-12">
                    <div className="flex gap-6 group">
                      <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Mail className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Email Us</span>
                        <a href="mailto:admissions@richjane.edu.gh" className="text-xl md:text-2xl font-serif text-primary hover:text-secondary transition-colors">admissions@richjane.edu.gh</a>
                      </div>
                    </div>

                    <div className="flex gap-6 group">
                      <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Phone className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Call Us</span>
                        <a href="tel:+233201234567" className="text-xl md:text-2xl font-serif text-primary hover:text-secondary transition-colors">+233 20 123 4567</a>
                      </div>
                    </div>

                    <div className="flex gap-6 group">
                      <div className="h-14 w-14 rounded-full bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Visit Us</span>
                        <p className="text-xl md:text-2xl font-serif text-primary">Katamanso, Greater Accra <br /> Ghana</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-20 flex gap-4">
                    <a href="#" className="h-12 w-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-500">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="h-12 w-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-500">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href="#" className="h-12 w-12 rounded-full border border-primary/10 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-500">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </FadeUpSection>
              </div>

              {/* Right Column: Form */}
              <FadeUpSection className="lg:col-span-7 bg-muted/30 p-6 md:p-8 rounded-[30px] border border-white/50 relative">
                <InquiryForm simple={true} />
              </FadeUpSection>
            </div>
          </div>
        </section>

        {/* 3. Simplified Visit & Hours Section */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <FadeUpSection>
                <span className="section-no mb-8 text-secondary">02 — Visit Us</span>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05] tracking-tight mb-10">
                  Experience our <br /> campus in person.
                </h2>
                <p className="text-muted-foreground text-xl leading-relaxed mb-16 max-w-xl">
                  We welcome prospective families to tour our facilities and witness our community in action. Please observe our visiting hours below.
                </p>

                <div className="grid sm:grid-cols-2 gap-12 border-t border-primary/10 pt-16">
                  <div>
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">Office Hours</span>
                    <p className="text-primary font-serif text-xl leading-relaxed">
                      Mon – Fri: 8:00 AM – 4:00 PM <br />
                      Sat: 9:00 AM – 1:00 PM
                    </p>
                  </div>
                  <div>
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-secondary mb-4 block">Direct Reach</span>
                    <p className="text-primary font-serif text-xl leading-relaxed font-bold">
                      +233 24 000 0000
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">Available 24/7 for urgent campus matters.</p>
                  </div>
                </div>

                <div className="mt-16 flex gap-8">
                  <button className="h-16 px-10 bg-primary text-white rounded-full font-bold tracking-widest uppercase text-[0.7rem] hover:bg-primary/90 transition-all shadow-xl shadow-primary/10">
                    Call to Schedule
                  </button>
                  <button className="h-16 px-10 border border-primary/20 text-primary rounded-full font-bold tracking-widest uppercase text-[0.7rem] hover:bg-primary/5 transition-all">
                    Get Directions
                  </button>
                </div>
              </FadeUpSection>

              <FadeUpSection className="relative aspect-square md:aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="/assets/images/contact-hero.png" 
                  alt="RichJane Campus" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </FadeUpSection>
            </div>
          </div>
        </section>

        {/* 3. Map Section */}
        <section className="py-24 bg-white">
          <div className="container-prose">
            <FadeUpSection className="h-[60vh] min-h-[400px] relative grayscale hover:grayscale-0 transition-all duration-1000 rounded-[40px] overflow-hidden shadow-2xl border border-primary/5">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15881.670845396656!2d-0.033333!3d5.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf062d189f7f9b%3A0xc33e5c9b45f65f0!2sKatamanso%2C%20Ghana!5e0!3m2!1sen!2sus!4v1715569438000!5m2!1sen!2sus" 
                className="w-full h-full border-0" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-xl px-8 py-4 rounded-2xl shadow-2xl border border-primary/5 pointer-events-none">
                <p className="font-serif text-lg text-primary flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-secondary" />
                  Katamanso, Greater Accra, Ghana
                </p>
              </div>
            </FadeUpSection>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Contact;
