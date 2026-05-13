import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Star, Trophy, Users, BookOpen, Heart } from "lucide-react";
import hero from "@/assets/hero-campus.jpg";

const STATS = [
  "20+ Years of Excellence",
  "10:1 Student Teacher Ratio",
  "100% BECE Distinction Rate",
  "Premium International Curriculum",
  "Holistic Character Development",
  "State-of-the-Art ICT Lab",
  "Secure & Serene Campus",
];

export const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden flex flex-col bg-black">
      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="School Campus"
          className="w-full h-full object-cover opacity-80 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001a33]/70 via-black/30 to-transparent" />
      </div>

      <div className="relative flex-1 container-prose flex items-end pb-24">
        <div className="w-full flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 lg:gap-24">
          {/* Left Content */}
          <div className="lg:w-3/4 text-center lg:text-left">
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif font-medium leading-[1.1] text-white mb-8 capitalize"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              Where every child is known, <br className="hidden md:block" />
              <span className="text-white">and every potential is nurtured.</span>
            </motion.h1>
            
            <motion.p
              className="text-lg text-white font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed mb-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              RichJane Educational Complex provides a world-class foundation 
              for academic success and character growth in Katamanso.
            </motion.p>
          </div>

          {/* Right CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            <Button
              asChild
              className="group relative overflow-hidden bg-secondary hover:bg-secondary/90 text-white rounded-full h-12 pl-10 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.15em] uppercase transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(46,204,113,0.5)] shadow-xl"
            >
              <a href="#admissions" className="flex items-center gap-6">
                Apply Now
                <span className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-5 text-white transition-all duration-500 group-hover:text-secondary group-hover:rotate-45" strokeWidth={2.5} />
                </span>
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Stats Marquee Animation */}
      <div className="relative border-y border-white/10 bg-white/[0.04] backdrop-blur-md py-6 overflow-hidden">
        <div className="marquee flex gap-12 items-center">
          <div className="marquee-track flex gap-16 items-center">
            {[...STATS, ...STATS].map((stat, i) => (
              <div 
                key={i} 
                className="flex items-center gap-6 text-white text-[0.75rem] font-bold tracking-[0.25em] uppercase whitespace-nowrap"
              >
                <div className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(46,204,113,0.8)]" />
                {stat}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
