import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Project detail page (responsive), all sections:
 *   1. Hero photo + title, intro and spec table
 *   2. "From Brief To Handover"
 *   3. Drawings: floor plan, front / rear elevations, side elevation
 *   4. Photo pair + hatch strip
 *   5. "Interior Design" with photo carousel
 *   6. "Explore More Projects" + more project cards
 * npm i gsap
 * Tailwind v3/v4. Fonts: Inter Tight, Instrument Serif, Space Mono.
 *
 * Usage:  <ProjectDetail />                     (shows the Meridian Tower)
 *         <ProjectDetail project={myProject} />  (same shape as PROJECT below)
 * Route:  <Route path="/projects/:slug" element={<ProjectDetail />} />  (look the project up by slug)
 *
 * Drawings are generated SVG placeholders. To use real drawings, set `src` on an entry
 * in `drawings` (PNG / SVG / JPG) and the image is shown instead.
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

/* ============================== DATA ============================== */
// Swap for real project data / photos.
const PROJECT = {
  title: "The Meridian Tower",
  intro:
    "The Meridian Tower is a contemporary corporate complex designed around a composition of interconnected volumes, transparent workspaces and carefully framed cantilevered structures.",
  image: unsplash("photo-1486406146926-c627a92ad1ab"),
  imageAlt: "The Meridian Tower: a glass corporate tower with cantilevered volumes",
  specs: [
    { k: "Client", v: "Meridian Group" },
    { k: "Type", v: "Corporate Headquarters & Mixed-Use Office Complex" },
    { k: "Floor", v: "1 Underground levels + Ground Floor + Mezzanine + 11 Floors" },
    { k: "Built Area", v: "Approx. 38,500 m²" },
    { k: "Design Team", v: "Nestory" },
    { k: "Status", v: "Completed" },
  ],
  briefTitle: ["From Brief", "To Handover"],
  brief:
    "Meridian Group approached us with the vision of creating Meridian Tower, a contemporary commercial landmark that would reflect the ambition and identity of the group. From the beginning, they placed their trust in our team, giving us the opportunity to take full responsibility for the project and shape it from the ground up.",

  drawings: {
    floorPlan: { label: "Floor Plan", src: null },
    elevations: [
      { label: "Front Elevation", variant: "front", src: null },
      { label: "Rear Elevation", variant: "rear", src: null },
    ],
    section: { label: "Side Elevation", src: null },
  },

  gallery: [
    { src: unsplash("photo-1486718448742-163732cd1544"), alt: "Facade detail with cantilevered glass volumes" },
    { src: unsplash("photo-1486406146926-c627a92ad1ab"), alt: "The tower seen from the plaza" },
  ],

  interior: {
    title: ["Interior", "Design"],
    text:
      "The interior of Meridian Tower extends the architecture inside — refined, open, and considered. Material, light, circulation, and workplace planning come together to create calm, efficient, and connected spaces.",
    photos: [
      { src: unsplash("photo-1618221195710-dd6b41faaea6"), alt: "Dining area with pendant lights" },
      { src: unsplash("photo-1600607687939-ce8a6c25118c"), alt: "Lounge with arc lamp and sofa" },
      { src: unsplash("photo-1600585154340-be6161a56a0c"), alt: "Kitchen with island and chairs" },
      { src: unsplash("photo-1497366216548-37526070297c"), alt: "Open workspace" },
      { src: unsplash("photo-1545324418-cc1a3fa10c00"), alt: "Meeting room" },
      { src: unsplash("photo-1503387762-592deb58ef4e"), alt: "Reception" },
    ],
  },

  more: [
    { title: "The Wave Forum", place: "Copenhagen, Denmark", year: 2025, img: unsplash("photo-1431576901776-e539bd916ba2") },
    { title: "The Arc Pavilion", place: "Frankfurt, Germany", year: 2026, img: unsplash("photo-1486718448742-163732cd1544") },
    { title: "The Meridian House", place: "Austin, USA", year: 2026, img: unsplash("photo-1600585154340-be6161a56a0c") },
    { title: "The Coastal Residence", place: "San Diego, USA", year: 2026, img: unsplash("photo-1618221195710-dd6b41faaea6") },
    { title: "The White Atrium", place: "Zurich, Switzerland", year: 2025, img: unsplash("photo-1600607687939-ce8a6c25118c") },
  ],
};

