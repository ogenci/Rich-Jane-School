import { Button } from "@/components/ui/button";
import { ArrowUpRight, Phone } from "lucide-react";

export const AdmissionsCTA = () => {
  return (
    <section id="admissions" className="py-24 md:py-40 bg-white">
      <div className="container-prose">
        <div className="relative overflow-hidden bg-primary rounded-[10px] py-20 px-8 md:px-16 text-center reveal shadow-2xl">
          {/* Subtle Institutional Pattern */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 80%, white 0, transparent 40%)",
            }}
          />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="text-secondary text-[0.7rem] tracking-[0.25em] uppercase font-bold mb-6">Admissions Open</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-8">
              Begin the admission journey.
            </h2>
            <p className="text-white/70 leading-relaxed text-lg mb-12 max-w-xl mx-auto">
              Our environment is warm and welcomes new families with open arms. Speak to our admissions
              team and visit campus at your convenience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
              <Button
                asChild
                className="group bg-secondary hover:bg-secondary/90 text-white rounded-[10px] h-14 pl-10 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.25em] uppercase transition-all duration-500 hover:scale-105 shadow-xl border-none"
              >
                <a href="#contact" className="flex items-center gap-8">
                  Request a Visit
                  <span className="h-10 w-10 rounded-[8px] bg-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                    <ArrowUpRight className="h-4 w-4 text-white transition-all duration-500 group-hover:text-secondary group-hover:rotate-45" strokeWidth={2.5} />
                  </span>
                </a>
              </Button>

              <Button
                asChild
                className="group bg-white hover:bg-white/90 text-primary rounded-[10px] h-14 pl-10 pr-2 py-2 text-[0.75rem] font-bold tracking-[0.25em] uppercase transition-all duration-500 hover:scale-105 shadow-xl border-none"
              >
                <a href="tel:+233546848062" className="flex items-center gap-8">
                  Call Admissions
                  <span className="h-10 w-10 rounded-[8px] bg-primary/10 flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:scale-110">
                    <Phone className="h-4 w-4 text-primary transition-all duration-500 group-hover:text-white" strokeWidth={2} />
                  </span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
