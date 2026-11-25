import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Nestory About section (responsive)
 * npm i gsap
 * Tailwind v3/v4. Fonts: Instrument Serif, Space Mono, Inter Tight (same as the hero).
 *
 * lg+  : 4-column bento grid that scales with viewport width (matches the design)
 * <lg  : 2-column stacked layout
 */

const mono = { fontFamily: "'Space Mono', ui-monospace, monospace" };
const serif = { fontFamily: "'Instrument Serif', Georgia, serif" };
const sans = { fontFamily: "'Inter Tight', system-ui, sans-serif" };

const INTRO =
  "is a Lisbon-based architecture and interior design studio, founded in 2002. We design, build, renovate, and furnish spaces ourselves. One team, start to finish. So nothing gets lost in the handoff between people.";

/* ---------- halftone texture (CSS dots + animated mask) ---------- */
function Halftone({ className = "", flip = false }) {
  const mask = (x, y) =>
    `radial-gradient(ellipse 55% 140% at ${x} ${y}, #000 0%, rgba(0,0,0,.25) 65%, rgba(0,0,0,.7) 100%)`;
  const layer = (size, dot, rotate) => ({
    backgroundImage: `radial-gradient(circle, #151515 ${dot}%, transparent ${dot + 4}%)`,
    backgroundSize: `${size}px ${size}px`,
    transform: rotate ? "rotate(45deg) scale(1.6)" : undefined,
    WebkitMaskImage: mask("var(--mx, 30%)", "var(--my, 50%)"),
    maskImage: mask("var(--mx, 30%)", "var(--my, 50%)"),
  });
  return (
    <div data-halftone data-flip={flip ? 1 : 0} className={`relative overflow-hidden bg-white ${className}`} aria-hidden>
      <div className="absolute inset-0" style={layer(6, 30, false)} />
      <div className="absolute inset-0 opacity-70 mix-blend-multiply" style={layer(9, 22, true)} />
    </div>
  );
}

/* ---------- award artwork ---------- */
function Medal() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="gold" cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#F6E3A0" />
          <stop offset=".55" stopColor="#C9A24A" />
          <stop offset="1" stopColor="#876520" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="57" fill="url(#gold)" />
      <circle cx="60" cy="60" r="51" fill="none" stroke="#6E5118" strokeOpacity=".45" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#FFF3C4" strokeOpacity=".35" strokeDasharray="1.5 3" />
      <path
        d="M38 92c2-12 8-16 12-19-4-3-7-8-6-15 1-9 8-17 17-17 8 0 14 6 14 14 0 4-2 7-3 9 3 3 6 6 7 12 1 5 0 10-1 16H38Z"
        fill="#9A7628" fillOpacity=".75"
      />
      <path d="M52 44c4-4 11-4 15 0" fill="none" stroke="#F6E3A0" strokeOpacity=".6" strokeWidth="1.5" />
    </svg>
  );
}

function Laurel() {
  const leaves = [];
  for (let side = 0; side < 2; side++)
    for (let i = 0; i < 10; i++) {
      const th = 105 + (i / 9) * 140;
      const r = (th * Math.PI) / 180;
      let x = 60 + 44 * Math.cos(r);
      const y = 60 + 44 * Math.sin(r);
      let rot = th;
      if (side) { x = 120 - x; rot = -th; }
      leaves.push(<ellipse key={`${side}-${i}`} cx={x} cy={y} rx="3.6" ry="8.5" transform={`rotate(${rot} ${x} ${y})`} />);
    }
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <g fill="#8C1D2F">{leaves}</g>
      <g fill="#8C1D2F">
        {[42, 60, 78].map((x, i) => (
          <path key={x} transform={`translate(${x} ${i === 1 ? 44 : 49})`} d="m0-6 1.8 3.8 4.2.6-3 3 .7 4.2L0 3.6-3.7 5.6l.7-4.2-3-3 4.2-.6Z" />
        ))}
      </g>
      <text x="60" y="73" textAnchor="middle" fontSize="15" fontWeight="700" fill="#8C1D2F" style={sans}>
        2021
      </text>
    </svg>
  );
}

