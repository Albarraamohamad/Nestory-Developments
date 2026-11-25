import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Process: "How We Work" header + 4-step timeline (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * lg+ : 3 columns per step: timeline marker | title + text | photo
 * <lg : marker column + content, photo under the text
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

// Swap the photos / copy for your own.
const STEPS = [
  {
    title: "Discover",
    text: "We begin by understanding your goals, site conditions, and vision. This sets a clear foundation and direction for the entire project.",
    img: u("photo-1581094794329-c8112a89af12"),
  },
  {
    title: "Concept Development",
    text: "We explore design ideas, refine concepts, and create early layouts. Each direction is shaped with clarity, intention, and precision.",
    img: u("photo-1503387762-592deb58ef4e"),
  },
  {
    title: "Detailed Technical Design",
    text: "We transform concepts into detailed architectural plans, ensuring accuracy across structure, materials, and coordination.",
    img: u("photo-1531834685032-c34bf0d84c77"),
  },
  {
    title: "Execution And Delivery",
    text: "We bring approved designs to life on site, managing quality, timelines, and detail through to final handover.",
    img: u("photo-1600585154340-be6161a56a0c"),
  },
];

export default function Process() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // header
        gsap
          .timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-pr-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
          .from("[data-pr-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.12, ease: "power3.out" }, 0.3);

        // each step reveals on its own
        gsap.utils.toArray("[data-prow]").forEach((row) => {
          const q = gsap.utils.selector(row);

          gsap
            .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: row, start: "top 78%", once: true } })
            .fromTo(q("[data-seg]"), { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", duration: 0.9, stagger: 0.15, ease: "power2.inOut" })
            .fromTo(q("[data-step]"), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.1)
            .fromTo(q("[data-ptext] > *"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.2)
            // explicit end value so clip-path actually animates
            .fromTo(q("[data-pimg-wrap]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" }, 0.15);

          // marker turns solid while its step is in the middle of the screen
          const dot = q("[data-dot]");
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) =>
              gsap.to(dot, { backgroundColor: self.isActive ? "#000" : "#6b6b6b", scale: self.isActive ? 1.5 : 1, duration: 0.35 }),
          });

          // gentle parallax on the photo
          gsap.fromTo(q("[data-pimg]"), { yPercent: -7 }, {
            yPercent: 7, ease: "none",
            scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HEADER */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-t border-dotted border-neutral-300 lg:h-[calc(min(100vw,1440px)*0.272)] lg:grid-cols-2">
        <div className="flex items-center justify-center bg-[#FAFAFA] px-5 py-16 lg:py-0">
          <h2
            data-pr-title
            className="whitespace-nowrap text-[clamp(2.75rem,12vw,4.75rem)] leading-none tracking-[-0.02em] text-neutral-950 lg:text-[clamp(3rem,6.7vw,7rem)]"
            style={serif}
          >
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">How&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">We&nbsp;</span></span>
            <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Work</span></span>
          </h2>
        </div>

        <div className="flex flex-col justify-center gap-5 border-t border-neutral-200 px-5 py-10 sm:flex-row sm:items-center sm:gap-[8%] lg:border-l lg:border-t-0 lg:px-[15%] lg:py-0">
          <span data-pr-fade className="flex shrink-0 items-center gap-2 text-[13px] text-neutral-600 lg:text-[clamp(12px,1.25vw,17px)]" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-600" /> Our Process
          </span>
          <p data-pr-fade className="max-w-[28ch] text-[11px] uppercase leading-[1.3] text-neutral-900 lg:text-[clamp(10px,1.1vw,15px)]" style={sans}>
            We follow a clear process to keep every step simple, structured, and easy to manage.
          </p>
        </div>
      </div>

      {/* STEPS */}
      <div className="mx-auto max-w-[1440px] border-x border-neutral-200">
        {STEPS.map((s, i) => (
          <article
            key={s.title}
            data-prow
            className="grid grid-cols-[88px_1fr] border-t border-neutral-200 last:border-b lg:grid-cols-[29.6%_34.9%_35.5%]"
          >
            {/* timeline column */}
            <div className="relative row-span-2 lg:row-span-1">
              {i > 0 && (
                <span data-seg className="absolute bottom-1/2 left-[70%] top-0 w-px bg-neutral-500" style={{ opacity: Math.max(0.25, 1 - i * 0.22) }} />
              )}
              {i < STEPS.length - 1 && (
                <span data-seg className="absolute bottom-0 left-[70%] top-1/2 w-px bg-neutral-500" style={{ opacity: Math.max(0.25, 1 - (i + 0.5) * 0.22) }} />
              )}
              <span
                data-step
                className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-black px-2 py-1 text-[11px] text-white lg:px-[0.9vw] lg:py-[0.35vw] lg:text-[clamp(10px,1.05vw,14px)]"
                style={{ ...sans, right: "calc(30% + 18px)" }}
              >
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <span
                data-dot
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-[#6b6b6b] lg:h-[0.7vw] lg:min-h-2 lg:w-[0.7vw] lg:min-w-2"
                style={{ left: "70%" }}
              />
            </div>

            {/* text */}
            <div data-ptext className="flex min-h-[200px] flex-col justify-between border-neutral-200 p-5 lg:min-h-0 lg:border-r lg:p-[clamp(16px,2.6vw,40px)]">
              <h3 className="max-w-[12ch] text-[24px] leading-[1.1] text-neutral-950 lg:text-[clamp(20px,2.5vw,36px)]" style={serif}>
                {s.title}
              </h3>
              <p className="mt-8 max-w-[34ch] text-[12px] leading-snug text-neutral-600 lg:text-[clamp(11px,1.2vw,17px)]" style={sans}>
                {s.text}
              </p>
            </div>

            {/* photo */}
            <div className="col-start-2 lg:col-start-3">
              <div data-pimg-wrap className="relative aspect-[183/163] w-full overflow-hidden bg-neutral-200">
                <img
                  data-pimg
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                  className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}