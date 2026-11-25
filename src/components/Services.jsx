import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Nestory "Explore Services" section (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight.
 *
 * lg+ : list of services on the left, photo + halftone on the right (hover a row to switch)
 * <lg : photo on top, services stacked below (tap a row to switch)
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };
const GOLD = "#B8913F";

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

// Swap the photos / copy for your own.
const SERVICES = [
  { title: "Architecture & Planning", desc: "From concept to detailed architectural documentation.", img: u("photo-1600880292203-757bb62b4baf") },
  { title: "Interior Design", desc: "Thoughtful interiors designed around people and purpose.", img: u("photo-1618221195710-dd6b41faaea6") },
  { title: "Construction & Execution", desc: "Turning approved designs into real, finished spaces.", img: u("photo-1504307651254-35680f356dfd") },
  { title: "Project Management", desc: "Coordinating every stage for a seamless project journey.", img: u("photo-1454165804606-c3d57bc86b40") },
  { title: "Renovation & Remodeling", desc: "Transform What Exists Into What's Possible.", img: u("photo-1581578731548-c64695cc6952") },
];

const CornerArrow = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 3v6.5h7.5M8.5 6.5 12 9.5 8.5 12.5" />
  </svg>
);
const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

/* faint architectural line drawing behind the heading (drawn in with GSAP) */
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
      className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full text-neutral-300 opacity-60 lg:left-[28%] lg:w-[72%]"
      fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
      {L}
    </svg>
  );
}

function Halftone({ className = "" }) {
  const mask = "radial-gradient(ellipse 60% 140% at var(--mx, 50%) var(--my, 50%), #000 0%, rgba(0,0,0,.25) 65%, rgba(0,0,0,.7) 100%)";
  const layer = (size, dot, rot) => ({
    backgroundImage: `radial-gradient(circle, #151515 ${dot}%, transparent ${dot + 4}%)`,
    backgroundSize: `${size}px ${size}px`,
    transform: rot ? "rotate(45deg) scale(1.6)" : undefined,
    WebkitMaskImage: mask, maskImage: mask,
  });
  return (
    <div data-sv-halftone className={`relative overflow-hidden bg-white ${className}`} aria-hidden>
      <div className="absolute inset-0" style={layer(6, 30, false)} />
      <div className="absolute inset-0 opacity-70 mix-blend-multiply" style={layer(9, 22, true)} />
    </div>
  );
}

