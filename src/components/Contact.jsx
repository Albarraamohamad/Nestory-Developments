import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Contact: "Let's start a conversation" banner + contact form (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Inter Tight, Instrument Serif, Space Mono.
 *
 * The gold arrow scrolls to the form. The form has no backend yet: wire `onSubmit`
 * to your API / EmailJS / Formspree.
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const GOLD = "#B8913F";

// vertical "building" blocks of different halftone density
const COLS = [
  { l: 0, w: 19, o: 0.3 },
  { l: 19, w: 19, o: 0.65 },
  { l: 38, w: 24, o: 1 },
  { l: 62, w: 18, o: 0.5 },
  { l: 80, w: 20, o: 0.8 },
];

const dots = (size, pct) => ({
  backgroundImage: `radial-gradient(circle, #1a1a1a ${pct}%, transparent ${pct + 5}%)`,
  backgroundSize: `${size}px ${size}px`,
});
const hatch = {
  backgroundImage:
    "repeating-linear-gradient(45deg, #222 0 1px, transparent 1px 6px), repeating-linear-gradient(-45deg, #222 0 1px, transparent 1px 6px)",
};

const CornerArrow = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);

const Field = ({ label, children }) => (
  <label data-field className="block border-b border-neutral-300 pb-2 transition-colors focus-within:border-neutral-950">
    <span className="mb-1 block text-[10px] uppercase tracking-wide text-neutral-500" style={mono}>{label}</span>
    {children}
  </label>
);
const inputCls = "w-full bg-transparent py-1 text-[16px] text-neutral-950 outline-none placeholder:text-neutral-400";

