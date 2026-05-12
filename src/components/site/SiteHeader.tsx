import { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import crest from "@/assets/crest.png";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Campus", href: "#campus" },
  { label: "Faculty", href: "#faculty" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/75 backdrop-blur-xl border-b border-border/50 shadow-soft"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Utility bar — fades on scroll */}
      <div
        className={`hidden md:block bg-primary text-primary-foreground/85 text-[0.7rem] tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="container-prose flex items-center justify-between py-2.5">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Admissions Open · 2026 Intake
          </span>
          <div className="flex items-center gap-6">
            <span>Mon — Fri · 7:00 AM – 4:00 PM</span>
            <a
              href="tel:+233546848062"
              className="inline-flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Phone className="h-3 w-3" /> +233 546 848 062
            </a>
          </div>
        </div>
      </div>

      <div
        className={`container-prose flex items-center justify-between transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src={crest}
              alt="Richjane crest"
              className={`object-contain transition-all duration-500 ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              }`}
              width={48}
              height={48}
            />
          </div>
          <div className="leading-tight">
            <div
              className={`font-serif text-primary transition-all duration-500 ${
                scrolled ? "text-lg" : "text-xl"
              }`}
            >
              Richjane
            </div>
            <div className="text-[0.6rem] tracking-[0.3em] uppercase text-muted-foreground">
              Educational Complex
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 bg-background/40 backdrop-blur-md border border-border/50 card-rounded px-2 py-1.5 shadow-soft">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[0.78rem] tracking-wide text-foreground/75 hover:text-primary px-4 py-2 rounded-md transition-colors duration-300 hover:bg-accent/10 relative"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            className="shimmer group bg-primary hover:bg-primary-glow text-primary-foreground card-rounded px-5 h-11 tracking-[0.15em] uppercase text-[0.7rem] shadow-soft transition-all duration-500 hover:shadow-gold"
          >
            <a href="#admissions" data-magnetic="0.15" className="inline-flex items-center gap-2">
              Begin Admission
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </Button>
        </div>

        <button
          aria-label="Open menu"
          className="lg:hidden p-2 text-primary"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl animate-fade-up">
          <div className="container-prose py-6 flex flex-col gap-5">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-base tracking-wide text-foreground/90 hover:text-accent"
              >
                {n.label}
              </a>
            ))}
            <Button
              asChild
              className="bg-primary hover:bg-primary-glow card-rounded mt-2 h-12 tracking-[0.15em] uppercase text-xs"
            >
              <a href="#admissions" onClick={() => setOpen(false)}>
                Begin Admission
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