export default function NestoryServices() {
  const root = useRef(null);
  const imgs = useRef([]);
  const zTop = useRef(1);
  const prev = useRef(0);
  const [active, setActive] = useState(0);

  /* ---------- entrance ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(imgs.current.slice(1), { autoAlpha: 0 });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } })
          .from("[data-draw]", { strokeDashoffset: 1, duration: 2, stagger: 0.015, ease: "power2.inOut" })
          .from("[data-sv-label]", { autoAlpha: 0, y: 12, duration: 0.7 }, 0.1)
          .from("[data-sv-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" }, 0.2)
          .from("[data-sv-right] > *", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.5);

        gsap.timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-sv-body]", start: "top 80%", once: true } })
          .from("[data-row]", { autoAlpha: 0, x: -40, duration: 0.9, stagger: 0.1 })
          .from("[data-img-col]", { autoAlpha: 0, y: 40, duration: 1 }, 0.1);

        gsap.fromTo("[data-sv-halftone]", { "--mx": "15%", "--my": "40%" },
          { "--mx": "85%", "--my": "70%", duration: 8, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ---------- switch active service ---------- */
  useLayoutEffect(() => {
    if (prev.current === active && imgs.current[active] && gsap.getProperty(imgs.current[active], "autoAlpha") === 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = imgs.current[active];
    const old = imgs.current[prev.current];

    // dark row fill + circle button
    root.current.querySelectorAll("[data-fill]").forEach((el, i) =>
      gsap.to(el, { scaleX: i === active ? 1 : 0, duration: reduce ? 0 : 0.5, ease: "power3.inOut" }));
    root.current.querySelectorAll("[data-circle]").forEach((el, i) =>
      gsap.to(el, { scale: i === active ? 1 : 0, autoAlpha: i === active ? 1 : 0, duration: reduce ? 0 : 0.4, ease: "back.out(1.7)" }));

    // photo: new image wipes in over the old one (explicit end values, so clip-path actually animates)
    if (prev.current !== active) {
      zTop.current += 1;
      gsap.set(next, { zIndex: zTop.current, autoAlpha: 1 });
      gsap.fromTo(next,
        { clipPath: "inset(0 0 100% 0)", scale: 1.12 },
        { clipPath: "inset(0 0 0% 0)", scale: 1, duration: reduce ? 0 : 1, ease: "power4.inOut",
          onComplete: () => { gsap.set(old, { autoAlpha: 0 }); } });
    }
    prev.current = active;
  }, [active]);

  return (
    <section ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* HEADER */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden lg:h-[calc(min(100vw,1440px)*0.42)]">
        <Blueprint />
        <div className="relative z-10 flex h-full flex-col justify-between gap-10 px-5 py-10 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:gap-8 lg:px-[1.8%] lg:py-0 lg:pt-[calc(min(100vw,1440px)*0.1)]">
          <div>
            <span data-sv-label className="mb-3 flex items-center gap-2 text-[12px] text-neutral-700" style={mono}>
              <span className="h-[6px] w-[6px] bg-neutral-700" /> Services
            </span>
            <h2
              data-sv-title
              className="text-[clamp(2.75rem,11vw,4.5rem)] leading-none tracking-[-0.02em] text-neutral-950 lg:text-[clamp(3rem,6.2vw,6.5rem)]"
              style={serif}
            >
              <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Explore&nbsp;</span></span>
              <span className="inline-block overflow-hidden pb-2 align-bottom"><span className="inline-block">Services</span></span>
            </h2>
          </div>

          <div data-sv-right className="flex max-w-[300px] flex-col items-start gap-5 lg:mr-[3.5%] lg:-mt-[calc(min(100vw,1440px)*0.025)] lg:w-[24%] lg:max-w-none lg:gap-[calc(min(100vw,1440px)*0.02)]">
            <p className="text-[11px] uppercase leading-[1.3] text-neutral-900 lg:text-[clamp(10px,1.15vw,15px)]" style={sans}>
              Explore our integrated services, designed to take your project from the first idea to final handover.
            </p>
            <a href="#contact" className="group flex items-stretch gap-[2px] text-white">
              <span className="flex items-center px-4 py-3 text-[10px] uppercase tracking-wide lg:text-[clamp(9px,1vw,13px)]" style={{ ...mono, backgroundColor: GOLD }}>
                Start a project
              </span>
              <span className="flex w-11 items-center justify-center overflow-hidden lg:w-[calc(min(100vw,1440px)*0.05)]" style={{ backgroundColor: GOLD }}>
                <span className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><ArrowUpRight /></span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* BODY */}
      <div data-sv-body className="mx-auto grid max-w-[1440px] grid-cols-1 lg:h-[calc(min(100vw,1440px)*0.529)] lg:grid-cols-2">
        {/* photo + halftone (first on small screens so a tap shows the result) */}
        <div data-img-col className="order-first flex flex-col lg:order-none">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-300 lg:aspect-auto lg:flex-[4]">
            {SERVICES.map((s, i) => (
              <img
                key={s.title}
                ref={(el) => (imgs.current[i] = el)}
                src={s.img}
                alt={s.title}
                loading={i === 0 ? "eager" : "lazy"}
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ zIndex: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>
          <Halftone className="h-16 lg:h-auto lg:flex-1" />
        </div>

        {/* service rows */}
        <ul className="flex flex-col lg:order-first">
          {SERVICES.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title} data-row className="relative flex-1 border-b border-neutral-200">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-current={on}
                  className="relative flex h-full min-h-[88px] w-full items-center gap-4 overflow-hidden px-5 text-left lg:min-h-0 lg:gap-[4.5%] lg:px-[3.4%]"
                >
                  <span data-fill className="absolute inset-0 origin-left bg-[#404040]" style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
                  <span
                    className={`relative text-[28px] leading-none transition-colors duration-500 lg:text-[clamp(26px,3.3vw,48px)] ${on ? "text-white/30" : "text-neutral-300"}`}
                    style={mono}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative flex-1">
                    <span className={`block text-[20px] leading-tight transition-colors duration-500 lg:text-[clamp(18px,2.5vw,34px)] ${on ? "text-white" : "text-neutral-950"}`} style={serif}>
                      {s.title}
                    </span>
                    <span className={`mt-1 block text-[12px] leading-snug transition-colors duration-500 lg:text-[clamp(11px,1.3vw,17px)] ${on ? "text-white/70" : "text-neutral-500"}`} style={sans}>
                      {s.desc}
                    </span>
                  </span>
                  <span
                    data-circle
                    className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#2f2f2f] text-white lg:h-[calc(min(100vw,1440px)*0.047)] lg:w-[calc(min(100vw,1440px)*0.047)]"
                    style={{ transform: `scale(${i === 0 ? 1 : 0})`, opacity: i === 0 ? 1 : 0 }} /* initial only; GSAP drives it after */
                  >
                    <CornerArrow />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* diagonal hatch band */}
      <div
        aria-hidden
        className="mx-auto h-16 max-w-[1440px] bg-[#FBF9F4] lg:h-[calc(min(100vw,1440px)*0.1)]"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, #E8E1D2 0 1px, transparent 1px 7px)" }}
      />
    </section>
  );
}