/* ---------- small helpers ---------- */
const Words = ({ text }) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom">
      <span data-word className="inline-block">{w}&nbsp;</span>
    </span>
  ));

const Cell = ({ className = "", children, ...p }) => (
  <div data-cell className={`relative bg-white ${className}`} {...p}>{children}</div>
);

/* ---------- trusted partners (placeholder marks: swap `mark` for <img src="..." alt="..." />) ---------- */
const PARTNERS = [
  { name: "Partner 01", mark: <g><path d="M6 30 15 10h16l-4 8h-8l-2 5h9l-3 7Z" /><path d="M36 30 45 10h12l-9 20Z" /><path d="M50 30l5-10h5l-5 10Z" /></g> },
  { name: "Partner 02", mark: <text x="32" y="29" textAnchor="middle" fontSize="24" fontWeight="800" fontStyle="italic" style={{ fontFamily: "system-ui, sans-serif" }}>标识</text> },
  { name: "Partner 03", mark: <path d="M18 8h10l8 12V8h10v24H36L26 18v14H18Z" /> },
  { name: "Partner 04", mark: <g><rect x="6" y="8" width="26" height="24" rx="6" /><circle cx="45" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="4" /><circle cx="43" cy="20" r="4" /></g> },
  { name: "Partner 05", mark: <path d="M14 30c6-2 9-8 10-14 1-6 8-6 8-1 0 6-8 7-8 12 0 4 6 4 14 1" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /> },
  { name: "Partner 06", mark: <g><path d="M8 12h14v18H8Zm18 0h6v6h-6Z" /><path d="M34 12h18l-2 6H40v6h8l-2 6H34Z" /></g> },
  { name: "Partner 07", mark: <g><circle cx="26" cy="14" r="7" /><circle cx="38" cy="14" r="7" /><circle cx="26" cy="26" r="7" /><path d="M31 21h14a6 6 0 0 1 0 12H31Z" /></g> },
  { name: "Partner 08", mark: <g><path d="M32 6 46 11v10c0 8-6 13-14 15C24 34 18 29 18 21V11Z" /><path d="M32 13 39 16v5c0 4-3 7-7 8-4-1-7-4-7-8v-5Z" fill="#fff" /></g> },
  { name: "Partner 09", mark: <g><circle cx="32" cy="20" r="14" /><path d="M32 9 36 20 32 31 28 20Z" fill="#fff" /><path d="M21 20 32 16 43 20 32 24Z" fill="#fff" opacity=".6" /></g> },
  { name: "Partner 10", mark: <path d="M16 28c-9 0-9-16 0-16 8 0 12 16 20 16 9 0 9-16 0-16-8 0-12 16-20 16Zm14 0c8 0 12-16 20-16 9 0 9 16 0 16-8 0-12-16-20-16Z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" transform="translate(-2 0) scale(.95 1)" /> },
  { name: "Partner 11", mark: <g><circle cx="32" cy="20" r="14" /><path d="M23 24c6 0 9-8 18-4M23 17c6-4 12 0 18-1" fill="none" stroke="#fff" strokeWidth="3" /></g> },
  { name: "Partner 12", mark: <g><path d="M10 32 20 8h8L18 32Z" /><path d="M24 32 34 8h8L32 32Z" /><path d="M38 32 48 8h8L46 32Z" /></g> },
];

