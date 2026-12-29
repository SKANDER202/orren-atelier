import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, X } from "lucide-react";
import { useRef, useState } from "react";
import { useMusignScroll } from "./useMusignScroll";

const EASE = [0.16, 1, 0.3, 1] as const;

type RoomMood = {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  rule: string;
  filter: string;
  swatch: string;
};

const MOODS: RoomMood[] = [
  {
    id: "concrete",
    code: "01",
    name: "Northern Concrete",
    subtitle: "Slate-teal wool bouclé · Diffused skylight gallery",
    bg: "#ECE9E2",
    surface: "#E2DED5",
    ink: "#141413",
    muted: "rgba(20,20,19,0.58)",
    rule: "rgba(20,20,19,0.14)",
    filter: "contrast(1.03) saturate(1.02) brightness(1)",
    swatch: "#385258",
  },
  {
    id: "chalk",
    code: "02",
    name: "Travertine Chalk",
    subtitle: "High-key daylight elevation · Limestone softness",
    bg: "#F3F1EC",
    surface: "#E8E5DE",
    ink: "#1A1918",
    muted: "rgba(26,25,24,0.54)",
    rule: "rgba(26,25,24,0.13)",
    filter: "brightness(1.07) contrast(0.96) saturate(0.82)",
    swatch: "#CFCAC0",
  },
  {
    id: "umber",
    code: "03",
    name: "Evening Smoked Oak",
    subtitle: "Late-afternoon tungsten warmth · Deep timber grain",
    bg: "#191715",
    surface: "#23201D",
    ink: "#F2EFE8",
    muted: "rgba(242,239,232,0.62)",
    rule: "rgba(242,239,232,0.16)",
    filter: "brightness(0.86) contrast(1.08) sepia(0.18) saturate(1.12)",
    swatch: "#4A3A2E",
  },
];