const SPANS = ["lg:col-span-6", "lg:col-span-6", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

/* ============================ DRAWINGS ============================ */
const RED = "#D9363E";
const grid = { stroke: RED, strokeWidth: 0.6, pathLength: 1, style: { strokeDasharray: 1 }, "data-grid": true };

const Bubble = ({ x, y, t }) => (
  <g>
    <circle cx={x} cy={y} r="5" fill="#fff" stroke={RED} strokeWidth=".7" />
    <text x={x} y={y + 1.8} textAnchor="middle" fontSize="5" fill={RED} style={sans}>{t}</text>
  </g>
);

function FloorPlanArt() {
  const xs = [85, 125, 160, 235, 290, 345, 395];
  const ys = [48, 90, 130, 178, 222, 265];
  const desks = [];
  const region = (x0, y0, cols, rows, dx = 14, dy = 12) => {
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++)
      desks.push(<rect key={`${x0}-${y0}-${c}-${r}`} x={x0 + c * dx} y={y0 + r * dy} width="9" height="5" rx="1" />);
  };
  region(130, 62, 5, 5); region(130, 218, 6, 4); region(236, 104, 3, 2);
  region(336, 72, 4, 4); region(336, 150, 4, 3); region(240, 210, 2, 3);
  return (
    <svg viewBox="0 0 520 350" className="h-full w-full" role="img" aria-label="Floor plan drawing">
      {xs.map((x, i) => (
        <g key={x}>
          <line x1={x} y1="30" x2={x} y2="325" {...grid} />
          <Bubble x={x} y="24" t={i + 1} />
          <Bubble x={x} y="332" t={i + 1} />
        </g>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <line x1="55" y1={y} x2="470" y2={y} {...grid} />
          <Bubble x="48" y={y} t={"ABCDEF"[i]} />
          <Bubble x="477" y={y} t={"ABCDEF"[i]} />
        </g>
      ))}
      <g data-art>
        <path d="M120 45H225V95H300V50H395V215H340V265H225V295H120Z" fill="#fff" stroke="#222" strokeWidth="3.6" />
        <path d="M128 53H217V103H308V58H387V207H332V257H217V287H128Z" fill="none" stroke="#555" strokeWidth=".8" />
        <g fill="none" stroke="#888" strokeWidth=".4">{desks}</g>
        {[[155, 135, 28, 28], [155, 186, 28, 28], [268, 215, 44, 44], [305, 128, 30, 40], [168, 252, 40, 24]].map(([x, y, w, h]) => (
          <g key={`${x}${y}`} fill="#fff" stroke="#222" strokeWidth="2">
            <rect x={x} y={y} width={w} height={h} />
            <path d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} strokeWidth=".6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function ElevationArt({ variant = "front" }) {
  const id = `mull-${variant}`;
  const masses =
    variant === "front"
      ? [[55, 80, 55, 90], [108, 45, 68, 125], [172, 62, 58, 108], [205, 92, 36, 78], [30, 110, 30, 60]]
      : [[70, 100, 40, 70], [108, 70, 52, 100], [155, 28, 60, 142], [212, 90, 42, 80], [40, 120, 34, 50]];
  const slabs = variant === "front" ? [[70, 102, 70, 9], [168, 138, 70, 10], [40, 138, 40, 8]] : [[40, 128, 60, 8], [200, 108, 55, 9]];
  const levels = Array.from({ length: 11 }, (_, i) => 56 + i * 12);
  const cols = variant === "front" ? [32, 56, 80, 104, 128, 152, 176, 200, 224] : [40, 70, 100, 130, 160, 190, 220, 250];
  return (
    <svg viewBox="0 0 300 210" className="h-full w-full" role="img" aria-label={`${variant} elevation drawing`}>
      <defs>
        <pattern id={id} width="3.4" height="10" patternUnits="userSpaceOnUse">
          <rect width="3.4" height="10" fill="#7aa4c8" />
          <line x1="0" y1="0" x2="0" y2="10" stroke="#27496b" strokeWidth=".9" />
        </pattern>
      </defs>
      {cols.map((x, i) => (
        <g key={x}>
          <line x1={x} y1="28" x2={x} y2="185" {...grid} />
          <Bubble x={x} y="22" t={i + 1} />
        </g>
      ))}
      {levels.map((y) => (
        <g key={y}>
          <line x1="248" y1={y} x2="262" y2={y} {...grid} />
          <path d={`M262 ${y}l3-1.5v3Z`} fill={RED} />
          <rect x="268" y={y - 1} width="14" height="2" fill="#888" opacity=".6" />
        </g>
      ))}
      <g data-art>
        <rect x="28" y="170" width="224" height="22" fill="#d9d4cb" stroke="#333" strokeWidth=".8" />
        <rect x="45" y="176" width="150" height="12" fill="#c7d6e2" stroke="#333" strokeWidth=".6" />
        {masses.map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke="#1f3a55" strokeWidth=".8" />
        ))}
        {slabs.map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="#f4f4f2" stroke="#333" strokeWidth=".8" />
        ))}
      </g>
    </svg>
  );
}