export default function NestoryAbout() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // grid cells + words + fills reveal once the section scrolls into view
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
        tl.from("[data-cell]", { autoAlpha: 0, y: 28, duration: 0.8, stagger: { each: 0.06, from: "start" } })
          .from("[data-fill]", { scaleY: 0, transformOrigin: "bottom", duration: 0.9, stagger: 0.12, ease: "power4.inOut" }, 0.2)
          .from("[data-word]", { yPercent: 110, duration: 0.9, stagger: 0.025, ease: "power4.out" }, 0.4)
          .from("[data-panel-text]", { autoAlpha: 0, y: 16, duration: 0.7, stagger: 0.1 }, 0.9)
          .from("[data-art]", { scale: 0.7, rotate: -12, autoAlpha: 0, duration: 1, stagger: 0.15, ease: "back.out(1.6)" }, 0.7);

        // trusted partners: cells wipe in, logos settle from blur
        const pt = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: "[data-partners]", start: "top 80%", once: true },
        });
        // NOTE: clip-path must be tweened with an explicit end value (fromTo); a plain .from()
        // can't interpolate inset(...) -> "none", which left the cells clipped (invisible).
        pt.fromTo("[data-pcell]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, stagger: 0.05, ease: "power4.inOut", clearProps: "clipPath" })
          .fromTo("[data-plogo]", { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.05, clearProps: "opacity,visibility,transform" }, 0.25);

        // count-up numbers
        root.current.querySelectorAll("[data-count]").forEach((el) => {
          const end = +el.dataset.count;
          const o = { v: 0 };
          el.textContent = "0+";
          gsap.to(o, {
            v: end, duration: 1.8, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
            onUpdate: () => (el.textContent = Math.round(o.v) + "+"),
          });
        });

        // slow drift of the halftone texture
        root.current.querySelectorAll("[data-halftone]").forEach((el, i) => {
          const f = +el.dataset.flip;
          gsap.fromTo(el, { "--mx": f ? "80%" : "20%", "--my": "40%" },
            { "--mx": f ? "20%" : "80%", "--my": "70%", duration: 7 + i * 2, ease: "sine.inOut", repeat: -1, yoyo: true });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="w-full bg-white" style={{ "--u": "calc(min(100vw, 1440px) / 785)" }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Instrument+Serif&family=Space+Mono&display=swap"
      />
      <div
        className="mx-auto grid max-w-[1440px] grid-cols-2 gap-px bg-neutral-200 lg:grid-cols-4
          lg:grid-rows-[calc(var(--u)*84)_calc(var(--u)*46)_calc(var(--u)*133)_calc(var(--u)*157)_calc(var(--u)*86)_calc(var(--u)*202)_calc(var(--u)*82)]"
      >
        {/* label */}
        <Cell className="col-span-2 flex h-[72px] items-center px-5 lg:col-start-1 lg:row-start-1 lg:h-auto lg:px-[calc(var(--u)*12)]">
          <span className="flex items-center gap-2 text-[12px] text-neutral-700" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-700" /> About Nestory
          </span>
        </Cell>

        {/* top halftone */}
        <Cell className="col-span-2 h-20 lg:col-start-3 lg:row-start-1 lg:h-auto">
          <Halftone className="h-full w-full" flip />
        </Cell>

        {/* intro */}
        <Cell className="col-span-2 px-5 py-8 lg:col-start-1 lg:row-span-4 lg:row-start-2 lg:p-[calc(var(--u)*12)]">
          <p className="text-[clamp(1.4rem,5vw,1.9rem)] uppercase leading-[1.28] text-neutral-500 lg:text-[calc(var(--u)*20)]" style={serif}>
            <span className="text-[1.15em] text-neutral-950"><Words text="Nestory" /></span>
            <Words text={INTRO} />
          </p>
        </Cell>

        {/* awards */}
        {[
          { label: "AIA Gold Medal", art: <Medal />, col: "lg:col-start-3" },
          { label: "Best Architect Award", art: <Laurel />, col: "lg:col-start-4" },
        ].map(({ label, art, col }) => (
          <div key={label} className="contents">
            <Cell className={`flex items-center justify-center px-3 py-3 lg:row-start-2 lg:py-0 ${col}`}>
              <span className="text-center text-[11px] text-neutral-600 lg:text-[calc(var(--u)*10)]" style={mono}>{label}</span>
            </Cell>
            <Cell className={`group flex h-36 items-center justify-center lg:row-start-3 lg:h-auto ${col}`}>
              <div data-art className="h-[62%] max-h-24 aspect-square transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105 lg:max-h-none lg:h-[calc(var(--u)*64)]">
                {art}
              </div>
            </Cell>
          </div>
        ))}

        {/* statement */}
        <Cell className="col-span-2 flex items-center px-5 py-8 lg:col-start-3 lg:row-start-4 lg:p-[calc(var(--u)*18)]">
          <p className="text-[12px] uppercase leading-[1.5] text-neutral-600 lg:text-[calc(var(--u)*11)]" style={mono}>
            We deliver architecture and construction services that transform ideas into refined spaces defined by quality, craftsmanship, and purpose.
          </p>
        </Cell>

        {/* 250+ (black) */}
        <Cell className="flex min-h-[170px] flex-col justify-between overflow-hidden p-4 text-white lg:col-start-3 lg:row-start-5 lg:min-h-0 lg:p-[calc(var(--u)*13)]">
          <div data-fill className="absolute inset-0 bg-black" />
          <span data-panel-text data-count="250" className="relative text-[44px] leading-none lg:text-[calc(var(--u)*36)]" style={serif}>250+</span>
          <span data-panel-text className="relative text-[12px] text-white/90 lg:text-[calc(var(--u)*10.5)]" style={sans}>Placement since 2002</span>
        </Cell>

        {/* 25+ (cream) */}
        <Cell className="flex min-h-[170px] flex-col justify-between overflow-hidden p-4 lg:col-start-4 lg:row-span-1 lg:row-start-6 lg:min-h-0 lg:p-[calc(var(--u)*13)]">
          <div data-fill className="absolute inset-0 bg-[#F7F4EE]" />
          <span data-panel-text data-count="25" className="relative text-[44px] leading-none text-neutral-900 lg:text-[calc(var(--u)*36)]" style={serif}>25+</span>
          <span data-panel-text className="relative max-w-[18ch] text-[12px] leading-snug text-neutral-700 lg:max-w-[22ch] lg:text-[calc(var(--u)*10.5)]" style={sans}>
            Years of experience across architecture &amp; construction.
          </span>
        </Cell>

        {/* peach */}
        <Cell className="col-span-2 flex min-h-[220px] flex-col justify-between overflow-hidden p-5 lg:col-start-1 lg:row-start-6 lg:min-h-0 lg:p-[calc(var(--u)*13)]">
          <div data-fill className="absolute inset-0 bg-[#FBDCCB]" />
          <span data-panel-text className="relative text-[clamp(2rem,8vw,2.75rem)] leading-none text-neutral-950 lg:text-[calc(var(--u)*36)]" style={serif}>
            500K–1M Sq. Ft.
          </span>
          <span data-panel-text className="relative self-end text-[12px] text-neutral-800 lg:text-[calc(var(--u)*10.5)]" style={sans}>
            Area Designed &amp; Delivered
          </span>
        </Cell>

        {/* empty grid cells (desktop only, keep the bento rhythm) */}
        <Cell className="hidden lg:col-start-4 lg:row-start-5 lg:block" />
        <Cell className="hidden lg:col-start-3 lg:row-start-6 lg:block" />

        {/* bottom halftone */}
        <Cell className="col-span-2 h-24 lg:col-span-4 lg:col-start-1 lg:row-start-7 lg:h-auto">
          <Halftone className="h-full w-full" />
        </Cell>
      </div>

      {/* TRUSTED PARTNERS */}
      <div data-partners className="mx-auto max-w-[1440px] border-t border-neutral-200">
        <div className="flex h-16 items-center px-5 lg:h-[calc(var(--u)*66)] lg:px-[calc(var(--u)*12)]">
          <span className="flex items-center gap-2 text-[12px] text-neutral-700" style={mono}>
            <span className="h-[6px] w-[6px] bg-neutral-700" /> Our trusted partners
          </span>
        </div>
        <div className="grid grid-cols-2 gap-px border-t border-neutral-200 bg-neutral-200 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map(({ name, mark }) => (
            <div
              key={name}
              data-pcell
              className="group flex h-24 items-center justify-center bg-white sm:h-28 lg:h-[calc(var(--u)*83)]"
            >
              {/* wrapper owns the CSS hover transform, the svg is animated by GSAP (no clash) */}
              <span className="block text-neutral-500 transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-neutral-900">
                <svg
                  data-plogo
                  viewBox="0 0 64 40"
                  role="img"
                  aria-label={name}
                  fill="currentColor"
                  className="h-9 w-14 lg:h-[calc(var(--u)*30)] lg:w-[calc(var(--u)*48)]"
                >
                  {mark}
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}