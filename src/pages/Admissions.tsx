import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { useReveal } from "@/hooks/use-reveal";
import { Contact } from "@/components/site/Contact";
import { 
  ClipboardCheck, 
  Search, 
  MapPin, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Heart,
  Users,
  Phone,
  Calendar,
  MessageSquare,
  FileText
} from "lucide-react";
import hero from "@/assets/hero-campus.jpg";

const STEPS = [
  {
    icon: Search,
    title: "Discovery & Inquiry",
    body: "Begin by submitting an online inquiry or visiting our serene campus to experience the RichJane atmosphere.",
    step: "01"
  },
  {
    icon: ClipboardCheck,
    title: "Application & Assessment",
    body: "Submit the required documents and have your child participate in our friendly placement assessment.",
    step: "02"
  },
  {
    icon: MapPin,
    title: "The Campus Visit",
    body: "Meet our faculty and leadership to discuss how we can partner in your child's growth and success.",
    step: "03"
  },
  {
    icon: CheckCircle2,
    title: "Final Enrollment",
    body: "Upon acceptance, complete the registration and join our community of excellence and care.",
    step: "04"
  }
];

const VALUES = [
  { 
    title: "Academic Excellence", 
    body: "A rigorous curriculum that prepares students for global challenges.", 
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Unmatched Safety", 
    body: "A 24/7 monitored campus where wellbeing is our top priority.", 
    img: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Holistic Care", 
    body: "Nurturing character, faith, and emotional intelligence in every child.", 
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Community", 
    body: "A vibrant partnership between parents, students, and educators.", 
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800" 
  },
];

import { motion } from "framer-motion";

const CircularReveal = () => {
  const images = [
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=400",
  ];

  return (
    <div className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center overflow-hidden">
      {/* Central Content */}
      <div className="container-prose relative z-10 text-center max-w-3xl">
        <span className="section-no mb-10 reveal">01 — The Invitation</span>
        <h2 className="font-serif text-4xl md:text-7xl text-primary leading-tight mb-12 reveal">
          A community where <br /> potential becomes purpose.
        </h2>
        <p className="text-muted-foreground text-xl leading-relaxed mb-10 reveal">
          We believe that every child has a unique light. Our admissions process is designed to help us understand that light and show you how we can help it shine brighter than ever before.
        </p>
        <div className="flex justify-center gap-10 reveal" data-reveal-stagger="100">
          <div className="flex items-center gap-3 text-primary font-bold tracking-widest text-[0.6rem] uppercase">
            <CheckCircle2 size={14} className="text-secondary" />
            <span>International Standard</span>
          </div>
          <div className="flex items-center gap-3 text-primary font-bold tracking-widest text-[0.6rem] uppercase">
            <CheckCircle2 size={14} className="text-secondary" />
            <span>Christian Values</span>
          </div>
        </div>
      </div>

      {/* Orbiting Images */}
      {images.map((src, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ 
            delay: i * 0.1, 
            duration: 0.8, 
            type: "spring", 
            stiffness: 100 
          }}
          style={{
            width: 140,
            height: 140,
            left: "50%",
            top: "50%",
          }}
          animate={{
            x: Math.cos((i * 45 * Math.PI) / 180) * 380 - 70,
            y: Math.sin((i * 45 * Math.PI) / 180) * 380 - 70,
            rotate: 360,
          }}
          transition={{
            rotate: {
              duration: 40,
              repeat: Infinity,
              ease: "linear"
            },
            x: { duration: 1 },
            y: { duration: 1 },
            opacity: { duration: 0.5 },
            scale: { duration: 0.8 }
          } as any}
        >
          <div className="w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden hover:scale-110 transition-transform duration-500 bg-muted">
            <img src={src} alt={`School Life ${i}`} className="w-full h-full object-cover" />
          </div>
        </motion.div>
      ))}
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-secondary/5 to-transparent pointer-events-none" />
    </div>
  );
};