export default function Contact() {
  const root = useRef(null);
  const hot = useRef(null);
  const [sent, setSent] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // headline blocks wipe in, text follows
        gsap.timeline({ defaults: { ease: "power4.out" }, scrollTrigger: { trigger: "[data-banner]", start: "top 70%", once: true } })
          .from("[data-col]", { opacity: 0, duration: 1.4, stagger: 0.12, ease: "power2.out" })
          .fromTo("[data-block]", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", duration: 0.9, stagger: 0.12, ease: "power4.inOut" }, 0.2)
          .fromTo("[data-word]", { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.1 }, 0.55)
          .fromTo("[data-gold]", { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.9, ease: "back.out(1.8)" }, 0.9);

        // texture shimmers: tile-sized loops so the drift is seamless
        gsap.fromTo("[data-drift]", { backgroundPosition: "0px 0px" },
          { backgroundPosition: "12px 12px", duration: 3, ease: "none", repeat: -1 });

        // form
        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-form]", start: "top 80%", once: true } })
          .from("[data-cfade]", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.08 })
          .from("[data-field]", { autoAlpha: 0, y: 20, duration: 0.7, stagger: 0.08 }, 0.2);
      });

      // dense "spotlight" texture follows the cursor
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const el = hot.current;
        const banner = root.current.querySelector("[data-banner]");
        const pos = { x: 0, y: 0 };
        const apply = () => { el.style.setProperty("--cx", pos.x + "px"); el.style.setProperty("--cy", pos.y + "px"); };
        const xTo = gsap.quickTo(pos, "x", { duration: 0.7, ease: "power3", onUpdate: apply });
        const yTo = gsap.quickTo(pos, "y", { duration: 0.7, ease: "power3", onUpdate: apply });
        const move = (e) => { const r = banner.getBoundingClientRect(); xTo(e.clientX - r.left); yTo(e.clientY - r.top); gsap.to(el, { opacity: 1, duration: 0.4 }); };
        const leave = () => gsap.to(el, { opacity: 0, duration: 0.6 });
        banner.addEventListener("mousemove", move);
        banner.addEventListener("mouseleave", leave);
        return () => { banner.removeEventListener("mousemove", move); banner.removeEventListener("mouseleave", leave); };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const toForm = () => {
    const el = root.current.querySelector("#contact-form");
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send new FormData(e.currentTarget) to your backend / email service
    setSent(true);
  };

  const wordCls = "block leading-none";
  const rowH = "h-[calc(min(100vw,1440px)*0.087)]";

  return (
    <section ref={root}  className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* BANNER */}
      <div
        data-banner
        className="relative mx-auto flex min-h-[300px] w-full max-w-[1440px] items-center overflow-hidden border-y border-neutral-200 bg-white lg:h-[calc(min(100vw,1440px)*0.572)]"
      >
        {/* halftone blocks */}
        <div className="absolute inset-0" aria-hidden>
          {COLS.map((c, i) => (
            <div key={i} data-col className="absolute inset-y-0 overflow-hidden" style={{ left: `${c.l}%`, width: `${c.w}%`, opacity: c.o }}>
              <div data-drift className="absolute inset-0" style={dots(6, 30)} />
              <div data-drift className="absolute inset-0 opacity-50" style={hatch} />
            </div>
          ))}
          {/* cursor spotlight: denser texture */}
          <div
            ref={hot}
            className="absolute inset-0 opacity-0"
            style={{
              WebkitMaskImage: "radial-gradient(circle 240px at var(--cx, 50%) var(--cy, 50%), #000 0%, transparent 100%)",
              maskImage: "radial-gradient(circle 240px at var(--cx, 50%) var(--cy, 50%), #000 0%, transparent 100%)",
            }}
          >
            <div className="absolute inset-0" style={dots(5, 42)} />
            <div className="absolute inset-0 opacity-80" style={hatch} />
          </div>
        </div>

        {/* headline */}
        <h2 className="sr-only">Let’s start a conversation</h2>
        <div
          className="relative z-10 w-full uppercase tracking-[-0.035em] text-[calc(min(100vw,1440px)*0.085)] font-medium"
          style={sans}
        >
          {/* row 1: three black blocks */}
          <div className="flex justify-between" aria-hidden>
            {["LET’S", "START", "A"].map((w) => (
              <span key={w} data-block className={`relative flex items-center overflow-hidden bg-black px-[1%] text-white ${rowH}`}>
                <span data-word className={wordCls}>{w}</span>
              </span>
            ))}
          </div>

          {/* row 2: white block + gold arrow */}
          <button
            type="button"
            onClick={toForm}
            aria-label="Go to the contact form"
            className={`group ml-[22%] flex items-stretch ${rowH} cursor-pointer`}
          >
            <span data-block className="relative flex items-center overflow-hidden bg-white px-[0.8%] text-neutral-950">
              <span data-word className={wordCls}>CONVERSATION</span>
            </span>
            <span
              data-gold
              className="flex aspect-square h-full items-center justify-center text-white transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundColor: GOLD }}
            >
              <span className="transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 [&>svg]:h-[calc(min(100vw,1440px)*0.03)] [&>svg]:w-[calc(min(100vw,1440px)*0.03)]">
                <CornerArrow />
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* FORM */}
      <div id="contact-form" data-form className="mx-auto grid max-w-[1440px] grid-cols-1 border-b border-neutral-200 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 bg-[#F7F4EE] px-5 py-12 sm:px-8 lg:px-[6%] lg:py-[6%]">
          <div>
            <span data-cfade className="mb-4 flex items-center gap-2 text-[12px] text-neutral-700" style={mono}>
              <span className="h-[6px] w-[6px] bg-neutral-700" /> Contact
            </span>
            <h3 data-cfade className="max-w-[14ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-neutral-950" style={serif}>
              Tell us about your project.
            </h3>
          </div>
          <dl data-cfade className="grid gap-6 text-[14px] text-neutral-800 sm:grid-cols-2" style={sans}>
            {[
              ["Email", "hello@nestory.studio"],
              ["Phone", "+351 210 000 000"],
              ["Studio", "Rua Exemplo 12, Lisbon, Portugal"],
              ["Hours", "Mon – Fri, 9:00 – 18:00"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="mb-1 text-[10px] uppercase tracking-wide text-neutral-500" style={mono}>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="px-5 py-12 sm:px-8 lg:px-[6%] lg:py-[6%]">
          {sent ? (
            <div role="status" className="flex h-full min-h-[280px] flex-col justify-center gap-3">
              <p className="text-[clamp(2rem,4vw,3.25rem)] leading-tight text-neutral-950" style={serif}>Thank you.</p>
              <p className="max-w-[40ch] text-[15px] text-neutral-600" style={sans}>
                We received your message and will reply within one working day.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-7" style={sans}>
              <Field label="Your name">
                <input required name="name" autoComplete="name" placeholder="Jane Doe" className={inputCls} />
              </Field>
              <Field label="Email">
                <input required type="email" name="email" autoComplete="email" placeholder="jane@email.com" className={inputCls} />
              </Field>
              <Field label="Service">
                <select name="service" defaultValue="" className={`${inputCls} appearance-none`}>
                  <option value="" disabled>Select a service</option>
                  {["Architecture & Planning", "Interior Design", "Construction & Execution", "Project Management", "Renovation & Remodeling"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Message">
                <textarea required name="message" rows={4} placeholder="Tell us about your space, timeline and budget." className={`${inputCls} resize-none`} />
              </Field>
              <button
                data-field
                type="submit"
                className="group flex w-fit items-stretch text-white"
                style={{ backgroundColor: GOLD }}
              >
                <span className="px-6 py-4 text-[11px] uppercase tracking-wide" style={mono}>Send message</span>
                <span className="flex w-14 items-center justify-center border-l border-white/60 transition-transform duration-500 group-hover:translate-x-0.5">
                  <CornerArrow size={16} />
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}