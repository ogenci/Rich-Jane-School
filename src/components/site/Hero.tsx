import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-campus.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <motion.img
          src={hero}
          alt="Richjane Educational Complex campus at golden hour"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
          initial={{ scale: 1.18, filter: "blur(16px)" }}
          animate={{ scale: 1.05, filter: "blur(0px)" }}
          transition={{ duration: 2.4, ease }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, ease }}
        />
      </div>

      <div className="relative z-10 h-full container-prose flex flex-col justify-end pb-24 md:pb-32">
        <div className="max-w-3xl text-primary-foreground">
          <motion.p
            className="eyebrow !text-accent-soft mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            Est. Greater Accra · Ghana
          </motion.p>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] mb-6">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.55, ease }}
              >
                An education with character.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic text-accent-soft"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.75, ease }}
              >
                A future with purpose.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="text-base md:text-lg text-primary-foreground/85 max-w-xl mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
          >
            From early years through Junior High, Richjane Educational Complex shapes confident,
            curious and compassionate young minds in the heart of Katamanso.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
          >
            <Button asChild className="shimmer bg-accent hover:bg-accent/90 text-accent-foreground rounded-none h-12 px-8 tracking-[0.18em] uppercase text-xs shadow-gold transition-transform duration-500 hover:-translate-y-0.5">
              <a href="#admissions" data-magnetic="0.18">Begin Admission</a>
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-none h-12 px-8 tracking-[0.18em] uppercase text-xs transition-transform duration-500 hover:-translate-y-0.5">
              <a href="#academics" data-magnetic="0.15">Explore Academics</a>
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-primary-foreground/70 text-[0.65rem] tracking-[0.3em] uppercase flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6, ease }}
      >
        <span>Discover</span>
        <motion.span
          className="block w-px bg-primary-foreground/40 origin-top"
          initial={{ scaleY: 0, height: 40 }}
          animate={{ scaleY: [0, 1, 1, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
          style={{ height: 40 }}
        />
      </motion.div>
    </section>
  );
};