export default function App() {
  useMusignScroll();
  const { scrollYProgress: pageProgress } = useScroll();
  const progressScale = useSpring(pageProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -56]);

  const [moodId, setMoodId] = useState("concrete");
  const [metric, setMetric] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const [sent, setSent] = useState(false);

  const mood = MOODS.find((m) => m.id === moodId) ?? MOODS[0];

  const dims = metric
    ? { w: "740 mm", d: "820 mm", h: "790 mm", seat: "415 mm" }
    : { w: '29.1"', d: '32.3"', h: '31.1"', seat: '16.3"' };

  return (
    <div
      className="relative min-h-screen transition-colors duration-700"
      style={{ backgroundColor: mood.bg, color: mood.ink }}
    >
      <motion.div
        style={{ scaleX: progressScale }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#E8430E]"
      />
      <div className="monograph-grain pointer-events-none fixed inset-0 z-50 opacity-[0.025] mix-blend-multiply" />

      <header
        className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b px-6 backdrop-blur-md transition-colors duration-700 md:px-12"
        style={{
          borderColor: mood.rule,
          backgroundColor: `${mood.bg}CC`,
        }}
      >
        <a href="#top" className="font-mono text-[11px] tracking-[0.26em] uppercase">
          Atelier · 04
        </a>
        <nav
          className="hidden items-center gap-8 font-mono text-[11px] tracking-[0.18em] uppercase md:flex"
          style={{ color: mood.muted }}
        >
          <a href="#study" className="transition-opacity hover:opacity-100">
            Form
          </a>
          <a href="#atmosphere" className="transition-opacity hover:opacity-100">
            Finish
          </a>
          <a href="#dimensions" className="transition-opacity hover:opacity-100">
            Dimensions
          </a>
        </nav>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setDrawer(true);
          }}
          className="cursor-pointer border px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors hover:bg-[#E8430E] hover:border-[#E8430E] hover:text-[#F4F0E8]"
          style={{ borderColor: mood.rule }}
        >
          Trade Enquiry
        </button>
      </header>

      {/* HERO — Architectural cantilevered chair inside poured-concrete gallery pavilion */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex h-screen min-h-[680px] flex-col justify-between overflow-hidden"
      >
        <motion.div
          style={{ scale: imgScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src="/images/hero-chair.jpg"
            alt="Sculptural cantilevered bouclé wool lounge chair in a minimalist concrete pavilion"
            className="h-full w-full object-cover transition-[filter] duration-700"
            style={{ filter: mood.filter }}
          />
        </motion.div>

        {/* Subtle directional legibility wash keeping left editorial typography crisp */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] transition-opacity duration-700"
          style={{
            background:
              mood.id === "umber"
                ? "linear-gradient(90deg, rgba(25,23,21,0.88) 0%, rgba(25,23,21,0.42) 48%, rgba(25,23,21,0.08) 100%)"
                : "linear-gradient(90deg, rgba(236,233,226,0.92) 0%, rgba(236,233,226,0.52) 44%, rgba(236,233,226,0.0) 78%)",
          }}
        />

        <div className="relative z-10 h-20" />

        <motion.div
          style={{ y: copyY }}
          className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 md:px-12"
        >
          <div className="max-w-lg">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-mono text-[11px] tracking-[0.24em] uppercase"
              style={{ color: mood.muted }}
            >
              Collection IV · Solid Smoked Oak &amp; Bouclé
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="mt-5 font-sans text-[clamp(3.3rem,7.6vw,6.8rem)] leading-[0.88] font-semibold tracking-[-0.045em]"
            >
              Cantilever
              <span className="block font-serif font-normal italic text-[#E8430E]">
                No. 04
              </span>
            </motion.h1>
            <p
              className="mt-6 max-w-sm text-sm leading-relaxed md:text-base"
              style={{ color: mood.muted }}
            >
              Designed for quiet rooms where tension, grain, and natural
              northern skylight carry the entire silhouette.
            </p>
          </div>
        </motion.div>

        <div
          className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pb-8 font-mono text-[11px] tracking-[0.2em] uppercase md:px-12"
          style={{ color: mood.muted }}
        >
          <span>Hand-Built · Milan / Algiers</span>
          <a
            href="#study"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-100"
          >
            Read Monograph <ArrowDown size={13} />
          </a>
        </div>
      </section>

      {/* CHAPTER 01 — Editorial Narrative */}
      <section
        id="study"
        className="border-t px-6 py-28 md:px-12 md:py-36"
        style={{ borderColor: mood.rule }}
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
          <p
            className="font-mono text-[11px] tracking-[0.22em] uppercase lg:col-span-4"
            style={{ color: mood.muted }}
          >
            01 — Structural Equilibrium
          </p>
          <div className="lg:col-span-8">
            <h2 className="font-serif text-[clamp(2.3rem,4.8vw,4.3rem)] leading-[0.98] font-normal tracking-[-0.02em]">
              A single continuous steam-bent arc carrying weight{" "}
              <span className="italic">without visual effort.</span>
            </h2>
            <p
              className="mt-8 max-w-2xl text-base leading-relaxed md:text-lg"
              style={{ color: mood.muted }}
            >
              Every frame is laminated from twelve FSC-certified European oak
              veneers, hand-planed flush along the radius, and upholstered in
              high-density Italian virgin wool bouclé chosen to absorb harsh
              glare in concrete and limestone interiors.
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 02 — Daylight & Upholstery Grading Switcher */}
      <section
        id="atmosphere"
        className="border-t px-6 py-24 transition-colors duration-700 md:px-12 md:py-32"
        style={{ borderColor: mood.rule, backgroundColor: mood.surface }}
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p
              className="font-mono text-[11px] tracking-[0.22em] uppercase"
              style={{ color: mood.muted }}
            >
              02 — Light &amp; Material Study
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-none md:text-5xl">
              Gallery <span className="italic">atmosphere.</span>
            </h2>
            <div
              className="mt-8 divide-y border-y"
              style={{ borderColor: mood.rule }}
            >
              {MOODS.map((item) => {
                const selected = item.id === moodId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMoodId(item.id)}
                    aria-pressed={selected}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-opacity"
                    style={{
                      borderColor: mood.rule,
                      opacity: selected ? 1 : 0.62,
                    }}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-1 h-4 w-4 shrink-0 border"
                        style={{
                          backgroundColor: item.swatch,
                          borderColor: mood.rule,
                        }}
                      />
                      <div>
                        <span className="block font-mono text-[11px] tracking-[0.14em] uppercase">
                          {item.code} {item.name}
                        </span>
                        <span
                          className="mt-1 block text-xs"
                          style={{ color: mood.muted }}
                        >
                          {item.subtitle}
                        </span>
                      </div>
                    </div>
                    <span
                      className="h-1.5 w-1.5 shrink-0"
                      style={{
                        backgroundColor: selected ? "#E8430E" : "transparent",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="overflow-hidden border lg:col-span-8"
            style={{ borderColor: mood.rule }}
          >
            <img
              src="/images/hero-chair.jpg"
              alt={`Atelier Cantilever No. 04 in ${mood.name}`}
              className="aspect-[16/9] w-full object-cover transition-[filter] duration-700"
              style={{ filter: mood.filter }}
            />
          </div>
        </div>
      </section>

      {/* CHAPTER 03 — Orthographic Architectural Dimensions */}
      <section
        id="dimensions"
        className="border-t px-6 py-24 md:px-12 md:py-32"
        style={{ borderColor: mood.rule }}
      >
        <div className="mx-auto max-w-[1440px]">
          <div
            className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end"
            style={{ borderColor: mood.rule }}
          >
            <div>
              <p
                className="font-mono text-[11px] tracking-[0.22em] uppercase"
                style={{ color: mood.muted }}
              >
                03 — Architectural Specification
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-none md:text-5xl">
                Orthographic <span className="italic">elevation.</span>
              </h2>
            </div>
            <div className="inline-flex border" style={{ borderColor: mood.rule }}>
              <button
                type="button"
                onClick={() => setMetric(true)}
                className="cursor-pointer px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors"
                style={{
                  backgroundColor: metric ? mood.ink : "transparent",
                  color: metric ? mood.bg : mood.ink,
                }}
              >
                MM
              </button>
              <button
                type="button"
                onClick={() => setMetric(false)}
                className="cursor-pointer px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors"
                style={{
                  backgroundColor: !metric ? mood.ink : "transparent",
                  color: !metric ? mood.bg : mood.ink,
                }}
              >
                IN
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div
              className="flex items-center justify-center border p-10 lg:col-span-7"
              style={{ borderColor: mood.rule }}
            >
              <svg viewBox="0 0 420 280" className="w-full max-w-md">
                {/* Cantilever side-section technical elevation */}
                <line x1="30" y1="230" x2="390" y2="230" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
                <path
                  d="M115 230 L270 230 C282 230, 286 220, 284 206 L272 150 C268 134, 254 126, 232 126 L128 126 C108 126, 98 138, 98 156 L104 218"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M126 126 L236 126 C244 126, 250 132, 250 140 L250 158 L112 158 L112 140 C112 132, 118 126, 126 126 Z"
                  fill="#E8430E"
                  fillOpacity="0.14"
                  stroke="#E8430E"
                  strokeWidth="1.5"
                />
                <path
                  d="M254 148 L274 52 C276 42, 284 38, 294 40 L306 42 C314 44, 318 52, 316 62 L294 158 Z"
                  fill="#E8430E"
                  fillOpacity="0.14"
                  stroke="#E8430E"
                  strokeWidth="1.5"
                />
                {/* Dimension lines */}
                <line x1="98" y1="254" x2="318" y2="254" stroke="currentColor" strokeOpacity="0.45" />
                <text x="208" y="272" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  DEPTH — {dims.d}
                </text>
                <line x1="62" y1="40" x2="62" y2="230" stroke="currentColor" strokeOpacity="0.45" />
                <text x="52" y="138" textAnchor="end" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  {dims.h}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-5">
              <dl className="divide-y border-y" style={{ borderColor: mood.rule }}>
                {[
                  ["Overall Width", dims.w],
                  ["Overall Depth", dims.d],
                  ["Overall Height", dims.h],
                  ["Seat Height", dims.seat],
                  ["Timber", "Smoked European Oak, Oiled"],
                  ["Lead Time", "6–8 Weeks Made to Order"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 py-4"
                    style={{ borderColor: mood.rule }}
                  >
                    <dt
                      className="font-mono text-[11px] tracking-[0.16em] uppercase"
                      style={{ color: mood.muted }}
                    >
                      {label}
                    </dt>
                    <dd className="text-sm font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href="https://github.com/SKANDER202/orren-atelier"
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-3 px-7 py-4 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors hover:bg-[#E8430E] hover:text-[#F4F0E8]"
                style={{ backgroundColor: mood.ink, color: mood.bg }}
              >
                Inspect Repository <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="border-t px-6 py-8 md:px-12"
        style={{ borderColor: mood.rule, color: mood.muted }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 font-mono text-[11px] tracking-[0.16em] uppercase sm:flex-row">
          <span>© 2026 Orren Studio · Atelier Lounge No. 04</span>
          <a
            href="https://github.com/SKANDER202/orren-atelier"
            target="_blank"
            rel="noreferrer"
            className="transition-opacity hover:opacity-100"
          >
            Source · SKANDER202/orren-atelier
          </a>
        </div>
      </footer>

      {drawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#141413]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative flex h-full w-full max-w-md flex-col justify-between bg-[#ECE9E2] p-8 text-[#141413]">
            <div>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="Close drawer"
                className="absolute right-6 top-6 cursor-pointer opacity-60 hover:opacity-100"
              >
                <X size={18} />
              </button>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#E8430E] uppercase">
                Architect &amp; Trade Desk
              </p>
              <h3 className="mt-3 font-serif text-4xl">Request tear sheet.</h3>
              {sent ? (
                <div className="mt-8 border border-[#141413]/15 p-5 text-sm">
                  <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#E8430E] uppercase">
                    <Check size={14} /> Tear sheet prepared
                  </span>
                  <p className="mt-2 leading-relaxed text-[#141413]/72">
                    Standalone furniture showcase built by Orren Studio
                    (orrenstudio.cv).
                  </p>
                </div>
              ) : (
                <form
                  className="mt-8 space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <input
                    required
                    type="text"
                    placeholder="Practice or studio name"
                    className="w-full border-b border-[#141413]/25 bg-transparent py-2.5 text-sm focus:border-[#E8430E] focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work email"
                    className="w-full border-b border-[#141413]/25 bg-transparent py-2.5 text-sm focus:border-[#E8430E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full cursor-pointer bg-[#141413] py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#ECE9E2] uppercase transition-colors hover:bg-[#E8430E]"
                  >
                    Send Specification PDF
                  </button>
                </form>
              )}
            </div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#141413]/50 uppercase">
              Cantilever No. 04 · {mood.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
