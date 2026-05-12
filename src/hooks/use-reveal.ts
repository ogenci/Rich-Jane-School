import { useEffect } from "react";

/**
 * Adds .in-view to any element with .reveal when scrolled into view.
 * Supports stagger via [data-reveal-stagger] on a parent (children stagger automatically).
 * Supports variants via classes: reveal-up (default), reveal-left, reveal-right,
 *   reveal-scale, reveal-blur, reveal-tilt, reveal-clip.
 */
export function useReveal() {
  useEffect(() => {
    // Auto-stagger children inside [data-reveal-stagger]
    document.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((parent) => {
      const step = Number(parent.dataset.revealStagger) || 90;
      const start = Number(parent.dataset.revealStaggerStart) || 0;
      Array.from(parent.children).forEach((child, i) => {
        const el = child as HTMLElement;
        if (!el.classList.contains("reveal")) el.classList.add("reveal");
        if (!el.style.transitionDelay) {
          el.style.transitionDelay = `${start + i * step}ms`;
        }
      });
    });

    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));

    // Parallax for [data-parallax] elements
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const vh = window.innerHeight;
        parallaxEls.forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.15;
          const rect = el.getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          const offset = (center - vh / 2) * speed * -1;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
        ticking = false;
      });
    };
    if (parallaxEls.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Magnetic hover for [data-magnetic]
    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups: Array<() => void> = [];
    magnets.forEach((el) => {
      const strength = Number(el.dataset.magnetic) || 0.25;
      const onMove = (ev: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const x = ev.clientX - (r.left + r.width / 2);
        const y = ev.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
      };
      const onLeave = () => {
        el.style.transform = "translate3d(0,0,0)";
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((c) => c());
    };
  }, []);
}
