import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import crest from "@/assets/crest.png";
import { Link } from "react-router-dom";

const NAV = [
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Life", href: "/student-life" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center pt-6 px-6 pointer-events-none">
      <div 
        className={`pointer-events-auto flex items-center justify-between w-full max-w-5xl h-16 px-4 rounded-full border transition-all duration-500 shadow-2xl ${
          scrolled 
            ? "bg-white/60 backdrop-blur-2xl border-white/30" 
            : "bg-white/30 backdrop-blur-xl border-white/20"
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <img src={crest} alt="Logo" className="h-8 w-8 object-contain transition-transform group-hover:scale-110" />
          <span className="text-primary font-sans font-bold tracking-tight text-lg hidden sm:block">RichJane</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV.map((n) => (
            n.href.startsWith("/#") || n.href.startsWith("#") ? (
              <a
                key={n.label}
                href={n.href}
                className={`menu-item-hover px-3 py-1.5 text-[0.72rem] font-bold transition-all rounded-full tracking-[0.12em] uppercase ${
                  scrolled ? "text-primary/60 hover:text-primary hover:bg-primary/5" : "text-primary hover:bg-primary/5"
                }`}
              >
                {n.label}
              </a>
            ) : (
              <Link
                key={n.label}
                to={n.href}
                className={`menu-item-hover px-3 py-1.5 text-[0.72rem] font-bold transition-all rounded-full tracking-[0.12em] uppercase ${
                  scrolled ? "text-primary/60 hover:text-primary hover:bg-primary/5" : "text-primary hover:bg-primary/5"
                }`}
              >
                {n.label}
              </Link>
            )
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <Button
            asChild
            className="group hidden md:flex bg-secondary hover:bg-secondary/90 text-white rounded-full h-12 pl-6 pr-1.5 py-1.5 text-[0.7rem] font-bold tracking-widest uppercase shadow-lg shadow-secondary/20 transition-all duration-500"
          >
            <a href="#admissions" className="flex items-center gap-4">
              Apply Now
              <span className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-110">
                <ArrowUpRight className="h-4 w-4 text-white transition-all duration-500 group-hover:text-secondary group-hover:rotate-45" strokeWidth={2.5} />
              </span>
            </a>
          </Button>
          
          <button
            aria-label="Open menu"
            className="lg:hidden p-2 text-primary"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 bg-white z-[60] flex flex-col p-8 animate-fade-in pointer-events-auto overflow-y-auto">
          {/* Header in Menu */}
          <div className="flex items-center justify-between mb-12">
            <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <img src={crest} alt="Logo" className="h-12 w-12 object-contain" />
              <div className="flex flex-col">
                <span className="text-primary font-sans font-bold tracking-tight text-xl leading-none">RichJane</span>
                <span className="text-[0.55rem] text-secondary font-bold tracking-[0.2em] uppercase mt-1">Educational Complex</span>
              </div>
            </Link>
            <button 
              className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors" 
              onClick={() => setOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-0">
            {NAV.map((n, idx) => (
              <Link
                key={n.label}
                to={n.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between py-4 border-b border-primary/5 transition-all menu-item-hover px-6 -mx-6 rounded-full"
              >
                <div className="flex items-center gap-9 transition-all">
                  <span className="text-[0.65rem] font-bold text-accent/40 tracking-[0.2em] uppercase w-6">0{idx + 1}</span>
                  <span className="text-3xl font-serif text-primary group-hover:text-accent transition-all duration-500 group-hover:translate-x-2">
                    {n.label}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-primary/10 group-hover:text-accent group-hover:rotate-45 transition-all duration-500" />
              </Link>
            ))}
          </div>

          {/* CTA & Footer */}
          <div className="mt-12 flex flex-col gap-12">
            <Button
              asChild
              className="group w-full bg-secondary hover:bg-secondary/90 text-white rounded-full h-16 pl-8 pr-2 py-2 text-[0.85rem] font-bold tracking-[0.15em] uppercase shadow-xl shadow-secondary/20 transition-all duration-500"
            >
              <a href="#admissions" onClick={() => setOpen(false)} className="flex items-center justify-between">
                Apply Now
                <span className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:scale-105">
                  <ArrowUpRight className="h-5 w-5 text-white transition-all duration-500 group-hover:text-secondary" strokeWidth={2.5} />
                </span>
              </a>
            </Button>

            <div className="grid grid-cols-2 gap-8 pb-8 border-t border-primary/5 pt-12">
              <div className="flex flex-col gap-3">
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-primary/30 font-bold">Location</p>
                <p className="text-[0.8rem] text-primary/70 leading-relaxed font-medium italic">
                  Katamanso, Greater Accra, <br /> Ghana
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-primary/30 font-bold">Inquiries</p>
                <p className="text-[0.8rem] text-primary/70 font-medium">info@richjane.edu.gh</p>
                <p className="text-[0.8rem] text-primary/70 font-medium">+233 546 848 062</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
