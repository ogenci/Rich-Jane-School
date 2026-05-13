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
            ? "bg-white/90 backdrop-blur-2xl border-border/40" 
            : "bg-white/85 backdrop-blur-xl border-white/20"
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

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden fixed inset-0 bg-black/95 backdrop-blur-xl z-[60] flex flex-col p-10 animate-fade-in pointer-events-auto">
          <button className="self-end p-4 text-white" onClick={() => setOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8 mt-12">
            {NAV.map((n) => (
              n.href.startsWith("/#") || n.href.startsWith("#") ? (
                <a
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-serif text-white/80 hover:text-white"
                >
                  {n.label}
                </a>
              ) : (
                <Link
                  key={n.label}
                  to={n.href}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-serif text-white/80 hover:text-white"
                >
                  {n.label}
                </Link>
              )
            ))}
            <Button
              asChild
              className="bg-white text-black hover:bg-white/90 rounded-full h-14 text-sm tracking-[0.18em] uppercase mt-8"
            >
              <a href="#admissions" onClick={() => setOpen(false)}>
                Apply Now
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