function SectionArt() {
  const xs = [140, 182, 218, 258, 295, 330, 365];
  const ys = [135, 163, 193, 223, 252, 280, 297];
  return (
    <svg viewBox="0 0 520 330" className="h-full w-full" role="img" aria-label="Side elevation drawing">
      {xs.map((x, i) => (
        <g key={x}>
          <line x1={x} y1="42" x2={x} y2="305" {...grid} />
          <Bubble x={x} y="36" t={i + 1} />
        </g>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <line x1="125" y1={y} x2="400" y2={y} {...grid} />
          <Bubble x="115" y={y} t={"GFEDCBA"[i]} />
        </g>
      ))}
      <g data-art fill="#fff" stroke="#111" strokeWidth="1.1">
        <rect x="140" y="152" width="96" height="42" />
        <rect x="140" y="199" width="96" height="46" />
        <rect x="140" y="250" width="96" height="46" />
        <rect x="150" y="146" width="92" height="8" />
        <rect x="246" y="118" width="22" height="9" fill="#9b2a2f" />
        <rect x="246" y="128" width="95" height="168" />
        <rect x="341" y="168" width="40" height="40" />
        <rect x="341" y="248" width="38" height="48" />
        <rect x="200" y="282" width="120" height="14" />
        <g stroke="#555" strokeWidth=".5">
          {Array.from({ length: 22 }, (_, i) => <line key={i} x1={250 + i * 4.2} y1="128" x2={250 + i * 4.2} y2="296" />)}
          {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="140" y1={158 + i * 22} x2="236" y2={158 + i * 22} />)}
        </g>
        <rect x="318" y="276" width="26" height="20" />
      </g>
    </svg>
  );
}

/* a drawing: the real image if `src`, else the generated SVG placeholder */
const Drawing = ({ kind, src, label, variant }) =>
  src ? (
    <img src={src} alt={label} loading="lazy" className="h-full w-full object-contain" />
  ) : kind === "plan" ? (
    <FloorPlanArt />
  ) : kind === "section" ? (
    <SectionArt />
  ) : (
    <ElevationArt variant={variant} />
  );

const DrawPanel = ({ label, kind, src, variant, className = "", artClass = "" }) => (
  <figure data-dr className={`relative bg-[#FAFAFA] ${className}`}>
    <figcaption data-dr-label className="absolute left-5 top-5 z-10 flex items-center gap-2 text-[15px] text-neutral-900 sm:left-8 lg:left-[5%] lg:top-[7%] lg:text-[clamp(13px,1.4vw,20px)]" style={serif}>
      <span aria-hidden>•</span> {label}
    </figcaption>
    <div data-dr-art className={`absolute ${artClass}`}>
      <Drawing kind={kind} src={src} label={label} variant={variant} />
    </div>
  </figure>
);

