import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(ScrollTrigger, Flip);

/**
 * Nestory "Selected Works" projects section (responsive)
 * npm i gsap   (ScrollTrigger + Flip ship with it)
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * lg+ : 12-col gallery, rows alternate 2 wide cards / 3 narrower cards (also when filtered)
 * sm  : 2 columns      base : 1 column
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const CATEGORIES = ["All Works", "Residential", "Workplace & HQ", "Education", "Housing", "Cultural & Institutional"];

// Project data lives right here: edit, add or remove entries and the gallery maps over them.
// Swap the images / copy for your real projects.
const PROJECTS = [
  { title: "The Meridian Tower", place: "Vancouver, Canada", year: 2026, cat: "Workplace & HQ", img: u("photo-1486718448742-163732cd1544") },
  { title: "The Heritage Court", place: "Edinburgh, Scotland", year: 2025, cat: "Cultural & Institutional", img: u("photo-1431576901776-e539bd916ba2") },
  { title: "The Arched Residence", place: "Munich, Germany", year: 2025, cat: "Residential", img: u("photo-1600585154340-be6161a56a0c") },
  { title: "The Linden Apartment", place: "Toronto, Canada", year: 2025, cat: "Housing", img: u("photo-1618221195710-dd6b41faaea6") },
  { title: "The Terra House", place: "Lisbon, Portugal", year: 2026, cat: "Residential", img: u("photo-1600607687939-ce8a6c25118c") },
  { title: "The Hollis Library", place: "Oslo, Norway", year: 2024, cat: "Education", img: u("photo-1503387762-592deb58ef4e") },
  { title: "Alder Row Housing", place: "Porto, Portugal", year: 2024, cat: "Housing", img: u("photo-1545324418-cc1a3fa10c00") },
  { title: "The Field Offices", place: "Berlin, Germany", year: 2023, cat: "Workplace & HQ", img: u("photo-1497366216548-37526070297c") },
];

// rows alternate: 2 wide cards, then 3 narrower ones
const SPANS = [
  "lg:col-span-6 lg:aspect-[1/1]",
  "lg:col-span-6 lg:aspect-[1/1]",
  "lg:col-span-4 lg:aspect-[3/4]",
  "lg:col-span-4 lg:aspect-[3/4]",
  "lg:col-span-4 lg:aspect-[3/4]",
];

const ArrowUpRight = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export default function NestoryProjects({ limit }) {
  const root = useRef(null);
  const cursor = useRef(null);
  const indicator = useRef(null);
  const tabRefs = useRef({});
  const flipState = useRef(null);
  const [active, setActive] = useState("All Works");

  const visible = PROJECTS.filter((p) => active === "All Works" || p.cat === active).slice(0, limit);
  const order = new Map(visible.map((p, i) => [p.title, i]));

  const onFilter = (cat) => {
    if (cat === active) return;
    flipState.current = Flip.getState(root.current.querySelectorAll("[data-card]"));
    setActive(cat);
  };

  /* ---------- entrance, cursor ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from("[data-head-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.1 }, 0.2)
          .from("[data-tabs]", { autoAlpha: 0, y: 14, duration: 0.8 }, 0.5);

        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-gallery]", start: "top 80%", once: true } })
          .from("[data-card]", { autoAlpha: 0, y: 48, duration: 1, stagger: 0.12 });
      });

      // follow-cursor bubble on hover-capable devices
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const c = cursor.current;
        gsap.set(c, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
        const xTo = gsap.quickTo(c, "x", { duration: 0.45, ease: "power3" });
        const yTo = gsap.quickTo(c, "y", { duration: 0.45, ease: "power3" });
        const cards = [...root.current.querySelectorAll("[data-card]")];
        const move = (e) => { xTo(e.clientX); yTo(e.clientY); };
        const enter = (e) => { xTo(e.clientX); yTo(e.clientY); gsap.to(c, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(2)" }); };
        const leave = () => gsap.to(c, { scale: 0, autoAlpha: 0, duration: 0.25 });
        cards.forEach((el) => { el.addEventListener("mousemove", move); el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); });
        return () => cards.forEach((el) => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave); });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ---------- sliding tab indicator ---------- */
  useLayoutEffect(() => {
    const el = tabRefs.current[active];
    if (!el) return;
    gsap.to(indicator.current, { x: el.offsetLeft, width: el.offsetWidth, duration: 0.55, ease: "power3.inOut" });
    // keep the indicator aligned if the layout changes size
    const sync = () => gsap.set(indicator.current, { x: el.offsetLeft, width: el.offsetWidth });
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [active]);

  /* ---------- animate the grid reflow when filtering ---------- */
  useLayoutEffect(() => {
    if (!flipState.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Flip.from(flipState.current, {
      duration: reduce ? 0 : 0.8,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
      stagger: 0.04,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.25 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: reduce ? 0 : 0.35 }),
    });
    flipState.current = null;
  }, [active]);

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HEADER */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:h-[calc(min(100vw,1440px)*0.267)] lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 border-b border-neutral-200 px-5 py-8 sm:flex-row sm:items-center sm:gap-8 lg:border-b-0 lg:px-[3.2%] lg:py-0">
          <span data-head-fade className="flex shrink-0 items-center gap-2 text-[12px] text-neutral-700" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-700" /> Our Projects (2016–260)
          </span>
          <p data-head-fade className="max-w-[26ch] text-[10px] uppercase leading-[1.35] text-neutral-700" style={sans}>
            From concept to completion, every project tells a different architectural story.
          </p>
        </div>
        <div className="flex items-center bg-[#F7F4EE] px-5 py-12 lg:px-[10%] lg:py-0">
          <h2 data-title className="text-[clamp(2.75rem,12vw,4.5rem)] leading-none tracking-[-0.02em] text-neutral-950 lg:text-[clamp(3rem,5.9vw,5.5rem)]" style={serif}>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Selected&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Works</span></span>
          </h2>
        </div>
      </div>

      {/* FILTER TABS */}
      <div data-tabs className="mx-auto max-w-[1440px] overflow-x-auto border-y border-neutral-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Project categories" className="relative flex min-w-max lg:min-w-0">
          <span ref={indicator} className="absolute left-0 top-0 h-full w-0 bg-black" aria-hidden />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              ref={(el) => (tabRefs.current[cat] = el)}
              role="tab"
              aria-selected={active === cat}
              onClick={() => onFilter(cat)}
              style={serif}
              className={`relative z-10 flex h-12 flex-1 items-center justify-center border-r border-neutral-200 px-5 text-[15px] transition-colors duration-300 last:border-r-0 lg:h-[calc(min(100vw,1440px)*0.062)] lg:px-3 lg:text-[clamp(14px,1.9vw,22px)] ${
                active === cat ? "text-white" : "text-neutral-600 hover:text-neutral-950"
              } ${cat === "Cultural & Institutional" ? "lg:flex-[1.2]" : ""}`}
            >
              <span className="whitespace-nowrap lg:whitespace-normal lg:text-center lg:leading-tight">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* GALLERY */}
      <div data-gallery className="mx-auto grid max-w-[1440px] grid-cols-1 gap-[6px] pt-3.5 sm:grid-cols-2 lg:grid-cols-12">
        {PROJECTS.map((p) => {
          const idx = order.get(p.title);
          const shown = idx !== undefined;
          return (
            <a
              key={p.title}
              href="#"
              data-card
              aria-label={`${p.title}, ${p.place}`}
              className={`group relative block aspect-[4/5] overflow-hidden bg-neutral-300 sm:aspect-[1/1] ${shown ? SPANS[idx % SPANS.length] : "hidden"}`}
            >
              <img
                src={p.img}
                alt={`${p.title} in ${p.place}`}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white sm:bottom-5 sm:left-5" style={sans}>
                <p className="text-[16px] font-bold leading-tight lg:text-[clamp(14px,1.7vw,20px)]">{p.title}</p>
                <p className="mt-0.5 text-[12px] text-white/85 lg:text-[clamp(11px,1.25vw,15px)]">
                  {p.place} / {p.year}
                </p>
              </div>
              {/* touch devices: static arrow badge instead of the cursor bubble */}
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md [@media(hover:hover)]:hidden">
                <ArrowUpRight size={16} />
              </span>
            </a>
          );
        })}
      </div>

      {/* follow-cursor bubble */}
      <div
        ref={cursor}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[64px] w-[64px] items-center justify-center rounded-full bg-white/35 text-white backdrop-blur-md [@media(hover:hover)]:flex"
        style={{ visibility: "hidden" }}
      >
        <ArrowUpRight />
      </div>

      <div className="h-10" />
    </section>
  );
}