const Admissions = () => {
  useReveal();

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <SiteHeader />
      
      <main>
        {/* 1. Admissions Hero - REDUCED OPACITY */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary">
          <img src={hero} alt="Admissions" className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110 animate-ken-burns" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
          
          <div className="container-prose relative z-10 text-center">
            <p className="text-secondary text-[0.7rem] tracking-[0.35em] uppercase font-bold mb-8 reveal">2026/2027 Admissions Open</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] tracking-tight mb-10 reveal">
              Your child's legacy <br /> starts here.
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed reveal">
              Joining RichJane is more than an enrollment; it’s an invitation to a lifetime of excellence, character, and visionary leadership.
            </p>
          </div>
        </section>

        {/* 2. 01 — The Invitation (CIRCULAR REVEAL) */}
        <section className="bg-white">
          <CircularReveal />
        </section>

        {/* 3. The Process (IMPROVED DESIGN, MOVED UP) */}
        <section className="py-24 md:py-40 bg-primary text-white overflow-hidden">
          <div className="container-prose">
            <div className="mb-24 reveal">
              <span className="text-secondary text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-8">02 — The Process</span>
              <h2 className="font-serif text-4xl md:text-6xl leading-tight">Your 4-Step Journey</h2>
            </div>

            <div className="grid lg:grid-cols-4 gap-4">
              {STEPS.map((step, i) => (
                <div key={step.title} className="reveal relative group p-8 rounded-[10px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-700 h-full flex flex-col justify-between" style={{ transitionDelay: `${i * 150}ms` }}>
                  <div>
                    <div className="text-7xl font-serif text-white/5 absolute top-4 right-4 pointer-events-none group-hover:text-secondary/10 transition-colors">{step.step}</div>
                    <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center text-white mb-8 shadow-lg shadow-secondary/20">
                      <step.icon size={24} />
                    </div>
                    <h3 className="font-serif text-2xl mb-4 pr-12">{step.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 07 — The Form (IMPROVED DESIGN, MOVED UP) */}
        <section id="inquiry-form" className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose">
            <div className="bg-white rounded-[10px] shadow-2xl overflow-hidden reveal">
              <div className="grid lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-4 bg-primary p-12 md:p-16 text-white relative flex flex-col justify-between">
                  <div className="relative z-10">
                    <span className="text-secondary text-[0.6rem] tracking-[0.3em] uppercase font-bold mb-8 block">03 — Convert</span>
                    <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">Begin the <br /> journey today.</h2>
                    <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xs">
                      Submit your details and our team will guide you through the next steps of the RichJane experience.
                    </p>
                  </div>
                  
                  <div className="relative z-10 space-y-10 mt-12 md:mt-0">
                    <div className="flex gap-6 items-center group">
                      <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-secondary transition-all group-hover:bg-secondary group-hover:text-white">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-[0.55rem] tracking-[0.2em] uppercase font-bold opacity-50">Campus Location</p>
                        <p className="font-serif text-lg leading-tight">Katamanso, Greater Accra, <br /> Ghana</p>
                      </div>
                    </div>
                    <div className="flex gap-6 items-center group">
                      <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-secondary transition-all group-hover:bg-secondary group-hover:text-white">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-[0.55rem] tracking-[0.2em] uppercase font-bold opacity-50">Admissions Line</p>
                        <p className="font-serif text-lg">+233 546 848 062</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 100% 0%, white 0, transparent 40%)" }} />
                </div>
                
                <div className="lg:col-span-8 p-12 md:p-20">
                  <Contact simple={true} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 02 — Value (NOW WITH IMAGE CARDS) */}
        <section className="py-24 md:py-40 bg-white overflow-hidden">
          <div className="container-prose">
            <div className="mb-24 reveal">
              <span className="section-no mb-8">04 — Value</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight">
                An investment in <br /> visionary leadership.
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
              {VALUES.map((v, i) => (
                <div key={v.title} className="image-card aspect-[4/5.75] reveal" style={{ transitionDelay: `${i * 150}ms` }}>
                  <img src={v.img} alt={v.title} className="image-card-img" />
                  <div className="image-card-overlay bg-black/40" />
                  <div className="image-card-content p-8">
                    <h3 className="font-serif text-2xl text-white mb-4">{v.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{v.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Tuition & Value Proposition */}
        <section className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose grid lg:grid-cols-2 gap-20 items-center">
            <div className="reveal reveal-left">
              <span className="section-no mb-8">05 — Finance</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight mb-8">
                Transparency <br /> in every detail.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-12">
                We maintain a clear, comprehensive tuition structure designed to provide maximum value for your child's education. From campus maintenance to our specialized STEM resources.
              </p>
              
              <div className="p-8 rounded-[10px] bg-white border border-border/50 hover:border-secondary transition-colors duration-500 group">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-serif text-2xl text-primary">Fees Schedule</h4>
                  <CreditCard className="text-secondary group-hover:scale-110 transition-transform" />
                </div>
                <div className="space-y-4 mt-6 border-t border-border/40 pt-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Tuition (Termly)</span>
                    <span className="font-bold text-primary">GHS 5,000</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Feeding (Termly)</span>
                    <span className="font-bold text-primary">GHS 1,200</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Facility Maintenance (Annual)</span>
                    <span className="font-bold text-primary">GHS 800</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-4 border-t border-border/40">
                    <span className="text-muted-foreground">Registration (One-time)</span>
                    <span className="font-bold text-primary">GHS 500</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="reveal reveal-right">
              <div className="image-card aspect-square">
                <img src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=800" alt="Tuition" className="image-card-img" />
                <div className="image-card-overlay" />
                <div className="image-card-content p-12">
                   <h3 className="font-serif text-4xl text-white">"Investing in your child today, secures their world tomorrow."</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Virtual Campus Showcase */}
        <section className="py-24 md:py-40 bg-white overflow-hidden">
          <div className="container-prose">
            <div className="text-center max-w-3xl mx-auto mb-20 reveal">
              <span className="section-no mb-8">06 — Experience</span>
              <h2 className="font-serif text-4xl md:text-6xl text-primary leading-tight">See our excellence <br /> in motion.</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-10">
              <div className="reveal reveal-left group relative aspect-[16/10] overflow-hidden rounded-[10px] shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Campus Life" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
              </div>
              <div className="reveal reveal-right group relative aspect-[16/10] overflow-hidden rounded-[10px] shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Classroom" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* 8. Parent Testimonials Section */}
        <section className="py-24 md:py-40 bg-muted/30">
          <div className="container-prose text-center">
             <div className="reveal max-w-4xl mx-auto">
               <span className="section-no mb-10">07 — Community</span>
               <blockquote className="font-serif text-4xl md:text-5xl text-primary leading-tight mb-12 italic">
                 "Finding RichJane was the best decision we ever made for our son. The blend of academic rigor and genuine emotional care is something we haven't found anywhere else."
               </blockquote>
               <div className="flex flex-col items-center">
                 <div className="h-16 w-16 rounded-full overflow-hidden mb-4 shadow-xl">
                   <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200" alt="Parent" className="w-full h-full object-cover" />
                 </div>
                 <h4 className="font-serif text-2xl text-secondary">The Osei Family</h4>
                 <p className="text-[0.65rem] tracking-widest uppercase text-muted-foreground font-bold">Parents of Primary 4 Student</p>
               </div>
             </div>
          </div>
        </section>

        {/* 9. FAQ Section */}
        <section className="py-24 md:py-40 bg-white">
          <div className="container-prose">
             <div className="max-w-3xl mb-16 reveal">
               <span className="section-no mb-8">08 — FAQs</span>
               <h2 className="font-serif text-4xl md:text-5xl text-primary leading-tight">Common Questions</h2>
             </div>
             
             <div className="grid md:grid-cols-2 gap-10">
               {[
                 { q: "What are the age requirements?", a: "We admit children into Preschool from age 2, and into JHS up to age 15." },
                 { q: "Is transport provided?", a: "Yes, our GPS-tracked buses cover Katamanso, Appolonia, and Atadeka." },
                 { q: "What is the teacher-student ratio?", a: "We maintain a strict 10:1 ratio to ensure every child is known." },
                 { q: "Do you offer sibling discounts?", a: "Yes, we offer a 5% discount for the second sibling and 10% for the third." }
               ].map((faq, i) => (
                 <div key={faq.q} className="reveal p-8 bg-muted/30 rounded-[10px] border border-border/50" style={{ transitionDelay: `${i * 100}ms` }}>
                    <h4 className="font-serif text-xl text-primary mb-4">{faq.q}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                 </div>
               ))}
             </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Admissions;
