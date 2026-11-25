import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Footer (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Inter Tight, Instrument Serif, Space Mono, Bricolage Grotesque (logo).
 *
 * lg+ : newsletter | links + addresses + socials, then logo | CTA panel, then legal bar
 * <lg : everything stacks
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const logoFont = { fontFamily: "'Bricolage Grotesque', 'Inter Tight', system-ui, sans-serif" };

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Service", href: "#services" },
  { label: "How We Work", href: "#process" },
];

const ADDRESS = ["125 Park Avenue", "New York, NY 10017", "United States"]; // edit

const SOCIALS = [
  { name: "Facebook", href: "#", d: "M14 8h2V5h-2.500C11 5 10 6.500 10 8.500V10H8v3h2v6h3v-6h2l.500-3H13V8.700c0-.500.300-.700 1-.700Z" },
  { name: "LinkedIn", href: "#", d: "M5 9h3v10H5zM6.500 5a1.600 1.600 0 1 1 0 3.200 1.600 1.600 0 0 1 0-3.200ZM10 9h3v1.400c.500-.900 1.600-1.600 3.200-1.600 3 0 3.800 2 3.800 4.600V19h-3v-5c0-1.200-.2-2.300-1.600-2.300S13 12.700 13 14v5h-3Z" },
  { name: "X", href: "#", d: "M17.800 3h3l-6.500 7.500L22 21h-6l-4.700-6.100L5.800 21h-3l7-8L2.500 3h6.200l4.200 5.600L17.800 3Zm-1 16.200h1.700L7.700 4.700H5.900Z" },
  { name: "Instagram", href: "#", stroke: true },
];

const SocialIcon = ({ s }) =>
  s.stroke ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className="h-[1em] w-[1em]">
      <rect x="4" y="4" width="16" height="16" rx="4.500" />
      <circle cx="12" cy="12" r="3.600" />
      <circle cx="16.800" cy="7.200" r=".6" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-[1em] w-[1em]"><path d={s.d} /></svg>
  );

const CornerArrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);

const label = "text-[10px] uppercase tracking-wide text-neutral-500 lg:text-[clamp(9px,1vw,13px)]";
const small = "text-[13px] leading-snug text-neutral-900 lg:text-[clamp(11px,1.2vw,16px)]";

