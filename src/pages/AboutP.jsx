import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NestoryAbout from "../components/About";
import OurTeam from "../components/Ourteam";
import FAQ from "../components/Faq";


gsap.registerPlugin(ScrollTrigger);

/**
 * About page (src/pages/AboutP.jsx), route: /about
 *   1. Page banner: full-width photo, "↳ info@nestory" link and the "About Us" title
 *   2. <NestoryAbout />  studio intro, awards, stats and partners
 *   3. <OurTeam />       team carousel + client stories
 *   4. <FAQ />
 * Navbar, Contact and Footer are rendered by App.jsx.
 * npm i gsap
 * Props: image, imageAlt, email, title
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };

// Swap for your own banner photo.
const BANNER_IMG =
  "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&w=2400&q=80";

const CornerArrow = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);

/* The banner lives in its own component. (The page component must NOT render itself:
   putting <AboutUs/> inside AboutUs caused infinite recursion and a blank page.) */
function AboutBanner({ image, imageAlt, email, title }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // explicit end values so clip-path actually animates
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo("[data-ab-frame]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
          .from("[data-ab-img]", { scale: 1.25, duration: 1.9 }, 0)
          .from("[data-ab-mail]", { autoAlpha: 0, x: -14, duration: 0.7 }, 0.9)
          .from("[data-ab-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out" }, 1);

        // slow parallax as the banner scrolls away
        gsap.to("[data-ab-img]", {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: "[data-ab-frame]", start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-label={title}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Space+Mono&display=swap"
      />
      <div
        data-ab-frame
        className="relative mx-auto h-[72svh] min-h-[420px] w-full max-w-[1440px] overflow-hidden bg-neutral-300 lg:aspect-[513/330] lg:h-auto lg:max-h-[calc(100svh-3.5rem)]"
        style={{ clipPath: "inset(0 0 0% 0)" }}
      >
        <img
          data-ab-img
          src={image}
          alt={imageAlt}
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          className="absolute inset-x-0 top-0 h-[108%] w-full object-cover"
        />
        {/* scrim so the title stays readable on any photo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 px-5 pb-8 sm:px-8 lg:px-[2.2%] lg:pb-[calc(min(100vw,1440px)*0.02)]">
          <a
            data-ab-mail
            href={`mailto:${email}`}
            className="group mb-3 inline-flex items-center gap-1.5 text-[11px] text-white lg:mb-[calc(min(100vw,1440px)*0.006)] lg:text-[clamp(10px,1.05vw,15px)]"
            style={mono}
          >
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"><CornerArrow /></span>
            <span className="relative">
              {email}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </a>

          <h1
            data-ab-title
            className="text-[clamp(3.25rem,16vw,5.5rem)] leading-none tracking-[-0.02em] text-white lg:text-[calc(min(100vw,1440px)*0.065)]"
            style={serif}
          >
            {title.split(" ").map((w, i) => (
              <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                <span className="inline-block">{w}</span>
              </span>
            ))}
          </h1>
        </div>
      </div>
    </section>
  );
}

export default function AboutP({
  image = BANNER_IMG,
  imageAlt = "Sculptural white building on a green hill under a pale sky",
  email = "info@nestory",
  title = "About Us",
}) {
  return (
    <main className="w-full bg-white">
      <AboutBanner image={image} imageAlt={imageAlt} email={email} title={title} />
      <NestoryAbout/>
      <OurTeam/>
      <FAQ/>
    </main>
  );
}