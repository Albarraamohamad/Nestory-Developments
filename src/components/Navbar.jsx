import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Navbar (responsive, sticky)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono.
 *
 * - Sticky at the top, 56px tall (h-14). Render it above the hero:  <Navbar /> <NestoryHero /> ...
 * - Links scroll to sections by id: #home, #about, #projects, #services, #contact
 *   (uses Lenis if you set it up, native smooth scroll otherwise).
 * - The active link follows the section currently in view.
 * - base (<768px): hamburger + dropdown   md+: full bar
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const NAV_H = 56;

const NAV = [
  { label: "Home", id: "" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects", corner: true },
  { label: "Services", id: "services", corner: true },
  { label: "Contact us", id: "contact", corner: true },
];

const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path
          d="M2 24V12C2 6 6 2 11 2h1c5 0 8 3 8 8v14h-6V11c0-2-1-3-3-3s-3 1-3 3v13H2Z"
          fill="#B8913F"
        />
      </svg>
      <span className="text-[26px] leading-none tracking-tight text-neutral-900 md:text-[28px]" style={serif}>
        Nestory
      </span>
    </div>
  );
}

export default function Navbar() {
  const root = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");

  /* ---------- intro ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" }, delay: 0.2 })
          .from("[data-logo]", { autoAlpha: 0, x: -16, duration: 0.7 })
          .from("[data-nav-cell]", { yPercent: -100, duration: 0.7, stagger: 0.07 }, 0.1);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ---------- mobile menu open / close ---------- */
  useEffect(() => {
    const panel = menu.current;
    if (!panel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = panel.querySelectorAll("[data-menu-link]");
    if (open) {
      gsap.set(panel, { display: "block" });
      gsap.fromTo(panel, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduce ? 0 : 0.5, ease: "power3.out" });
      gsap.fromTo(links, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: reduce ? 0 : 0.4, stagger: 0.05, delay: reduce ? 0 : 0.1 });
    } else {
      gsap.to(panel, {
        clipPath: "inset(0 0 100% 0)",
        duration: reduce ? 0 : 0.35,
        ease: "power2.in",
        onComplete: () => gsap.set(panel, { display: "none" }),
      });
    }
  }, [open]);

  /* ---------- close on Escape / when resizing up to desktop ---------- */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  /* ---------- highlight the section in view ---------- */
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setCurrent(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---------- scroll to a section (Lenis if available) ---------- */
  const go = (e, id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return; // section not on this page: let the browser handle the hash
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -NAV_H });
    else el.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `/${id}`);
  };

  return (
    <header ref={root} className="sticky top-0 z-50 w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      <div className="flex h-14 items-stretch justify-between border-b border-neutral-200 pl-4 md:pl-5">
        <a href="/" onClick={(e) => go(e, "home")} data-logo className="flex items-center" aria-label="Nestory home">
          <Logo />
        </a>

        {/* desktop / tablet */}
        <nav className="hidden md:flex" aria-label="Primary">
          {NAV.map(({ label, id, corner, arrow }) => {
            const active = current === id;
            return (
              <div key={id} className="overflow-hidden">
                <a
                  href={`/${id}`}
                  onClick={(e) => go(e, id)}
                  data-nav-cell
                  aria-current={active ? "true" : undefined}
                  style={mono}
                  className={`relative flex h-full w-[96px] items-start border-l border-neutral-200 px-3 pt-4 text-[10px] uppercase tracking-wide transition-colors hover:bg-neutral-50 lg:w-[122px] lg:px-4 lg:text-[11px] ${
                    active ? "text-[#B8913F]" : "text-neutral-700"
                  }`}
                >
                  {label}
                  {active && <span className="ml-2 mt-[3px] h-[7px] w-[7px] bg-[#B8913F]" />}
                  {corner && <span className="absolute bottom-1.5 right-2 text-[9px] text-neutral-500">↳</span>}
                  {arrow && <span className="absolute bottom-1.5 right-2 text-[11px] text-neutral-500">↵</span>}
                </a>
              </div>
            );
          })}
        </nav>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex w-14 items-center justify-center border-l border-neutral-200 text-neutral-900 md:hidden"
        >
          <span className="relative block h-3 w-5" aria-hidden>
            <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-px w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {/* mobile menu panel */}
      <div
        ref={menu}
        id="mobile-menu"
        style={{ display: "none" }}
        className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white md:hidden"
      >
        <ul>
          {NAV.map(({ label, id }) => {
            const active = current === id;
            return (
              <li key={id} className="border-b border-neutral-200 last:border-b-0">
                <a
                  href={`/${id}`}
                  data-menu-link
                  onClick={(e) => go(e, id)}
                  style={mono}
                  className={`flex items-center justify-between px-5 py-4 text-[12px] uppercase tracking-wide ${
                    active ? "text-[#B8913F]" : "text-neutral-800"
                  }`}
                >
                  {label}
                  {active ? <span className="h-[7px] w-[7px] bg-[#B8913F]" /> : <ArrowUpRight />}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}