/* ============================ TEXTURES ============================ */
function Halftone({ className = "" }) {
  const mask = "radial-gradient(ellipse 60% 150% at var(--mx, 60%) var(--my, 50%), #000 0%, rgba(0,0,0,.3) 70%, rgba(0,0,0,.75) 100%)";
  const dots = { backgroundImage: "radial-gradient(circle, #151515 30%, transparent 35%)", backgroundSize: "6px 6px", WebkitMaskImage: mask, maskImage: mask };
  const hatch = {
    backgroundImage: "repeating-linear-gradient(45deg, #222 0 1px, transparent 1px 6px), repeating-linear-gradient(-45deg, #222 0 1px, transparent 1px 6px)",
    WebkitMaskImage: mask, maskImage: mask,
  };
  return (
    <div data-pd-halftone className={`relative overflow-hidden bg-white ${className}`} aria-hidden>
      <div className="absolute inset-0" style={dots} />
      <div className="absolute inset-0 opacity-60" style={hatch} />
    </div>
  );
}

const Hatch = ({ className = "" }) => (
  <div
    data-pd-hatch
    aria-hidden
    className={`bg-[#FBF9F4] ${className}`}
    style={{ backgroundImage: "repeating-linear-gradient(135deg, #E8E1D2 0 1px, transparent 1px 7px)" }}
  />
);

