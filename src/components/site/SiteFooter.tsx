import crest from "@/assets/crest.png";

export const SiteFooter = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Massive Translucent Crest Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.05] pointer-events-none">
        <img src={crest} alt="" className="w-full h-full object-contain scale-150 rotate-[-12deg]" />
      </div>

      <div className="container-prose relative py-32 grid md:grid-cols-12 gap-20">
        <div className="md:col-span-6">
          <div className="flex items-center gap-5 mb-10">
            <img src={crest} alt="RichJane crest" className="h-16 w-16 object-contain" width={64} height={64} loading="lazy" />
            <div className="leading-tight">
              <div className="font-serif text-3xl tracking-tight">RichJane</div>
              <div className="text-[0.7rem] tracking-[0.35em] uppercase text-primary-foreground/40 font-bold">Educational Complex</div>
            </div>
          </div>
          <h3 className="font-serif text-2xl md:text-3xl text-white/90 leading-relaxed max-w-lg mb-10">
            "A continuous journey of learning, <br className="hidden md:block" /> from the very first day."
          </h3>
          <p className="text-primary-foreground/50 leading-relaxed max-w-sm text-sm">
            Providing a world-class foundation for academic success and character growth in the heart of Katamanso.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-[0.65rem] tracking-[0.32em] uppercase text-accent font-bold mb-8">Navigation</div>
          <ul className="space-y-4 text-primary-foreground/70 text-[0.75rem] font-bold tracking-[0.15em] uppercase">
            <li><a href="#about" className="hover:text-white transition-colors">The Institution</a></li>
            <li><a href="#academics" className="hover:text-white transition-colors">Academic Life</a></li>
            <li><a href="#campus" className="hover:text-white transition-colors">Campus & Facilities</a></li>
            <li><a href="#admissions" className="hover:text-white transition-colors">Admissions</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Get in Touch</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-[0.65rem] tracking-[0.32em] uppercase text-accent font-bold mb-8">Visit Us</div>
          <address className="not-italic text-primary-foreground/70 text-[0.75rem] font-bold tracking-[0.15em] uppercase leading-relaxed space-y-4">
            <div className="text-white/90 normal-case font-serif text-lg tracking-normal">Katamanso, Greater Accra, Ghana</div>
            <div><a href="tel:+233546848062" className="hover:text-white transition-colors">+233 546 848 062</a></div>
            <div><a href="mailto:info@richjaneschool.com" className="hover:text-white transition-colors normal-case font-medium">info@richjaneschool.com</a></div>
            <div className="text-primary-foreground/30 pt-4 text-[0.6rem] tracking-[0.25em]">Monday – Friday · 7:00 AM – 4:00 PM</div>
          </address>
        </div>
      </div>

      <div className="relative border-t border-white/5 py-10">
        <div className="container-prose flex flex-col md:flex-row items-center justify-between gap-6 text-[0.65rem] tracking-[0.25em] uppercase text-primary-foreground/30 font-bold">
          <span>© {new Date().getFullYear()} RichJane Educational Complex. All rights reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Institutional Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
