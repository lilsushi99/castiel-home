import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Check, MousePointer2, User } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const GRASS_RELAX_IMAGE = "/src/assets/images/castiel_grass_relax_1798679346530.jpg";

const LOOP_MS = 12800;

interface CleanerEntry {
  name: string;
  area: string;
  photo: string;
}

const CLEANER_REEL: CleanerEntry[] = [
  { name: "Mary", area: "Ikeja", photo: "/src/assets/images/cleaner_mary.jpg" },
  { name: "James", area: "Lekki", photo: "/src/assets/images/cleaner_james.jpg" },
  { name: "Titi", area: "Oda Road, Akure", photo: "/src/assets/images/castiel_cleaner_portrait_one_1798725617591.jpg" },
  { name: "Lola", area: "Yaba", photo: "/src/assets/images/cleaner_sarah.jpg" },
  { name: "Dominion", area: "Surulere", photo: "/src/assets/images/cleaner_matthew.jpg" },
  { name: "Tammy", area: "Alagbado", photo: "/src/assets/images/castiel_cleaner_portrait_three_1798725617695.jpg" },
];

const FORM_PRESETS = [
  [
    { label: "Location", value: "Oda Road, Akure", start: 0.2, end: 0.9 },
    { label: "Home size", value: "2-bedroom flat", start: 0.95, end: 1.6 },
    { label: "Plan", value: "4× monthly recurring", start: 1.65, end: 2.25 },
    { label: "Phone", value: "0803 142 8890", start: 2.3, end: 2.9 },
  ],
  [
    { label: "Location", value: "Ikeja GRA, Lagos", start: 0.2, end: 0.9 },
    { label: "Home size", value: "3-bedroom duplex", start: 0.95, end: 1.6 },
    { label: "Plan", value: "5× monthly recurring", start: 1.65, end: 2.25 },
    { label: "Phone", value: "0812 550 2410", start: 2.3, end: 2.9 },
  ],
  [
    { label: "Location", value: "Yaba, Lagos", start: 0.2, end: 0.9 },
    { label: "Home size", value: "1-bedroom flat", start: 0.95, end: 1.6 },
    { label: "Plan", value: "Deep cleaning", start: 1.65, end: 2.25 },
    { label: "Phone", value: "0706 490 1123", start: 2.3, end: 2.9 },
  ],
];

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function easeInOutQuad(t: number) {
  const c = clamp01(t);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

function easeOutBack(t: number) {
  const c = clamp01(t);
  const c1 = 1.15;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function computeRowReel(
  t: number,
  startSec: number,
  stopSec: number,
  rowHeight: number,
  startIndex: number,
  targetIndex: number,
  extraCycles: number
) {
  const count = CLEANER_REEL.length;
  const startOffset = startIndex * rowHeight;
  const totalSteps =
    extraCycles * count + ((targetIndex - startIndex + count) % count || count);
  const endOffset = startOffset + totalSteps * rowHeight;

  if (t < startSec) {
    return { offset: startOffset, blur: 0, locked: false };
  }
  if (t >= stopSec + 0.24) {
    return { offset: endOffset, blur: 0, locked: true };
  }
  if (t >= stopSec) {
    const bt = clamp01((t - stopSec) / 0.24);
    const bounce = Math.sin(bt * Math.PI) * 3.5;
    return { offset: endOffset + bounce, blur: 0, locked: true };
  }
  const p = clamp01((t - startSec) / (stopSec - startSec));
  const eased = easeOutBack(p * 0.96 + 0.04 * Math.sin(p * Math.PI * 0.5));
  const speed = 1 - p;
  return {
    offset: startOffset + eased * (endOffset - startOffset),
    blur: speed > 0.22 ? Math.min(2.6, (speed - 0.22) * 3.8) : 0,
    locked: false,
  };
}

export function HowCastielWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const elapsedMsRef = useRef(0);
  const cycleRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setElapsedSec(0);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setElapsedSec(0);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const delta = Math.min(80, now - lastFrameRef.current);
      lastFrameRef.current = now;

      const nextMs = elapsedMsRef.current + delta;
      if (nextMs >= LOOP_MS) {
        cycleRef.current = (cycleRef.current + 1) % CLEANER_REEL.length;
        setCycleIndex(cycleRef.current);
      }
      elapsedMsRef.current = nextMs % LOOP_MS;
      setElapsedSec(elapsedMsRef.current / 1000);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [inView, reducedMotion]);

  const t = reducedMotion ? 0 : elapsedSec;
  const activeFormFields = FORM_PRESETS[cycleIndex % FORM_PRESETS.length];

  // Phase 1: Auto-filling form (0 - 3.9s)
  const cursorVisible = !reducedMotion && t >= 2.7 && t <= 4.15;
  const cursorProgress = easeInOutQuad((t - 2.7) / 0.65);
  const buttonPressed = t >= 3.42 && t <= 3.74;
  const requestSent = t >= 3.74;

  // Phase 2: Directional sending-request indicator between Card 1 and Card 2 (3.85 - 5.05s)
  const sendingVisible = !reducedMotion && t >= 3.85 && t <= 5.05;
  const sendingProgress = easeInOutQuad((t - 3.85) / 1.05);

  // Card 2 starts as an EMPTY placeholder until request is sent and handoff completes
  const matchingStarted = t >= 5.0;
  const targetIdx = cycleIndex;
  const prevIdx = (targetIdx - 1 + CLEANER_REEL.length) % CLEANER_REEL.length;

  const photoRowH = 92;
  const nameRowH = 54;
  const areaRowH = 44;

  const photoReel = computeRowReel(t, 5.0, 6.65, photoRowH, prevIdx, targetIdx, 2);
  const nameReel = computeRowReel(t, 5.0, 7.35, nameRowH, prevIdx, targetIdx, 2);
  const areaReel = computeRowReel(t, 5.0, 8.05, areaRowH, prevIdx, targetIdx, 3);

  const allMatched = t >= 8.05;
  const extendedReel = [
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
    ...CLEANER_REEL,
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="how-we-work-heading"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <SectionHeader
          id="how-we-work-heading"
          tone="dark"
          heading="How we work"
          supportingText="Tell us what needs cleaning, we match you with a cleaner, and you get on with your day."
        />

        <div className="relative mt-12">
          {sendingVisible && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
              style={{
                left: `${29 + sendingProgress * 8}%`,
                top: "64%",
                opacity:
                  t < 4.02 ? (t - 3.85) / 0.17 : t > 4.88 ? (5.05 - t) / 0.17 : 1,
              }}
            >
              <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#dfe4ec] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0f1620] shadow-[0_10px_24px_-8px_rgba(15,22,32,0.28)]">
                <span className="h-2 w-2 rounded-full bg-[#2c46d1]" />
                <span>Sending request</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2c46d1]" />
              </div>
            </div>
          )}

          {sendingVisible && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 lg:hidden"
              style={{
                top: `${31.5 + sendingProgress * 3.5}%`,
                opacity:
                  t < 4.02 ? (t - 3.85) / 0.17 : t > 4.88 ? (5.05 - t) / 0.17 : 1,
              }}
            >
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#dfe4ec] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0f1620] shadow-[0_10px_24px_-8px_rgba(15,22,32,0.28)]">
                <span className="h-2 w-2 rounded-full bg-[#2c46d1]" />
                <span>Sending request</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#2c46d1]" />
              </div>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-3 lg:grid-rows-[auto_320px]">
            {/* CARD 1: Request a cleaner (blue-violet gradient & corner badge) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#2c46d1]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Request a cleaner
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  Tell us about your apartment and pick a plan.
                </p>
              </div>

              <div className="mesh-blue-violet mesh-grain flex h-[320px] items-center justify-center overflow-hidden p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative z-10 w-full max-w-[286px] select-none rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(24,33,108,0.3)] backdrop-blur-md"
                >
                  <div className="space-y-2">
                    {activeFormFields.map((field) => {
                      const ratio = reducedMotion
                        ? 1
                        : clamp01((t - field.start) / (field.end - field.start));
                      const shown = requestSent || reducedMotion
                        ? field.value
                        : field.value.slice(0, Math.round(field.value.length * ratio));
                      const activeField = !reducedMotion && t >= field.start && t < field.end;

                      return (
                        <div key={field.label}>
                          <div className="mb-0.5 text-[10.5px] font-medium text-[#646e7d]">
                            {field.label}
                          </div>
                          <div
                            className={`flex h-8 items-center rounded-lg border px-2.5 text-[12.5px] font-medium text-[#0f1620] ${
                              activeField
                                ? "border-[#5258f2] bg-[#f4f6ff]"
                                : "border-[#e3e7ee] bg-[#f8f9fb]"
                            }`}
                          >
                            <span className="truncate">{shown}</span>
                            {activeField && (
                              <span className="ml-0.5 inline-block h-3.5 w-[1.5px] bg-[#5258f2]" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="relative mt-3">
                    <div
                      className={`flex h-9 w-full items-center justify-center rounded-[9px] text-[12.5px] font-medium text-white transition-transform duration-100 ${
                        buttonPressed ? "translate-y-[1.5px] bg-[#1f34a2]" : "bg-[#2c46d1]"
                      }`}
                    >
                      {requestSent ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          Request sent
                        </span>
                      ) : (
                        "Send request"
                      )}
                    </div>

                    {cursorVisible && (
                      <div
                        className="absolute right-7 z-20"
                        style={{
                          top: `${-24 + cursorProgress * 32}px`,
                          transform: `translate(${20 - cursorProgress * 18}px, 0) scale(${
                            buttonPressed ? 0.88 : 1
                          })`,
                          opacity: t > 3.98 ? Math.max(0, (4.15 - t) / 0.17) : 1,
                        }}
                      >
                        <MousePointer2 className="h-5 w-5 fill-[#0f1620] text-white drop-shadow-sm" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 2: Get matched with a cleaner (SWAPPED to PINK gradient + PINK badge, starts EMPTY until request sent) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#ec4899]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Get matched with a cleaner
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  We pair you with someone near you.
                </p>
              </div>

              <div className="mesh-pink mesh-grain flex h-[320px] items-center justify-center overflow-hidden p-5">
                <div
                  className={`relative z-10 w-full max-w-[232px] rounded-[22px] p-[6px] transition-shadow duration-300 ${
                    allMatched
                      ? "shadow-[0_20px_44px_-12px_rgba(190,24,93,0.42),0_0_0_2px_rgba(255,255,255,0.92)]"
                      : "shadow-[0_20px_44px_-14px_rgba(15,22,32,0.3)]"
                  }`}
                  style={{
                    background:
                      "linear-gradient(160deg, #ffffff 0%, #f3e8ee 38%, #dec7d4 100%)",
                  }}
                  aria-label="Cleaner matching display"
                >
                  <div className="relative overflow-hidden rounded-[16px] border border-[#d6c2ce] bg-white shadow-[inset_0_3px_10px_rgba(15,22,32,0.1)]">
                    {/* Row 1: Blank avatar placeholder until request-sent trigger fires */}
                    <div
                      className="relative overflow-hidden border-b border-[#ece7eb] bg-[#f7f5f7]"
                      style={{ height: `${photoRowH}px` }}
                    >
                      {!matchingStarted ? (
                        <div className="flex h-full items-center justify-center">
                          <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-dashed border-[#d9c8d3] bg-white text-[#b8a1b0]">
                            <User className="h-8 w-8 stroke-[1.7]" aria-hidden="true" />
                          </div>
                        </div>
                      ) : (
                        <div
                          style={{
                            transform: `translateY(${-photoReel.offset}px)`,
                            filter: photoReel.blur > 0 ? `blur(${photoReel.blur}px)` : "none",
                          }}
                        >
                          {extendedReel.map((item, idx) => (
                            <div
                              key={`ph-${idx}`}
                              className="flex items-center justify-center"
                              style={{ height: `${photoRowH}px` }}
                            >
                              <img
                                src={item.photo}
                                alt={`${item.name}, cleaner in ${item.area}`}
                                width={74}
                                height={74}
                                referrerPolicy="no-referrer"
                                className="h-[74px] w-[74px] rounded-full object-cover object-top shadow-[0_4px_12px_rgba(15,22,32,0.14)] ring-2 ring-white"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Row 2: Blank name bar until matching begins */}
                    <div
                      className="relative overflow-hidden border-b border-[#ece7eb] bg-white"
                      style={{ height: `${nameRowH}px` }}
                    >
                      {!matchingStarted ? (
                        <div className="flex h-full items-center justify-center">
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-24 rounded bg-[#ece8ec]"
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            transform: `translateY(${-nameReel.offset}px)`,
                            filter: nameReel.blur > 0 ? `blur(${nameReel.blur}px)` : "none",
                          }}
                        >
                          {extendedReel.map((item, idx) => (
                            <div
                              key={`nm-${idx}`}
                              className="flex items-center justify-center px-3"
                              style={{ height: `${nameRowH}px` }}
                            >
                              <span className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                                {item.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Row 3: Blank location bar until matching begins */}
                    <div
                      className="relative overflow-hidden bg-[#faf8fa]"
                      style={{ height: `${areaRowH}px` }}
                    >
                      {!matchingStarted ? (
                        <div className="flex h-full items-center justify-center">
                          <span
                            aria-hidden="true"
                            className="h-3 w-16 rounded bg-[#ece8ec]"
                          />
                        </div>
                      ) : (
                        <div
                          style={{
                            transform: `translateY(${-areaReel.offset}px)`,
                            filter: areaReel.blur > 0 ? `blur(${areaReel.blur}px)` : "none",
                          }}
                        >
                          {extendedReel.map((item, idx) => (
                            <div
                              key={`loc-${idx}`}
                              className="flex items-center justify-center px-3"
                              style={{ height: `${areaRowH}px` }}
                            >
                              <span className="text-[13.5px] font-medium text-[#be185d]">
                                {item.area}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 3: Enjoy a cleaner home (SWAPPED to GREEN corner badge) */}
            <article className="grid overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.18)] lg:row-span-2 lg:grid-rows-subgrid">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5 sm:px-7 sm:pt-7">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#16a34a]"
                />
                <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Enjoy a cleaner home
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5462]">
                  You can go outside and touch grass.
                </p>
              </div>

              <div className="relative h-[320px] w-full overflow-hidden bg-[#dbe7cf]">
                <img
                  src={GRASS_RELAX_IMAGE}
                  alt="Smiling person relaxing outdoors on green grass"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