export default function Footer() {
  const root = useRef(null);
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .from("[data-fcell]", { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.07 })
          .from("[data-logo-icon]", { scale: 0, rotate: -25, transformOrigin: "50% 100%", duration: 0.9, ease: "back.out(1.7)" }, 0.3)
          .from("[data-logo-char]", { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "power4.out" }, 0.45)
          .from("[data-big-arrow]", { strokeDashoffset: 1, duration: 1.3, stagger: 0.15, ease: "power2.inOut" }, 0.5);
      });

      // CTA panel: darker fill sweeps up, arrow shoots out and back in
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const cta = root.current.querySelector("[data-cta]");
        const fill = cta.querySelector("[data-cta-fill]");
        const arrow = cta.querySelector("[data-cta-arrow]");
        const text = cta.querySelector("[data-cta-text]");
        const enter = () => {
          gsap.to(fill, { yPercent: -100, duration: 0.6, ease: "power3.out" });
          gsap.to(text, { x: 10, duration: 0.4, ease: "power3.out" });
          gsap.timeline()
            .to(arrow, { x: 40, y: -40, autoAlpha: 0, duration: 0.3, ease: "power2.in" })
            .set(arrow, { x: -40, y: 40 })
            .to(arrow, { x: 0, y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" });
        };
        const leave = () => {
          gsap.to(fill, { yPercent: 0, duration: 0.6, ease: "power3.out" });
          gsap.to(text, { x: 0, duration: 0.4, ease: "power3.out" });
        };
        cta.addEventListener("mouseenter", enter);
        cta.addEventListener("mouseleave", leave);
        return () => { cta.removeEventListener("mouseenter", enter); cta.removeEventListener("mouseleave", leave); };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onSubscribe = (e) => {
    e.preventDefault();
    // TODO: send the email to your newsletter service (Mailchimp, Resend, ConvertKit...)
    setSubscribed(true);
  };

  return (
    <footer ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500&family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      <div
        className="mx-auto grid max-w-[1440px] grid-cols-1 border-t border-neutral-200 lg:grid-cols-2
          lg:grid-rows-[calc(min(100vw,1440px)*0.2276)_calc(min(100vw,1440px)*0.2254)]"
      >
        {/* newsletter */}
        <div data-fcell className="flex flex-col justify-between gap-10 border-b border-neutral-200 px-5 py-8 sm:px-8 lg:border-r lg:px-[1.8%] lg:py-[calc(min(100vw,1440px)*0.016)]">
          <p className="max-w-[40ch] text-[14px] leading-snug text-neutral-900 lg:max-w-[28em] lg:text-[clamp(13px,1.4vw,20px)]" style={sans}>
            We combine architecture, planning &amp; construction to create spaces built for modern living
          </p>

          <div>
            <h3 className="mb-4 text-[28px] leading-[1.05] text-neutral-950 lg:mb-[calc(min(100vw,1440px)*0.014)] lg:text-[clamp(1.5rem,2.4vw,3.2rem)]" style={serif}>
              Subscribe For<br />Newsletter
            </h3>
            {subscribed ? (
              <p role="status" className="text-[14px] text-neutral-700" style={sans}>Thanks, you're subscribed.</p>
            ) : (
              <form onSubmit={onSubscribe} className="flex max-w-[460px] items-stretch lg:max-w-none lg:w-[calc(min(100vw,1440px)*0.406)]">
                <input
                  type="email"
                  required
                  name="email"
                  autoComplete="email"
                  aria-label="Email address"
                  placeholder="Email"
                  className="min-w-0 flex-1 border border-neutral-200 bg-[#F7F7F7] px-3 text-[13px] text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-900 focus:bg-white lg:text-[clamp(11px,1.1vw,15px)]"
                  style={mono}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="group flex h-11 w-11 items-center justify-center bg-black text-white lg:h-[calc(min(100vw,1440px)*0.037)] lg:w-[calc(min(100vw,1440px)*0.037)]"
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"><CornerArrow /></span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* links, addresses, socials */}
        <div className="flex flex-col border-b border-neutral-200">
          <div className="grid flex-1 grid-cols-2">
            <nav data-fcell aria-label="Footer" className="px-5 py-8 sm:px-8 lg:px-[3%] lg:py-[calc(min(100vw,1440px)*0.014)]">
              <p className={`mb-3 ${label}`} style={mono}>Explore</p>
              <ul className="space-y-2 lg:space-y-[calc(min(100vw,1440px)*0.0075)]">
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={`group relative inline-block ${small}`} style={sans}>
                      {l.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-neutral-900 transition-transform duration-300 group-hover:scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div data-fcell className="border-l border-neutral-200 px-5 py-8 sm:px-8 lg:px-[3%] lg:py-[calc(min(100vw,1440px)*0.014)]" style={sans}>
              {["Contact", "Headquarter"].map((t, i) => (
                <address key={t} className={`not-italic ${i ? "mt-6 lg:mt-[calc(min(100vw,1440px)*0.016)]" : ""}`}>
                  <p className={`mb-1.5 ${label}`} style={mono}>{t}</p>
                  <p className={small}>{ADDRESS.map((l) => (<span key={l} className="block">{l}</span>))}</p>
                </address>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-4 border-t border-neutral-200">
            {SOCIALS.map((s) => (
              <li key={s.name} data-fcell className="border-l border-neutral-200 first:border-l-0">
                <a
                  href={s.href}
                  aria-label={s.name}
                  className="relative flex h-12 items-center justify-center overflow-hidden text-[16px] text-neutral-900 transition-colors duration-300 hover:text-white lg:h-[calc(min(100vw,1440px)*0.034)] lg:text-[clamp(14px,1.4vw,20px)] [&:hover>span]:translate-y-0"
                >
                  <span aria-hidden className="absolute inset-0 translate-y-full bg-black transition-transform duration-300" />
                  <span className="relative"><SocialIcon s={s} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* logo */}
        <div data-fcell className="flex min-h-[200px] items-center bg-[#F8F8F8] px-5 sm:px-8 lg:min-h-0 lg:border-r lg:border-neutral-200 lg:px-[1.8%]">
          <a href="/" aria-label="Nestory home" className="flex items-end gap-[0.9vw]">
            <svg data-logo-icon viewBox="0 0 52 56" className="h-12 w-11 lg:h-[calc(min(100vw,1440px)*0.058)] lg:w-[calc(min(100vw,1440px)*0.054)]" aria-hidden>
              <path d="M0 56V22L22 0h8l22 22v34H34V30L24 20 18 26v30Z" fill="#B8913F" />
              <path d="M18 56V34l6-6v28Z" fill="#B8913F" />
            </svg>
            <span className="flex overflow-hidden pb-[0.12em] text-[clamp(44px,9vw,64px)] leading-none tracking-[-0.03em] text-black lg:text-[calc(min(100vw,1440px)*0.065)]" style={logoFont}>
              {"Nestory".split("").map((c, i) => (
                <span key={i} data-logo-char className="inline-block">{c}</span>
              ))}
            </span>
          </a>
        </div>

        {/* CTA panel */}
        <a
          data-fcell
          data-cta
          href="#contact"
          className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-[#EBE0CE] px-5 py-6 text-neutral-950 sm:px-8 lg:min-h-0 lg:px-[2.2%] lg:py-[calc(min(100vw,1440px)*0.014)]"
        >
          <span data-cta-fill aria-hidden className="absolute inset-x-0 top-full h-full bg-[#DFD0B6]" />
          <div className="relative" style={sans}>
            <p className="text-[24px] leading-tight lg:text-[clamp(18px,2.1vw,30px)]">Let’s shape your space.</p>
            <p className="mt-1 max-w-[34ch] text-[12px] text-neutral-700 lg:text-[clamp(10px,1vw,14px)]">
              Tell us what you’re envisioning, and let’s bring it to life.
            </p>
          </div>

          <span data-cta-text className="relative text-[15px] uppercase tracking-wide lg:text-[clamp(13px,1.7vw,24px)]" style={mono}>
            Start a project
          </span>

          <svg
            data-cta-arrow
            viewBox="0 0 72 72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
            className="absolute bottom-6 right-5 h-16 w-16 lg:bottom-[calc(min(100vw,1440px)*0.014)] lg:right-[1.2%] lg:h-[calc(min(100vw,1440px)*0.074)] lg:w-[calc(min(100vw,1440px)*0.074)]"
          >
            <path data-big-arrow pathLength="1" style={{ strokeDasharray: 1 }} d="M1 71 71 1" />
            <path data-big-arrow pathLength="1" style={{ strokeDasharray: 1 }} d="M1 1H71V71" />
          </svg>
        </a>
      </div>

      {/* legal bar */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 border-y border-neutral-200 text-neutral-600 lg:grid-cols-3" style={mono}>
        {[
          { t: `© ${new Date().getFullYear()} Nestory. All rights reserved.`, href: null },
          { t: "Privacy Policy", href: "#privacy" },
          { t: "Terms & Conditions", href: "#terms" },
        ].map(({ t, href }) => {
          const cls = "flex h-12 items-center justify-center border-neutral-200 px-4 text-center text-[10px] uppercase tracking-wide lg:h-[calc(min(100vw,1440px)*0.047)] lg:text-[clamp(9px,1.05vw,14px)]";
          return href ? (
            <a key={t} href={href} className={`${cls} border-t transition-colors hover:text-neutral-950 lg:border-l lg:border-t-0`}>{t}</a>
          ) : (
            <p key={t} className={cls}>{t}</p>
          );
        })}
      </div>
    </footer>
  );
}