const Arrow = ({ dir = "right", size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
    <path d={dir === "right" ? "M2 8h12M9.5 3.5 14 8l-4.5 4.5" : "M14 8H2M6.5 3.5 2 8l4.5 4.5"} />
  </svg>
);

/* ====================== INTERIOR DESIGN + CAROUSEL ====================== */
function Interior({ data }) {
  const track = useRef(null);
  const idxRef = useRef(0);
  const touchX = useRef(null);
  const [idx, setIdx] = useState(0);
  const [max, setMax] = useState(0);
  idxRef.current = idx;

  const measure = useCallback(() => {
    const t = track.current;
    const cardW = t.children[0].offsetWidth;
    const viewW = t.parentElement.offsetWidth;
    const maxX = Math.max(0, cardW * t.children.length - viewW);
    return { cardW, maxX, steps: Math.max(0, Math.ceil(maxX / cardW - 0.01)) };
  }, []);

  useLayoutEffect(() => {
    const onResize = () => {
      const { cardW, maxX, steps } = measure();
      setMax(steps);
      setIdx((i) => Math.min(i, steps));
      gsap.set(track.current, { x: -Math.min(idxRef.current * cardW, maxX) });
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure]);

  useLayoutEffect(() => {
    const { cardW, maxX } = measure();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track.current, { x: -Math.min(idx * cardW, maxX), duration: reduce ? 0 : 0.8, ease: "power3.inOut" });
  }, [idx, measure]);

  const go = (d) => setIdx((i) => Math.max(0, Math.min(max, i + d)));

  return (
    <section data-pd-interior aria-labelledby="pd-interior-title" className="mx-auto max-w-[1440px]">
      {/* header */}
      <div className="relative border-t border-dotted border-neutral-300">
        <div className="grid grid-cols-1 lg:h-[calc(min(100vw,1440px)*0.332)] lg:grid-cols-2">
          <div className="flex items-center px-5 py-14 sm:px-8 lg:px-[2.4%] lg:py-0">
            <h2 id="pd-interior-title" data-in-title className="text-[clamp(2.5rem,11vw,4.25rem)] leading-[1] tracking-[-0.02em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.0745)]" style={serif}>
              {data.title.map((l) => (
                <span key={l} className="block overflow-hidden pb-1"><span className="block">{l}</span></span>
              ))}
            </h2>
          </div>
          <div className="flex items-center border-t border-neutral-200 px-5 py-10 sm:px-8 lg:border-l lg:border-t-0 lg:px-[5.6%] lg:py-0">
            <p data-in-text className="max-w-[52ch] text-[13px] leading-[1.5] text-neutral-700 lg:max-w-[88%] lg:text-[clamp(11px,1.4vw,19px)]" style={sans}>
              {data.text}
            </p>
          </div>
        </div>

        {/* arrows, centred on the split line (desktop) */}
        <div className="flex justify-end border-t border-neutral-200 px-5 py-3 sm:px-8 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:justify-center lg:border-t-0 lg:p-0">
          <div data-in-text className="flex border border-b-0 border-neutral-200 bg-[#F7F7F7]">
            {["left", "right"].map((d, i) => {
              const off = d === "left" ? idx === 0 : idx >= max;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => go(d === "left" ? -1 : 1)}
                  disabled={off}
                  aria-label={d === "left" ? "Previous photos" : "Next photos"}
                  className={`group flex h-11 w-16 items-center justify-center text-neutral-900 transition-colors hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-35 lg:h-[calc(min(100vw,1440px)*0.05)] lg:w-[calc(min(100vw,1440px)*0.099)] ${i ? "border-l border-neutral-200" : ""}`}
                >
                  <span className={`transition-transform duration-300 ${d === "left" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                    <Arrow dir={d} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* photos */}
      <div
        className="overflow-hidden"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <ul ref={track} className="flex will-change-transform">
          {data.photos.map((p) => (
            <li key={p.src} data-in-photo className="w-[66.666%] shrink-0 pr-[3px] sm:w-1/2 lg:w-1/4">
              <div className="group aspect-[126/150] overflow-hidden bg-neutral-200">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ================================ PAGE ================================ */
export default function ProjectDetail({ project = PROJECT }) {
  const root = useRef(null);
  const d = project.drawings;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* 1) hero photo (explicit end values so clip-path actually animates) */
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo("[data-pd-frame]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power4.inOut", clearProps: "clipPath" })
          .from("[data-pd-img]", { scale: 1.25, duration: 1.8 }, 0);

        gsap.to("[data-pd-img]", {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: "[data-pd-frame]", start: "top top", end: "bottom top", scrub: true },
        });

        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pd-info]", start: "top 80%", once: true } })
          .from("[data-pd-kicker]", { autoAlpha: 0, y: 12, duration: 0.7 })
          .from("[data-pd-name] > span", { yPercent: 110, duration: 1, stagger: 0.1, ease: "power4.out" }, 0.1)
          .from("[data-pd-intro]", { autoAlpha: 0, y: 16, duration: 0.8 }, 0.35)
          .from("[data-pd-info] [data-pd-hatch]", { autoAlpha: 0, duration: 1 }, 0.1)
          .from("[data-pd-row]", { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.09 }, 0.3);

        /* 2) brief */
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pd-brief]", start: "top 75%", once: true } })
          .from("[data-pd-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" })
          .from("[data-pd-text]", { autoAlpha: 0, y: 18, duration: 0.9 }, 0.3)
          .fromTo("[data-pd-brief] [data-pd-halftone]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath" }, 0.2);

        /* 3) drawings: wipe in left to right, then the red grid draws itself */
        gsap.utils.toArray("[data-dr]").forEach((fig) => {
          const q = gsap.utils.selector(fig);
          gsap
            .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: fig, start: "top 80%", once: true } })
            .from(q("[data-dr-label]"), { autoAlpha: 0, x: -14, duration: 0.7 })
            .fromTo(q("[data-dr-art]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath" }, 0.1)
            .from(q("[data-grid]"), { strokeDashoffset: 1, duration: 1.6, stagger: 0.03, ease: "power2.inOut" }, 0.3);
        });

        /* 4) photo pair */
        gsap.utils.toArray("[data-pp]").forEach((el, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
            .fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, delay: i * 0.12, ease: "power4.inOut", clearProps: "clipPath" })
            .from(el.querySelector("img"), { scale: 1.2, duration: 1.6, ease: "power3.out" }, i * 0.12);
        });

        /* 5) interior */
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pd-interior]", start: "top 75%", once: true } })
          .from("[data-in-title] > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" })
          .from("[data-in-text]", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.3)
          .fromTo("[data-in-photo]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, stagger: 0.1, ease: "power4.inOut", clearProps: "clipPath" }, 0.4);

        /* 6) explore + more projects */
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pd-explore]", start: "top 90%", once: true } })
          .from("[data-ex-link]", { autoAlpha: 0, x: -16, duration: 0.8 })
          .from("[data-pd-explore] [data-pd-hatch]", { autoAlpha: 0, duration: 1 }, 0);
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pd-more]", start: "top 85%", once: true } })
          .from("[data-mc]", { autoAlpha: 0, y: 48, duration: 1, stagger: 0.12 });

        /* textures drift */
        gsap.fromTo("[data-pd-halftone]", { "--mx": "15%", "--my": "40%" },
          { "--mx": "85%", "--my": "65%", duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.fromTo("[data-pd-hatch]", { backgroundPosition: "0px 0px" },
          { backgroundPosition: "99px 0px", duration: 24, ease: "none", repeat: -1 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <article ref={root} className="w-full bg-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />

      {/* ============ 1. HERO + INFO ============ */}
      <section aria-label={project.title}>
        <div
          data-pd-frame
          className="mx-auto aspect-[4/3] w-full max-w-[1440px] overflow-hidden bg-neutral-200 lg:aspect-[603/437] lg:max-h-[88svh]"
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <img
            data-pd-img
            src={project.image}
            alt={project.imageAlt}
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
            className="h-[108%] w-full object-cover"
          />
        </div>

        <div data-pd-info className="mx-auto grid max-w-[1440px] grid-cols-1 border-b border-neutral-200 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 px-5 py-12 sm:px-8 lg:gap-[calc(min(100vw,1440px)*0.011)] lg:px-[3.6%] lg:py-[calc(min(100vw,1440px)*0.05)]">
            <p data-pd-kicker className="text-[11px] uppercase text-neutral-600 lg:text-[clamp(10px,1.1vw,15px)]" style={mono}>
              Project/
            </p>
            <h1
              data-pd-name
              className="text-[clamp(2rem,9vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.035em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.036)]"
              style={sans}
            >
              {project.title.split(" ").map((w, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                  <span className="inline-block">{w}</span>
                </span>
              ))}
            </h1>
            <p data-pd-intro className="max-w-[46ch] text-[13px] leading-[1.45] text-neutral-500 lg:max-w-[62%] lg:text-[clamp(12px,1.15vw,17px)]" style={sans}>
              {project.intro}
            </p>
          </div>

          <div className="border-t border-neutral-200 lg:border-l lg:border-t-0">
            <Hatch className="h-14 lg:h-[calc(min(100vw,1440px)*0.106)]" />
            <dl className="border-t border-neutral-200">
              {project.specs.map((s) => (
                <div
                  key={s.k}
                  data-pd-row
                  className="grid grid-cols-[110px_1fr] items-center gap-4 border-b border-neutral-200 px-5 py-4 last:border-b-0 sm:px-8 lg:grid-cols-[47%_1fr] lg:gap-0 lg:px-0 lg:py-[calc(min(100vw,1440px)*0.0165)]"
                >
                  <dt className="flex items-center gap-2 text-[10px] uppercase text-neutral-600 lg:pl-[10%] lg:text-[clamp(9px,0.95vw,13px)]" style={mono}>
                    <span className="h-[4px] w-[4px] shrink-0 bg-neutral-600" aria-hidden /> {s.k}
                  </dt>
                  <dd className="text-[13px] leading-snug text-neutral-900 lg:pr-[6%] lg:text-[clamp(12px,1.15vw,17px)]" style={sans}>
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ============ 2. FROM BRIEF TO HANDOVER ============ */}
      <section data-pd-brief aria-labelledby="pd-brief-title" className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:min-h-[calc(min(100vw,1440px)*0.3225)] lg:grid-cols-2">
          <div className="flex items-center px-5 py-14 sm:px-8 lg:px-[2.75%] lg:py-0">
            <h2
              id="pd-brief-title"
              data-pd-title
              className="text-[clamp(2.5rem,11vw,4.25rem)] leading-[1] tracking-[-0.02em] text-neutral-950 lg:text-[calc(min(100vw,1440px)*0.0625)]"
              style={serif}
            >
              {project.briefTitle.map((line) => (
                <span key={line} className="block overflow-hidden pb-1"><span className="block">{line}</span></span>
              ))}
            </h2>
          </div>
          <div className="flex items-center border-t border-neutral-200 px-5 py-10 sm:px-8 lg:border-l lg:border-t-0 lg:px-[3.2%] lg:py-0">
            <p data-pd-text className="max-w-[60ch] text-[13px] leading-[1.55] text-neutral-500 lg:max-w-[82%] lg:text-[clamp(12px,1.15vw,17px)]" style={sans}>
              {project.brief}
            </p>
          </div>
        </div>
        <Halftone className="h-20 border-t border-neutral-200 lg:h-[calc(min(100vw,1440px)*0.106)]" />
      </section>

      {/* ============ 3. DRAWINGS ============ */}
      <section aria-label="Drawings" className="mx-auto max-w-[1440px] border-t border-neutral-200">
        <DrawPanel
          label={d.floorPlan.label} kind="plan" src={d.floorPlan.src}
          className="aspect-[4/3] border-b border-neutral-200 sm:aspect-[519/385]"
          artClass="inset-x-[3%] bottom-[4%] top-[14%] sm:inset-x-[8%] sm:bottom-[3%] sm:top-[12%]"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {d.elevations.map((e, i) => (
            <DrawPanel
              key={e.label}
              label={e.label} kind="elevation" variant={e.variant} src={e.src}
              className={`aspect-[4/3] border-b border-neutral-200 sm:aspect-[259/250] ${i === 0 ? "sm:border-r" : ""}`}
              artClass="inset-x-[6%] bottom-[8%] top-[28%]"
            />
          ))}
        </div>
        <DrawPanel
          label={d.section.label} kind="section" src={d.section.src}
          className="aspect-[4/3] sm:aspect-[509/375]"
          artClass="inset-x-[3%] bottom-[3%] top-[14%] sm:inset-x-[10%] sm:top-[12%]"
        />
      </section>

      {/* ============ 4. PHOTO PAIR + HATCH ============ */}
      <section aria-label="Photographs" className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-[3px] bg-white sm:grid-cols-2">
          {project.gallery.map((g) => (
            <div key={g.src} data-pp className="aspect-[248/255] overflow-hidden bg-neutral-200">
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
        <Hatch className="h-14 lg:h-[calc(min(100vw,1440px)*0.108)]" />
      </section>

      {/* ============ 5. INTERIOR DESIGN ============ */}
      <Interior data={project.interior} />

      {/* ============ 6. EXPLORE + MORE PROJECTS ============ */}
      <section aria-label="More projects" className="mx-auto max-w-[1440px]">
        <div data-pd-explore className="grid grid-cols-1 lg:h-[calc(min(100vw,1440px)*0.132)] lg:grid-cols-2">
          <div className="flex items-center px-5 py-8 sm:px-8 lg:px-[1.4%] lg:py-0">
            <a
              data-ex-link
              href="#projects"
              className="group flex items-center gap-2 text-[11px] uppercase text-neutral-800 lg:text-[clamp(9px,1.05vw,14px)]"
              style={mono}
            >
              <span className="h-[5px] w-[5px] bg-neutral-800" aria-hidden />
              <span className="relative">
                Explore More Projects
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-neutral-900 transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
            </a>
          </div>
          <Hatch className="h-14 lg:h-auto" />
        </div>

        <div data-pd-more className="mt-[3px] grid grid-cols-1 gap-[4px] sm:grid-cols-2 lg:grid-cols-12">
          {project.more.map((m, i) => (
            <a
              key={m.title}
              href="#projects"
              data-mc
              aria-label={`${m.title}, ${m.place}`}
              className={`group relative block aspect-square overflow-hidden bg-neutral-300 ${SPANS[i % SPANS.length]}`}
            >
              <img
                src={m.img}
                alt={`${m.title} in ${m.place}`}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white sm:bottom-5 sm:left-5" style={sans}>
                <p className="text-[16px] font-bold leading-tight lg:text-[clamp(14px,1.45vw,20px)]">{m.title}</p>
                <p className="mt-0.5 text-[12px] text-white/85 lg:text-[clamp(11px,1.1vw,15px)]">{m.place} / {m.year}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}