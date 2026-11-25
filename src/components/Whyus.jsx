import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Why Us: "Why Choose US?" section (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * lg+ : 2x2 grid: blurb + CTA | heading, then accordion | photo
 * <lg : heading, blurb + CTA, photo, accordion (stacked)
 * Hover (desktop) or tap (mobile) a reason to open it; the photo switches with it.
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const GOLD = "#B8913F";

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

// Swap the photos / copy for your own.
const REASONS = [
  { title: "One Team. Every Stage.", text: "Design, construction, and delivery under one roof, so nothing gets lost between stages.", img: u("photo-1497366216548-37526070297c") },
  { title: "Design Without Limits", text: "We push past convention, shaping spaces around your ideas rather than around constraints.", img: u("photo-1618221195710-dd6b41faaea6") },
  { title: "A Clear Path From Vision To Reality", text: "A transparent process with clear milestones keeps every decision simple and every step on track.", img: u("photo-1503387762-592deb58ef4e") },
  { title: "Architectural Thinking At Every Scale", text: "Strong architectural principles guide every decision. From spatial planning and structure to materials, proportions, details, and everyday experience.", img: u("photo-1486718448742-163732cd1544") },
];
const DEFAULT = REASONS.length - 1; // matches the design: last item open

const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

/* faint architectural line drawing (drawn in with GSAP) */
function Blueprint() {
  const L = [];
  const add = (x1, y1, x2, y2, key) => L.push(<line key={key} data-draw x1={x1} y1={y1} x2={x2} y2={y2} pathLength="1" style={{ strokeDasharray: 1 }} />);
  [[4, 0], [34, 40], [66, 80]].forEach(([y, inset], i) => {
    add(350, y, inset, 298, `l${i}`);
    add(350, y, 700 - inset, 298, `r${i}`);
  });
  for (let x = 60; x < 300; x += 11) {
    const y = 4 + (350 - x) * (294 / 350);
    add(x, y + 28, x, y + 70, `fl${x}`);
    add(700 - x, y + 28, 700 - x, y + 70, `fr${x}`);
  }
  [[300, 90], [345, 90], [390, 90]].forEach(([x, y], i) => {
    L.push(<rect key={`w${i}`} data-draw x={x} y={y} width="22" height="42" pathLength="1" style={{ strokeDasharray: 1 }} />);
  });
  return (
    <svg viewBox="0 0 700 300" preserveAspectRatio="xMidYMax slice" aria-hidden
      className="pointer-events-none absolute bottom-0 left-0 h-full w-full text-neutral-300 opacity-60 lg:left-[8%] lg:w-[92%]"
      fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
      {L}
    </svg>
  );
}

export default function WhyUs() {
  const root = useRef(null);
  const imgs = useRef([]);
  const descs = useRef([]);
  const zTop = useRef(1);
  const prev = useRef(DEFAULT);
  const first = useRef(true);
  const [active, setActive] = useState(DEFAULT);

  /* ---------- entrance ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(imgs.current.filter((_, i) => i !== DEFAULT), { autoAlpha: 0 });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-draw]", { strokeDashoffset: 1, duration: 2, stagger: 0.015, ease: "power2.inOut" })
          .from("[data-wy-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" }, 0.1)
          .from("[data-wy-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.1 }, 0.3);

        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-wy-body]", start: "top 80%", once: true } })
          .from("[data-item]", { autoAlpha: 0, y: 28, duration: 0.8, stagger: 0.1 })
          // explicit end value so clip-path actually animates
          .fromTo("[data-wy-photo]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" }, 0)
          .from("[data-wy-photo] img", { scale: 1.2, duration: 1.8 }, 0);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ---------- open a reason: accordion + photo ---------- */
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    descs.current.forEach((el, i) =>
      gsap.to(el, { height: i === active ? "auto" : 0, opacity: i === active ? 1 : 0, duration: reduce ? 0 : 0.5, ease: "power3.inOut" }));

    if (prev.current !== active) {
      const next = imgs.current[active];
      const old = imgs.current[prev.current];
      zTop.current += 1;
      gsap.set(next, { zIndex: zTop.current, autoAlpha: 1 });
      gsap.fromTo(next, { clipPath: "inset(100% 0 0 0)", scale: 1.1 },
        { clipPath: "inset(0% 0 0 0)", scale: 1, duration: reduce ? 0 : 0.9, ease: "power4.inOut",
          onComplete: () => gsap.set(old, { autoAlpha: 0 }) });
    }
    prev.current = active;
  }, [active]);

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-y border-neutral-200 lg:grid-cols-2
        lg:grid-rows-[calc(min(100vw,1440px)*0.302)_calc(min(100vw,1440px)*0.5)]">

        {/* blurb + CTA over the line drawing */}
        <div className="relative order-2 flex min-h-[260px] flex-col justify-center gap-5 overflow-hidden border-b border-neutral-200 px-5 py-10 lg:order-none lg:col-start-1 lg:row-start-1 lg:gap-[calc(min(100vw,1440px)*0.02)] lg:border-r lg:px-[2%] lg:py-0">
          <Blueprint />
          <p data-wy-fade className="relative max-w-[30ch] text-[11px] uppercase leading-[1.3] text-neutral-900 lg:max-w-[58%] lg:text-[clamp(10px,1.2vw,16px)]" style={sans}>
            We combine design, expertise, and execution to create thoughtful spaces.
          </p>
          <a data-wy-fade href="#contact" className="group relative flex w-fit items-stretch text-white" style={{ backgroundColor: GOLD }}>
            <span className="flex items-center px-4 py-3 text-[10px] uppercase tracking-wide lg:px-[calc(min(100vw,1440px)*0.014)] lg:py-[calc(min(100vw,1440px)*0.011)] lg:text-[clamp(9px,1vw,13px)]" style={mono}>
              Start a project
            </span>
            <span className="flex w-11 items-center justify-center border-l border-white/60 lg:w-[calc(min(100vw,1440px)*0.045)]">
              <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight /></span>
            </span>
          </a>
        </div>

        {/* heading */}
        <div className="order-1 flex flex-col justify-center gap-3 border-b border-neutral-200 px-5 py-12 lg:order-none lg:col-start-2 lg:row-start-1 lg:gap-[calc(min(100vw,1440px)*0.012)] lg:px-[8%] lg:py-0">
          <span data-wy-fade className="flex items-center gap-2 text-[12px] text-neutral-600 lg:text-[clamp(11px,1.15vw,16px)]" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-600" /> Why Us
          </span>
          <h2
            data-wy-title
            className="text-[clamp(2.75rem,12vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.07)]"
            style={serif}
          >
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Why&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Choose&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">US?</span></span>
          </h2>
        </div>

        {/* accordion */}
        <div data-wy-body className="order-4 flex flex-col justify-end px-5 pb-6 pt-8 lg:order-none lg:col-start-1 lg:row-start-2 lg:border-r lg:border-neutral-200 lg:px-[4%] lg:pb-[calc(min(100vw,1440px)*0.03)] lg:pt-0">
          <ul>
            {REASONS.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.title} data-item className={`border-t transition-colors duration-500 ${on ? "border-neutral-900" : "border-neutral-200"}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className="flex w-full items-start gap-4 py-4 text-left lg:gap-[calc(min(100vw,1440px)*0.016)] lg:py-[calc(min(100vw,1440px)*0.014)]"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border text-[11px] transition-colors duration-500 lg:h-[calc(min(100vw,1440px)*0.028)] lg:w-[calc(min(100vw,1440px)*0.028)] lg:text-[clamp(9px,0.95vw,13px)] ${
                        on ? "border-neutral-300 bg-white text-neutral-950" : "border-neutral-200 bg-neutral-100 text-neutral-500"
                      }`}
                      style={mono}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[20px] leading-tight transition-colors duration-500 lg:text-[clamp(18px,2.35vw,34px)] ${on ? "text-neutral-950" : "text-neutral-500"}`}
                        style={serif}
                      >
                        {r.title}
                      </span>
                      <span
                        ref={(el) => (descs.current[i] = el)}
                        className="block overflow-hidden"
                        style={{ height: i === DEFAULT ? "auto" : 0, opacity: i === DEFAULT ? 1 : 0 }}
                      >
                        <span className="block max-w-[52ch] pt-2 text-[12px] leading-snug text-neutral-600 lg:text-[clamp(11px,1.05vw,15px)]" style={sans}>
                          {r.text}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* photo (stacked, cross-wiped) */}
        <div data-wy-photo className="relative order-3 aspect-[4/3] overflow-hidden bg-neutral-300 lg:order-none lg:col-start-2 lg:row-start-2 lg:aspect-auto">
          {REASONS.map((r, i) => (
            <img
              key={r.title}
              ref={(el) => (imgs.current[i] = el)}
              src={r.img}
              alt={r.title}
              loading={i === DEFAULT ? "eager" : "lazy"}
              onError={(e) => (e.currentTarget.style.visibility = "hidden")}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ zIndex: i === DEFAULT ? 1 : 0 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}