import portrait from "@/assets/about-portrait.jpg";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-40 bg-primary text-white overflow-hidden">
      <div className="container-prose grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal reveal-left relative">
          <div className="relative rounded-[10px] overflow-hidden shadow-2xl border border-white/5">
            <img
              src={portrait}
              alt="Mrs. Abigail Mensah, Principal"
              className="w-full h-[300px] md:h-[700px] object-cover grayscale-[15%] hover:grayscale-0 hover:scale-105 transition-all duration-[2000ms]"
              loading="lazy"
            />
            {/* Subtle Overlay to ensure clipping */}
            <div className="absolute inset-0 border-[1px] border-white/10 rounded-[10px] pointer-events-none" />
          </div>
          
          {/* Decorative Corner Element */}
          <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-secondary/20 rounded-[10px] -z-10 blur-2xl" />
        </div>

        <div className="reveal reveal-right">
          <p className="text-secondary text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-8">Principal's Message</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.05] tracking-tight mb-10">
            A continuous journey <br /> of excellence.
          </h2>
          
          <div className="space-y-8 text-white/70 leading-[1.8] text-lg">
            <blockquote className="border-l-2 border-secondary pl-8 py-2 mb-10 italic text-white/90 font-serif text-xl">
              "We don't just teach children; we inspire the leaders, creators, and visionaries of tomorrow through a foundation built on character and academic rigor."
            </blockquote>

            <p>
              I warmly welcome you to RichJane Educational Complex. Our community is built on the belief that every child possesses unique potential that deserves to be carefully nurtured in an environment of safety, faith, and intellectual challenge.
            </p>
            <p>
              Our educators are more than just teachers; they are mentors committed to the holistic development of your child. We believe the years spent with us will be the most transformative of their lives.
            </p>
            
            <div className="pt-10">
              <div className="font-serif text-3xl text-secondary mb-2 italic">Mrs. Abigail Mensah</div>
              <div className="text-[0.65rem] tracking-[0.3em] uppercase text-white/40 font-bold">Principal & Founder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
