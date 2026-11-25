import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Contact Us page (src/pages/ContactP.jsx), route: /contact (responsive)
 * Full-width photo banner with "↳ info@nestory", the "Contact Us" title and a frosted-glass
 * "Book a Consultation" form.
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * The form has no backend yet: wire `onSubmit` to your API / EmailJS / Formspree.
 * Props: image, imageAlt, email, title
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const GOLD = "#B8913F";

// Swap for your own photo.
const BANNER_IMG =
  "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=2400&q=80";

const CornerArrow = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);
const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

/* underlined field: dashed line that turns solid white on focus */
const fieldCls =
  "w-full border-0 border-b border-dashed border-white/55 bg-transparent px-0 pb-2 pt-3 text-[14px] text-white outline-none transition-colors placeholder:text-white/80 focus:border-solid focus:border-white lg:pb-[calc(min(100vw,1440px)*0.006)] lg:pt-[calc(min(100vw,1440px)*0.011)] lg:text-[clamp(11px,1.05vw,15px)]";

export default function ContactP({
  image = BANNER_IMG,
  imageAlt = "Angular building facade with vertical fins against a deep blue sky",
  email = "info@nestory",
  title = "Contact Us",
}) {
  const root = useRef(null);
  const [sent, setSent] = useState(false);
  const [agree, setAgree] = useState(false);
  const first = useRef(true);

  /* entrance */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // explicit end values so clip-path actually animates
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo("[data-cp-frame]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
          .from("[data-cp-img]", { scale: 1.25, duration: 1.9 }, 0)
          .from("[data-cp-mail]", { autoAlpha: 0, x: -14, duration: 0.7 }, 0.9)
          .from("[data-cp-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out" }, 1)
          .from("[data-cp-card]", { autoAlpha: 0, x: 60, duration: 1, ease: "power4.out" }, 1.1)
          .from("[data-cp-item]", { autoAlpha: 0, y: 16, duration: 0.7, stagger: 0.07 }, 1.4);

        gsap.fromTo("[data-cp-img]", { yPercent: -3 }, {
          yPercent: 5, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* fade the confirmation in */
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (sent) gsap.fromTo("[data-cp-done]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" });
  }, [sent]);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send new FormData(e.currentTarget) to your backend / email service
    setSent(true);
  };

  return (
    <main ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      <section aria-label={title}>
        <div
          data-cp-frame
          className="relative mx-auto w-full max-w-[1440px] overflow-hidden bg-[#0f5f95] lg:aspect-[511/328] lg:min-h-[640px]"
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          {/* photo */}
          <img
            data-cp-img
            src={image}
            alt={imageAlt}
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
            className="absolute inset-x-0 -top-[3%] h-[100%] w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

          {/* content: stacked on mobile, split on lg */}
          <div className="relative z-10 flex min-h-[760px] flex-col justify-between gap-10 px-5 pb-8 pt-10 sm:px-8 lg:absolute lg:inset-0 lg:grid lg:min-h-0 lg:grid-cols-2 lg:gap-0 lg:px-0 lg:pb-0 lg:pt-0">
            {/* title (bottom-left on lg) */}
            <div className="order-2 lg:order-none lg:flex lg:flex-col lg:justify-end lg:px-[2.2%] lg:pb-[calc(min(100vw,1440px)*0.02)]">
              <a
                data-cp-mail
                href={`mailto:${email}`}
                className="group mb-3 inline-flex items-center gap-1.5 text-[12px] text-white lg:mb-[calc(min(100vw,1440px)*0.006)] lg:text-[clamp(11px,1.15vw,16px)]"
                style={sans}
              >
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"><CornerArrow /></span>
                <span className="relative">
                  {email}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
                </span>
              </a>
              <h1
                data-cp-title
                className="text-[clamp(3.25rem,16vw,5.5rem)] leading-none tracking-[-0.02em] text-white lg:text-[calc(min(100vw,1440px)*0.06)]"
                style={serif}
              >
                {title.split(" ").map((w, i) => (
                  <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                    <span className="inline-block">{w}</span>
                  </span>
                ))}
              </h1>
            </div>

            {/* frosted glass form card */}
            <div className="order-1 lg:order-none lg:pr-[2.2%] lg:pt-[calc(min(100vw,1440px)*0.162)]">
              <div
                data-cp-card
                className="rounded-[2px] border border-white/25 bg-white/15 p-5 text-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-7 lg:p-[calc(min(100vw,1440px)*0.016)]"
              >
                {sent ? (
                  <div data-cp-done role="status" className="py-10 lg:py-[calc(min(100vw,1440px)*0.05)]">
                    <p className="text-[clamp(1.6rem,3vw,3rem)] leading-tight" style={serif}>Thank you.</p>
                    <p className="mt-2 max-w-[36ch] text-[14px] text-white/85 lg:text-[clamp(12px,1.1vw,16px)]" style={sans}>
                      We received your request and will get back to you to schedule your consultation.
                    </p>
                  </div>
                ) : (
                  <>
                    <p data-cp-item className="flex items-center gap-2 text-[10px] uppercase tracking-wide text-white lg:text-[clamp(8px,0.85vw,12px)]" style={mono}>
                      <span className="h-[5px] w-[5px] bg-white" aria-hidden /> Let’s get started
                    </p>
                    <h2 data-cp-item className="mb-2 mt-2 text-[28px] leading-tight text-white lg:mb-[calc(min(100vw,1440px)*0.006)] lg:mt-[calc(min(100vw,1440px)*0.006)] lg:text-[clamp(1.4rem,2.55vw,3rem)]" style={sans}>
                      Book a Consultation
                    </h2>

                    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:gap-x-[calc(min(100vw,1440px)*0.025)]" style={sans}>
                      <div data-cp-item className="sm:col-span-2">
                        <input required name="name" autoComplete="name" aria-label="Your name" placeholder="Your Name" className={fieldCls} />
                      </div>
                      <div data-cp-item>
                        <input name="phone" type="tel" autoComplete="tel" aria-label="Phone" placeholder="Phone" className={fieldCls} />
                      </div>
                      <div data-cp-item>
                        <input required name="email" type="email" autoComplete="email" aria-label="Email" placeholder="Email" className={fieldCls} />
                      </div>
                      <div data-cp-item>
                        <input name="company" autoComplete="organization" aria-label="Company name" placeholder="Company Name" className={fieldCls} />
                      </div>
                      <div data-cp-item>
                        <input name="area" aria-label="Surface area" placeholder="Surface Area" className={fieldCls} />
                      </div>
                      <div data-cp-item className="sm:col-span-2">
                        <textarea required name="brief" rows={2} aria-label="Project brief" placeholder="Write Your Project Brief" className={`${fieldCls} resize-none`} />
                      </div>

                      {/* consent */}
                      <label data-cp-item className="mt-5 flex cursor-pointer items-center gap-2.5 text-[11px] text-white/90 sm:col-span-2 lg:mt-[calc(min(100vw,1440px)*0.014)] lg:text-[clamp(9px,0.85vw,12px)]">
                        <input
                          type="checkbox"
                          required
                          checked={agree}
                          onChange={(e) => setAgree(e.target.checked)}
                          className="peer sr-only"
                        />
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center border border-white/80 bg-white/10 transition-colors peer-checked:bg-white peer-focus-visible:ring-2 peer-focus-visible:ring-white/70">
                          <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 text-[#0f5f95] transition-opacity ${agree ? "opacity-100" : "opacity-0"}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path d="m2 6.5 2.5 2.5L10 3.500" />
                          </svg>
                        </span>
                        <span>
                          I agree to Nestory’s <a href="#privacy" className="underline underline-offset-2">Privacy Policy</a>.
                        </span>
                      </label>

                      {/* submit */}
                      <div data-cp-item className="mt-4 sm:col-span-2 lg:mt-[calc(min(100vw,1440px)*0.012)]">
                        <button type="submit" className="group flex items-stretch gap-px text-white">
                          <span className="flex items-center px-5 py-3 text-[11px] uppercase tracking-wide lg:px-[calc(min(100vw,1440px)*0.013)] lg:py-[calc(min(100vw,1440px)*0.0105)] lg:text-[clamp(9px,0.9vw,13px)]" style={{ ...mono, backgroundColor: GOLD }}>
                            Submit now
                          </span>
                          <span className="flex w-11 items-center justify-center lg:w-[calc(min(100vw,1440px)*0.036)]" style={{ backgroundColor: GOLD }}>
                            <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight /></span>
                          </span>
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}