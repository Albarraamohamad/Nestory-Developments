import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NestoryServices from "../components/Services";
import Process from "../components/Process";
import WhyUs from "../components/Whyus";

gsap.registerPlugin(ScrollTrigger);

/**
 * PageBanner: full-width photo with a "↳ email" link and a big serif title (responsive).
 * Reusable for "About Us", "Our Services", ...
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * Every prop is optional: <PageBanner /> renders the "Our Services" banner.
 * Props
 *   title      "Our Services" (default)
 *   image      photo URL
 *   imageAlt   alt text
 *   email      "info@nestory"
 *   as         "h1" (default) or "h2" when the page already has an h1
 *   monoEmail  false (default) = Inter Tight (Our Services look), true = Space Mono (About Us look)
 *   bg         Tailwind bg class shown while the photo loads / if it fails (default teal)
 *
 * Usage: <PageBanner />   or   <PageBanner title="About Us" image="/about.jpg" monoEmail bg="bg-neutral-300" />
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };

const CornerArrow = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=80";

export default function PageBanner({
  title = "Our Services",
  image = DEFAULT_IMG,
  imageAlt = "Curved building facade with vertical fins against a teal sky",
  email = "info@nestory",
  as: Heading = "h1",
  monoEmail = false,
  bg = "bg-[#3f9bb3]",
}) {
  const words = String(title ?? "").split(" ").filter(Boolean); // safe even if title is missing
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // explicit end values so clip-path actually animates; starts when the banner is in view
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .fromTo("[data-pb-frame]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
          .from("[data-pb-img]", { scale: 1.25, duration: 1.9 }, 0)
          .from("[data-pb-mail]", { autoAlpha: 0, x: -14, duration: 0.7 }, 0.9)
          .from("[data-pb-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out" }, 1);

        // slow parallax while the banner scrolls through the viewport
        gsap.fromTo("[data-pb-img]", { yPercent: -4 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label={String(title ?? "")}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />
      <div
        data-pb-frame
        className={`relative mx-auto h-[72svh] min-h-[420px] w-full max-w-[1440px] overflow-hidden lg:aspect-[727/463] lg:h-auto lg:max-h-[calc(100svh-3.5rem)] ${bg}`}
        style={{ clipPath: "inset(0 0 0% 0)" }}
      >
        <img
          data-pb-img
          src={image}
          alt={imageAlt}
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          className="absolute inset-x-0 -top-[4%] h-[110%] w-full object-cover"
        />
        {/* scrim so the title stays readable on any photo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8 lg:px-[2.2%] lg:pb-[calc(min(100vw,1440px)*0.02)]">
          <a
            data-pb-mail
            href={`mailto:${email}`}
            className="group mb-3 inline-flex items-center gap-1.5 text-[12px] text-white lg:mb-[calc(min(100vw,1440px)*0.006)] lg:text-[clamp(11px,1.15vw,16px)]"
            style={monoEmail ? mono : sans}
          >
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"><CornerArrow /></span>
            <span className="relative">
              {email}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </a>

          <Heading
            data-pb-title
            className="text-[clamp(3.25rem,16vw,5.5rem)] leading-none tracking-[-0.02em] text-white lg:text-[calc(min(100vw,1440px)*0.067)]"
            style={serif}
          >
            {words.map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                <span className="inline-block">{w}</span>
              </span>
            ))}
          </Heading>
          
        </div>
      </div>
        <NestoryServices/>
        <Process/>
        <WhyUs/>
    </section>
  );
}