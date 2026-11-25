import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Nestory hero (responsive)
 * npm i gsap
 * Tailwind v3/v4 required. Fonts: Instrument Serif, Space Mono, Inter Tight
 * (loaded by the <link> below). Swap HERO_IMG / THUMB_IMG for your own photos.
 *
 * The navigation lives in Navbar.jsx. Render it just above this section:
 *   <Navbar /> <NestoryHero /> ...
 *
 * Breakpoints
 *  - base (<768px):  content stacked at the bottom, full-bleed photo
 *  - md  (>=768px):  photo gets the left white gutter
 *  - lg  (>=1024px): headline left, rating + copy + CTA right (matches the design)
 */

const HERO_IMG =
  "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=2400&q=80";
const THUMB_IMG =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80";

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5B301" aria-hidden>
      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
    </svg>
  );
}

function GoogleG() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5Z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1Z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48Z" />
    </svg>
  );
}

const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export default function NestoryHero() {
  const root = useRef(null);

  /* ---------- intro + CTA hover ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-hero-frame]", {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.3,
          ease: "power4.inOut",
        })
          .from("[data-hero-img]", { scale: 1.25, duration: 1.8 }, 0)
          .from("[data-line] > span", { yPercent: 110, duration: 1.1, stagger: 0.14, ease: "power4.out" }, 0.9)
          .from("[data-latest]", { autoAlpha: 0, y: 24, duration: 0.8 }, 1.3)
          .from("[data-right] > *", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.1 }, 1.4);

        const cta = root.current.querySelector("[data-cta]");
        const fill = root.current.querySelector("[data-cta-fill]");
        const arrow = root.current.querySelector("[data-cta-arrow]");
        const over = () => {
          gsap.to(fill, { yPercent: -100, duration: 0.45, ease: "power3.out" });
          gsap.to(arrow, { x: 3, y: -3, color: "#fff", duration: 0.3 });
        };
        const out = () => {
          gsap.to(fill, { yPercent: 0, duration: 0.45, ease: "power3.out" });
          gsap.to(arrow, { x: 0, y: 0, color: "#111", duration: 0.3 });
        };
        ["mouseenter", "focus"].forEach((e) => cta.addEventListener(e, over));
        ["mouseleave", "blur"].forEach((e) => cta.addEventListener(e, out));
        return () => {
          ["mouseenter", "focus"].forEach((e) => cta.removeEventListener(e, over));
          ["mouseleave", "blur"].forEach((e) => cta.removeEventListener(e, out));
        };
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="home" className="relative h-[calc(100svh-3.5rem)] min-h-[544px] w-full overflow-hidden bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HERO PHOTO */}
      <div
        data-hero-frame
        className="absolute inset-0 overflow-hidden md:ml-3"
        style={{ clipPath: "inset(0 0 0% 0)" }}
      >
        <img
          data-hero-img
          src={HERO_IMG}
          alt="Sculptural white building against a clear blue sky"
          className="h-full w-full object-cover object-[62%_50%] md:object-center"
        />
        {/* stronger scrim on small screens where text sits over more of the photo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent md:from-slate-900/60 lg:from-slate-900/50" />
      </div>

      {/* CONTENT: stacked on mobile, split on lg */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end gap-8 px-5 pb-6 sm:px-8 sm:pb-8 md:ml-3 md:px-10 md:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-12">
        {/* left: card + headline */}
        <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
          <a
            href="#projects"
            data-latest
            className="group flex w-[230px] gap-3 rounded-md border border-white/40 bg-white/15 p-1.5 text-white backdrop-blur-md sm:w-[250px]"
          >
            <img src={THUMB_IMG} alt="" className="h-[60px] w-[76px] rounded-sm object-cover sm:h-[68px] sm:w-[84px]" />
            <div className="flex flex-1 flex-col justify-between py-0.5 pr-1">
              <div className="flex items-start justify-between text-[13px]" style={sans}>
                <span>Latest Project</span>
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight size={13} />
                </span>
              </div>
              <div>
                <p className="text-[11px] text-white" style={mono}>Chowdhury Villa</p>
                <p className="text-[10px] text-white/80" style={sans}>2026</p>
              </div>
            </div>
          </a>

          <h1
            className="max-w-[760px] text-[clamp(2.5rem,10.5vw,4.5rem)] leading-[0.94] tracking-[-0.02em] text-white sm:text-[clamp(3.25rem,9vw,5rem)] lg:text-[clamp(3.5rem,6.4vw,5.5rem)]"
            style={serif}
          >
            <span data-line className="block overflow-hidden pb-1">
              <span className="block">We Take Your Space From</span>
            </span>
            <span data-line className="block overflow-hidden pb-2">
              <span className="block">Vision To Reality.</span>
            </span>
          </h1>
        </div>

        {/* right: rating, copy, CTA */}
        <div data-right className="flex w-full max-w-[420px] flex-col items-start gap-4 text-white lg:w-[300px] lg:gap-5">
          <div className="flex items-center gap-2 rounded-md border border-white/40 bg-white/15 px-2 py-1.5 backdrop-blur-md">
            <GoogleG />
            <span className="h-4 w-px bg-white/40" />
            <Star />
            <span className="text-[13px] font-medium" style={sans}>
              4.6 <span className="font-normal opacity-80">(148 reviews)</span>
            </span>
          </div>

          <p className="text-[16px] leading-snug sm:text-[17px]" style={sans}>
            We bring together design, construction, renovation, and furnishing to deliver your complete space.
          </p>

          <a
            href="#contact"
            data-cta
            className="flex items-stretch bg-white text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800"
          >
            <span className="px-5 py-3.5 text-[12px] uppercase tracking-wide" style={mono}>
              Start a project
            </span>
            <span className="relative flex w-[56px] items-center justify-center overflow-hidden border-l border-neutral-200 sm:w-[62px]">
              <span data-cta-fill className="absolute inset-x-0 top-full h-full bg-neutral-900" aria-hidden />
              <span data-cta-arrow className="relative text-neutral-900">
                <ArrowUpRight size={18} />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}