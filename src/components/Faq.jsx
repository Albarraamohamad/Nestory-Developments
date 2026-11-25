import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * FAQ section (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * lg+ : title + intro on top, then CTA / hatch on the left and the accordion on the right
 * <lg : title, intro, accordion, CTA, hatch (stacked)
 * One answer open at a time; click the open one again to close it.
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const GOLD = "#B8913F";

// Edit the questions / answers.
const FAQS = [
  {
    q: "What services does Nestory provide?",
    a: "We cover architecture and planning, interior design, construction and execution, project management, and renovation, all handled by one connected team.",
  },
  {
    q: "Do you provide civil engineers and workers?",
    a: "Nestory can provide the technical professionals and skilled workers required to execute the approved design.",
  },
  {
    q: "How does the project process work?",
    a: "We move through four steps: discover, concept development, detailed technical design, and execution and delivery, with clear milestones along the way.",
  },
  {
    q: "Can I work with Nestory if I already have a design?",
    a: "Yes. We can review your existing drawings, refine them where needed, and take them through technical design and execution.",
  },
  {
    q: "Does Nestory handle the execution as well as the design?",
    a: "Yes. The same team that designs your space builds it, so nothing gets lost in the handoff between design and construction.",
  },
];
const DEFAULT_OPEN = 1; // matches the design: second question open

const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export default function FAQ() {
  const root = useRef(null);
  const panels = useRef([]);
  const first = useRef(true);
  const [open, setOpen] = useState(DEFAULT_OPEN);

  /* entrance + hatch drift */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-fq-char]", { yPercent: 110, duration: 1.1, stagger: 0.1 })
          .from("[data-fq-fade]", { autoAlpha: 0, y: 14, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.3);

        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-fq-list]", start: "top 85%", once: true } })
          .from("[data-fq-item]", { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.09 })
          .from("[data-fq-cta]", { autoAlpha: 0, y: 24, duration: 0.8 }, 0.1);

        // 10 stripe periods per loop so the drift is seamless
        gsap.fromTo("[data-fq-hatch]", { backgroundPosition: "0px 0px" },
          { backgroundPosition: "99px 0px", duration: 24, ease: "none", repeat: -1 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* open / close answers */
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panels.current.forEach((el, i) => {
      const on = i === open;
      gsap.to(el, { height: on ? "auto" : 0, duration: reduce ? 0 : 0.55, ease: "power3.inOut" });
      gsap.to(el.firstElementChild, { autoAlpha: on ? 1 : 0, y: on ? 0 : 8, duration: reduce ? 0 : on ? 0.5 : 0.2, delay: on && !reduce ? 0.12 : 0, ease: "power2.out" });
    });
  }, [open]);

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-y border-neutral-200 lg:grid-cols-2 lg:grid-rows-[calc(min(100vw,1440px)*0.299)_auto]">
        {/* title */}
        <div className="flex items-center border-b border-neutral-200 px-5 py-14 sm:px-8 lg:border-r lg:px-[2.4%] lg:py-0">
          <h2 className="flex overflow-hidden pb-2 text-[clamp(3.5rem,16vw,6rem)] leading-none tracking-[-0.01em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.07)]" style={serif} aria-label="FAQ">
            {"FAQ".split("").map((c, i) => (
              <span key={i} data-fq-char className="inline-block" aria-hidden>{c}</span>
            ))}
          </h2>
        </div>

        {/* label + blurb */}
        <div className="flex flex-col justify-center gap-4 border-b border-neutral-200 px-5 py-10 sm:px-8 lg:px-[2.2%] lg:py-0">
          <span data-fq-fade className="flex items-center gap-2 text-[12px] uppercase text-neutral-600 lg:text-[clamp(11px,1.45vw,21px)]" style={mono}>
            <span className="h-[6px] w-[6px] shrink-0 bg-neutral-600" /> Frequently Asked Questions
          </span>
          <p data-fq-fade className="max-w-[16ch] text-[12px] uppercase leading-[1.1] text-neutral-900 lg:text-[clamp(10px,1.15vw,16px)]" style={sans}>
            Got questions? We’ve got answers.
          </p>
        </div>

        {/* accordion */}
        <ul data-fq-list className="order-3 lg:order-none lg:col-start-2 lg:row-start-2">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <li
                key={f.q}
                data-fq-item
                className={`border-b border-neutral-200 transition-colors duration-500 last:border-b-0 ${on ? "bg-[#F7F7F7]" : "bg-white hover:bg-[#FBFBFB]"}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-5 py-6 text-left sm:px-8 lg:px-[2.2%] lg:py-[calc(min(100vw,1440px)*0.0235)]"
                  >
                    <span className="text-[16px] font-medium leading-snug text-neutral-950 lg:text-[clamp(15px,1.3vw,21px)]" style={sans}>{f.q}</span>
                    {/* plus turns into minus: the vertical bar collapses */}
                    <span className="relative h-3 w-3 shrink-0 text-neutral-900" aria-hidden>
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                      <span className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-500 ${on ? "scale-y-0 rotate-90" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  ref={(el) => (panels.current[i] = el)}
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="overflow-hidden"
                  style={{ height: i === DEFAULT_OPEN ? "auto" : 0 }}
                >
                  <p
                    className="max-w-[60ch] px-5 pb-6 text-[13px] leading-relaxed text-neutral-600 sm:px-8 lg:px-[2.2%] lg:pb-[calc(min(100vw,1440px)*0.0235)] lg:text-[clamp(12px,1.05vw,16px)]"
                    style={{ ...sans, opacity: i === DEFAULT_OPEN ? 1 : 0 }}
                  >
                    {f.a}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* CTA + hatch */}
        <div className="order-4 flex flex-col border-t border-neutral-200 lg:order-none lg:col-start-1 lg:row-start-2 lg:border-r lg:border-t-0">
          <div data-fq-cta className="flex flex-col justify-center gap-6 px-5 py-12 sm:px-8 lg:min-h-[calc(min(100vw,1440px)*0.228)] lg:gap-[calc(min(100vw,1440px)*0.02)] lg:px-[2.4%] lg:py-0">
            <p className="max-w-[26ch] text-[17px] leading-snug text-neutral-600 lg:text-[clamp(15px,1.4vw,22px)]" style={sans}>
              Can’t find your answer? No worries, ask our team, and we’ll get back to you right away.
            </p>
            <a href="#contact" className="group flex w-fit items-stretch gap-px text-white">
              <span className="flex items-center px-5 py-3.5 text-[11px] uppercase tracking-wide lg:px-[calc(min(100vw,1440px)*0.014)] lg:py-[calc(min(100vw,1440px)*0.0125)] lg:text-[clamp(10px,1.05vw,14px)]" style={{ ...mono, backgroundColor: GOLD }}>
                Ask your questions
              </span>
              <span className="flex w-12 items-center justify-center lg:w-[calc(min(100vw,1440px)*0.036)]" style={{ backgroundColor: GOLD }}>
                <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight /></span>
              </span>
            </a>
          </div>

          <div
            data-fq-hatch
            aria-hidden
            className="min-h-20 flex-1 border-t border-neutral-200 bg-[#FBF9F4]"
            style={{ backgroundImage: "repeating-linear-gradient(135deg, #E3D9C3 0 1px, transparent 1px 7px)" }}
          />
        </div>
      </div>
    </section>
  );
}