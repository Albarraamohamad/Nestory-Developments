import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * OurTeam page: "Our Team" carousel + "Client Stories" testimonials (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * Edit the TEAM and STORIES arrays below. Set `img` on an entry to use a real photo
 * (a cut-out portrait on a transparent/gray background works best); otherwise a
 * neutral silhouette is shown.
 *
 * Team carousel: 4 cards on lg, 2 on sm, 1.5 on mobile (arrows or swipe).
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

/* ============================== DATA ============================== */

// Swap names / roles / photos for your own team.
const TEAM = [
  { 
    name: "Antony Clinton", 
    role: "Founder & CEO", 
    img: "https://solarisstudios.com/wp-content/uploads/2026/04/Solaris_2999_Dvornak_0030-copy-732x1024.jpg", 
    tone: "#BDBDBD" 
  },
  { 
    name: "Leo Perira", 
    role: "Lead Architectural Designer", 
    img: "https://media.istockphoto.com/id/1298074229/photo/confident-female-architect-standing-in-office.jpg?s=612x612&w=0&k=20&c=eWDeJIOzN0fqVZPD7v7ESGWZwlmtTKrsCrHoMzbEm2w=", 
    tone: "#A9A9A9" 
  },
  { 
    name: "Mitchel Parker", 
    role: "Planning & Design Strategist", 
    img: "https://capturely.com/wp-content/uploads/2026/03/p2-03-male-business-casual.webp", 
    tone: "#B5B9C2" 
  },
  { 
    name: "Sofia Turner", 
    role: "Sr. Interior Designer", 
    img: "https://capturely.com/wp-content/uploads/2026/03/04-female-headshot-blue-1.webp", 
    tone: "#C4C0BA" 
  },
  { 
    name: "Daniel Okoye", 
    role: "Construction Manager", 
    img: "https://media.istockphoto.com/id/513680902/photo/attractive-businessman-portrait-looking-happy-at-camera.jpg?s=612x612&w=0&k=20&c=HmzPNVuTVOFo8e7W_x4BmKeG_VjXC2_SKXOvYuISNPc=", 
    tone: "#B0B0B0" 
  },
  { 
    name: "Marta Silva", 
    role: "Project Coordinator", 
    img: "https://jcpportraits.com/wp-content/uploads/2026/02/Business-Headshots-Hero-Banner.png", 
    tone: "#BCB6B0" 
  },
];

const STORIES = [
  {
    quote: "We came in with an idea, but Nestory helped us turn it into something much more considered. The design, technical work, and execution all felt connected throughout the project.",
    name: "Michel Arther", 
    role: "Homeowner", 
    img: "https://images.squarespace-cdn.com/content/v1/5ec689480cc22c2d441e152f/4abb45fb-e456-4079-8076-b40ac0a89dfc/nlalor-photography-2021-06-17-Jason-Cholewa-Headshot-Web-Sized-1.jpg", 
    tone: "#A7A7A7",
  },
  {
    quote: "From the first sketch to the final handover, one team carried everything. No lost details, no finger-pointing, just a space we're proud to open every morning.",
    name: "Priya Raman", 
    role: "Restaurant Owner", 
    img: "https://michaelcarr.photography/wp-content/uploads/2025/10/Professional-headshots-for-women.webp", 
    tone: "#BDB6AE",
  },
  {
    quote: "Their architectural thinking showed in every decision. The building feels calm, clear and built to last, and it arrived on schedule.",
    name: "Tom Becker", 
    role: "Property Developer", 
    img: "https://capturely.com/wp-content/uploads/2026/03/28-diverse-team-collage-1.webp", 
    tone: "#B3B8C0",
  },
];
/* ============================ SHARED UI =========================== */

const Arrow = ({ dir = "right", size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
    <path d={dir === "right" ? "M2 8h12M9.5 3.500 14 8l-4.500 4.500" : "M14 8H2M6.500 3.500 2 8l4.500 4.500"} />
  </svg>
);

function Silhouette({ tone }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <path d="M8 100c2-24 18-32 42-32s40 8 42 32Z" fill={tone} />
      <circle cx="50" cy="38" r="17" fill={tone} />
      <rect x="44" y="50" width="12" height="18" fill={tone} />
    </svg>
  );
}

const CornerArrow = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 3v6.500h7.500M8.500 6.500 12 9.500 8.500 12.500" />
  </svg>
);

