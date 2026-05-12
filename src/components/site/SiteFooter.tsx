import crest from "@/assets/crest.png";

export const SiteFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-prose py-20 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <img src={crest} alt="Richjane crest" className="h-12 w-12 object-contain" width={48} height={48} loading="lazy" />
            <div className="leading-tight">
              <div className="font-serif text-xl">Richjane</div>
              <div className="text-[0.62rem] tracking-[0.28em] uppercase text-primary-foreground/60">Educational Complex</div>
            </div>
          </div>
          <p className="text-primary-foreground/70 leading-relaxed max-w-sm">
            Shaping confident, curious and compassionate young minds in the heart of Katamanso,
            Greater Accra.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent-soft mb-5">Explore</div>
          <ul className="space-y-3 text-primary-foreground/80 text-sm">
            <li><a href="#about" className="hover:text-accent">About</a></li>
            <li><a href="#academics" className="hover:text-accent">Academics</a></li>
            <li><a href="#campus" className="hover:text-accent">Campus</a></li>
            <li><a href="#faculty" className="hover:text-accent">Faculty</a></li>
            <li><a href="#admissions" className="hover:text-accent">Admissions</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-[0.65rem] tracking-[0.25em] uppercase text-accent-soft mb-5">Visit Us</div>
          <address className="not-italic text-primary-foreground/80 text-sm leading-relaxed space-y-2">
            <div>Katamanso, Greater Accra Region, Ghana</div>
            <div><a href="tel:+233546848062" className="hover:text-accent">+233 546 848 062</a></div>
            <div><a href="mailto:info@richjaneschool.com" className="hover:text-accent">info@richjaneschool.com</a></div>
            <div className="text-primary-foreground/60 pt-2">Mon — Fri · 7:00 AM – 4:00 PM</div>
          </address>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-prose py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[0.7rem] tracking-[0.2em] uppercase text-primary-foreground/50">
          <span>© {new Date().getFullYear()} Richjane Educational Complex. All rights reserved.</span>
          <span>Crafted with care.</span>
        </div>
      </div>
    </footer>
  );
};