/* =========================== OUR TEAM ============================ */

function Halftone({ className = "" }) {
  const mask = "radial-gradient(ellipse 70% 150% at var(--mx, 50%) var(--my, 40%), #000 0%, rgba(0,0,0,.45) 75%, rgba(0,0,0,.8) 100%)";
  const dots = { backgroundImage: "radial-gradient(circle, #151515 32%, transparent 37%)", backgroundSize: "6px 6px", WebkitMaskImage: mask, maskImage: mask };
  const hatch = {
    backgroundImage: "repeating-linear-gradient(45deg, #222 0 1px, transparent 1px 6px), repeating-linear-gradient(-45deg, #222 0 1px, transparent 1px 6px)",
    WebkitMaskImage: mask, maskImage: mask,
  };
  return (
    <div data-tm-halftone className={`relative overflow-hidden bg-white ${className}`} aria-hidden>
      <div className="absolute inset-0" style={dots} />
      <div className="absolute inset-0 opacity-60" style={hatch} />
    </div>
  );
}

function TeamSection() {
  const root = useRef(null);
  const track = useRef(null);
  const [idx, setIdx] = useState(0);
  const [max, setMax] = useState(TEAM.length - 4);
  const touchX = useRef(null);

  // how far the track can travel (depends on how many cards fit)
  const measure = useCallback(() => {
    const t = track.current;
    const cardW = t.children[0].offsetWidth;
    const viewW = t.parentElement.offsetWidth;
    const maxX = Math.max(0, cardW * TEAM.length - viewW);
    return { cardW, maxX, steps: Math.max(0, Math.ceil(maxX / cardW - 0.01)) };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-tm-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from("[data-tm-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.3)
          .from("[data-tm-halftone]", { autoAlpha: 0, duration: 1.2 }, 0.1);

        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-tm-cards]", start: "top 85%", once: true } })
          // explicit end value so clip-path actually animates
          .fromTo("[data-tm-card]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, stagger: 0.12, ease: "power4.inOut", clearProps: "clipPath" })
          .from("[data-tm-photo]", { scale: 1.15, duration: 1.4, stagger: 0.12 }, 0);

        gsap.fromTo("[data-tm-halftone]", { "--mx": "20%", "--my": "30%" },
          { "--mx": "80%", "--my": "70%", duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true });
      });

      const onResize = () => {
        const { maxX, steps } = measure();
        setMax(steps);
        setIdx((i) => Math.min(i, steps));
        gsap.set(track.current, { x: -Math.min(idxRef.current * measure().cardW, maxX) });
      };
      window.addEventListener("resize", onResize);
      onResize();
      return () => window.removeEventListener("resize", onResize);
    }, root);
    return () => ctx.revert();
  }, [measure]);

  // keep latest idx for the resize handler
  const idxRef = useRef(0);
  idxRef.current = idx;

  // slide the track
  useLayoutEffect(() => {
    const { cardW, maxX } = measure();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track.current, { x: -Math.min(idx * cardW, maxX), duration: reduce ? 0 : 0.8, ease: "power3.inOut" });
  }, [idx, measure]);

  const go = (d) => setIdx((i) => Math.max(0, Math.min(max, i + d)));

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HEADER */}
      <div className="relative mx-auto max-w-[1440px] border-t border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[calc(min(100vw,1440px)*0.273)_calc(min(100vw,1440px)*0.197)]">
          <div className="flex items-center px-5 py-14 sm:px-8 lg:border-b lg:border-neutral-200 lg:px-[1.7%] lg:py-0">
            <h2 data-tm-title className="text-[clamp(3rem,14vw,5rem)] leading-none tracking-[-0.02em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.058)]" style={serif}>
              <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Our&nbsp;</span></span>
              <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Team</span></span>
            </h2>
          </div>

          <Halftone className="h-24 border-y border-neutral-200 lg:h-auto lg:border-y-0 lg:border-b lg:border-l" />

          <div className="flex items-center px-5 py-8 sm:px-8 lg:px-[1.7%] lg:py-0">
            <span data-tm-fade className="flex items-center gap-2 whitespace-pre text-[12px] uppercase text-neutral-700 lg:text-[clamp(10px,1.15vw,16px)]" style={mono}>
              <span className="h-[6px] w-[6px] shrink-0 bg-neutral-700" /> Who  you’ll actually work with
            </span>
          </div>

          <div className="flex items-start border-neutral-200 px-5 pb-8 sm:px-8 lg:border-l lg:px-[1.8%] lg:pb-0 lg:pt-[calc(min(100vw,1440px)*0.011)]">
            <p data-tm-fade className="max-w-[38ch] text-[11px] uppercase leading-[1.3] text-neutral-900 lg:max-w-[48%] lg:text-[clamp(9px,1.05vw,15px)]" style={sans}>
              From architectural thinking to on-site execution, every project is shaped by one connected team.
            </p>
          </div>
        </div>

        {/* carousel arrows: centered on the split line on desktop */}
        <div className="flex justify-end border-t border-neutral-200 px-5 py-3 sm:px-8 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:justify-center lg:border-t-0 lg:p-0">
          <div data-tm-fade className="flex border border-b-0 border-neutral-200 bg-[#F7F7F7] lg:border-b-0">
            {["left", "right"].map((d, i) => {
              const off = d === "left" ? idx === 0 : idx >= max;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(d === "left" ? -1 : 1)}
                  disabled={off}
                  aria-label={d === "left" ? "Previous team members" : "Next team members"}
                  className={`group flex h-11 w-16 items-center justify-center text-neutral-900 transition-colors hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-35 lg:h-[calc(min(100vw,1440px)*0.05)] lg:w-[calc(min(100vw,1440px)*0.097)] ${i ? "border-l border-neutral-200" : ""}`}
                >
                  <span className={`transition-transform duration-300 ${d === "left" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                    <Arrow dir={d} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div
        data-tm-cards
        className="mx-auto max-w-[1440px] overflow-hidden border-y border-neutral-200"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <ul ref={track} className="flex will-change-transform">
          {TEAM.map((m) => (
            <li key={m.name} data-tm-card className="group w-[66.666%] shrink-0 border-r border-neutral-200 sm:w-1/2 lg:w-1/4">
              <div className="relative aspect-[149/144] overflow-hidden bg-[#F3F3F3]">
                <div data-tm-photo className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  {m.img ? (
                    <img src={m.img} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top" />
                  ) : (
                    <Silhouette tone={m.tone} />
                  )}
                </div>
              </div>
              <div className="bg-[#F8F5F0] px-4 py-3 transition-colors duration-300 group-hover:bg-[#EFE8DC] lg:px-[calc(min(100vw,1440px)*0.011)] lg:py-[calc(min(100vw,1440px)*0.0085)]">
                <p className="text-[14px] font-medium leading-tight text-neutral-950 lg:text-[clamp(13px,1.6vw,21px)]" style={sans}>{m.name}</p>
                <p className="mt-0.5 text-[11px] text-neutral-500 lg:text-[clamp(10px,1.1vw,15px)]" style={sans}>{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ========================= CLIENT STORIES ======================== */

function TestimonialsSection() {
  const root = useRef(null);
  const busy = useRef(false);
  const first = useRef(true);
  const [i, setI] = useState(0);
  const s = STORIES[i];

  /* entrance */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-ts-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from("[data-ts-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.3);

        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-ts-body]", start: "top 80%", once: true } })
          .from("[data-ts-slide]", { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.1 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* animate the new story in after the index changed */
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.fromTo(root.current.querySelectorAll("[data-ts-slide]"),
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: reduce ? 0 : 0.7, stagger: reduce ? 0 : 0.08, ease: "power3.out", onComplete: () => (busy.current = false) });
  }, [i]);

  const go = (d) => {
    if (busy.current) return;
    busy.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(root.current.querySelectorAll("[data-ts-slide]"), {
      autoAlpha: 0, y: -18, duration: reduce ? 0 : 0.3, ease: "power2.in",
      onComplete: () => setI((n) => (n + d + STORIES.length) % STORIES.length),
    });
  };

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HEADER */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-t border-neutral-200 lg:h-[calc(min(100vw,1440px)*0.268)] lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 px-5 py-10 sm:flex-row sm:items-center sm:gap-[7%] sm:px-8 lg:px-[3%] lg:py-0">
          <span data-ts-fade className="flex shrink-0 items-center gap-2 text-[12px] text-neutral-700 lg:text-[clamp(10px,1.2vw,16px)]" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-700" /> Testimonial
          </span>
          <p data-ts-fade className="max-w-[28ch] text-[11px] uppercase leading-[1.3] text-neutral-900 lg:text-[clamp(9px,1.05vw,15px)]" style={sans}>
            Hear from the people who trusted Nestory to bring their vision to life.
          </p>
        </div>
        <div className="flex items-center border-t border-neutral-200 px-5 py-12 sm:px-8 lg:border-l lg:border-t-0 lg:px-[3.6%] lg:py-0">
          <h2 data-ts-title className="text-[clamp(2.75rem,12vw,4.5rem)] leading-none tracking-[-0.02em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.06)]" style={serif}>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Client&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Stories</span></span>
          </h2>
        </div>
      </div>

      {/* BODY */}
      <div data-ts-body className="mx-auto grid max-w-[1440px] grid-cols-1 border-y border-neutral-200 lg:h-[calc(min(100vw,1440px)*0.296)] lg:grid-cols-[24.4%_56.2%_19.4%]">
        {/* client */}
        <div className="flex flex-col border-b border-neutral-200 lg:border-b-0 lg:border-r">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F3F3] lg:aspect-auto lg:flex-1">
            <div data-ts-slide className="absolute inset-0">
              {s.img ? <img src={s.img} alt={s.name} className="h-full w-full object-cover object-top" /> : <Silhouette tone={s.tone} />}
            </div>
          </div>
          <div data-ts-slide className="flex items-end justify-between bg-[#F8F5F0] px-4 py-3 lg:px-[calc(min(100vw,1440px)*0.011)] lg:py-[calc(min(100vw,1440px)*0.007)]">
            <div style={sans}>
              <p className="text-[14px] font-medium leading-tight text-neutral-950 lg:text-[clamp(12px,1.4vw,19px)]">{s.name}</p>
              <p className="mt-0.5 text-[11px] text-neutral-500 lg:text-[clamp(10px,1.05vw,14px)]">{s.role}</p>
            </div>
            <span className="text-neutral-900"><CornerArrow /></span>
          </div>
        </div>

        {/* quote */}
        <figure className="flex flex-col justify-between gap-10 border-b border-neutral-200 px-5 py-8 sm:px-8 lg:border-b-0 lg:border-r lg:p-[calc(min(100vw,1440px)*0.02)]">
          <span data-ts-slide className="block text-[48px] leading-none text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.045)]" style={serif} aria-hidden>“</span>
          <blockquote data-ts-slide className="max-w-[34ch] text-[20px] leading-[1.3] text-neutral-900 lg:max-w-[30em] lg:text-[clamp(1.1rem,2.1vw,2.6rem)]" style={sans}>
            {s.quote}
          </blockquote>
        </figure>

        {/* hatch + controls */}
        <div
          className="relative flex min-h-[88px] items-end justify-end bg-[#FBF9F4] lg:min-h-0"
          style={{ backgroundImage: "repeating-linear-gradient(135deg, #E8E1D2 0 1px, transparent 1px 7px)" }}
        >
          <div className="flex w-full border-t border-neutral-200 bg-[#F7F7F7] lg:w-full">
            {["left", "right"].map((d, n) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d === "left" ? -1 : 1)}
                aria-label={d === "left" ? "Previous story" : "Next story"}
                className={`group flex h-11 flex-1 items-center justify-center text-neutral-900 transition-colors hover:bg-black hover:text-white lg:h-[calc(min(100vw,1440px)*0.047)] ${n ? "border-l border-neutral-200" : ""}`}
              >
                <span className={`transition-transform duration-300 ${d === "left" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                  <Arrow dir={d} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================== PAGE ============================== */

export default function OurTeam() {
  return (
    <>
      <TeamSection />
      <TestimonialsSection />
    </>
  );
}