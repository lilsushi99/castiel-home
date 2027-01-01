import React, { Component, useEffect, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { ArrowUpRight, Check, MapPin, ShieldCheck } from "lucide-react";
import { CASTIEL_CONFIG } from "../lib/config";
import { GridCrosshairFrame } from "../components/GridCrosshair";

interface ShaderErrorBoundaryState {
  hasError: boolean;
}

class ShaderErrorBoundary extends Component<
  { fallbackClass: string; children: React.ReactNode },
  ShaderErrorBoundaryState
> {
  state: ShaderErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ShaderErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className={`absolute inset-0 ${this.props.fallbackClass}`} />;
    }
    return this.props.children;
  }
}

function CardShaderBackdrop({
  colors,
  fallbackClass,
  speed,
}: {
  colors: string[];
  fallbackClass: string;
  speed: number;
}) {
  return (
    <div className={`absolute inset-0 ${fallbackClass}`} aria-hidden="true">
      <ShaderErrorBoundary fallbackClass={fallbackClass}>
        <MeshGradient
          colors={colors}
          distortion={0.72}
          swirl={0.2}
          grainMixer={0.16}
          grainOverlay={0.1}
          speed={speed}
          style={{ width: "100%", height: "100%" }}
        />
      </ShaderErrorBoundary>
    </div>
  );
}

function BookCallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={CASTIEL_CONFIG.contact.calendlyHref}
      target="_blank"
      rel="noreferrer"
      className={`castiel-btn inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap px-6 py-3 text-[15px] font-medium ${className}`}
    >
      Book a call
      <ArrowUpRight className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
    </a>
  );
}

function FourPointStar({
  className = "",
  fill = "#ffffff",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M14 2 C15.2 9.4 18.6 12.8 26 14 C18.6 15.2 15.2 18.6 14 26 C12.8 18.6 9.4 15.2 2 14 C9.4 12.8 12.8 9.4 14 2 Z"
        fill={fill}
        stroke="#0f1620"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PROBLEM_ITEMS = [
  "Missed visits & unverified contacts",
  "Inconsistent cleaning quality",
  "Irregular cleaner income",
];

function ProblemAnimatedPreview({ active }: { active: boolean }) {
  const [highlightIdx, setHighlightIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setHighlightIdx((prev) => (prev + 1) % PROBLEM_ITEMS.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="relative z-10 w-full max-w-[265px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(76,29,149,0.28)]">
      <div className="flex items-center justify-between text-[12px] font-semibold text-[#0f1620]">
        <span>Informal bookings</span>
        <span className="text-[11px] font-medium text-[#7c3aed]">Today</span>
      </div>
      <ul className="mt-3 space-y-2">
        {PROBLEM_ITEMS.map((item, idx) => {
          const isCurrent = idx === highlightIdx;
          return (
            <li
              key={item}
              className={`rounded-lg px-2.5 py-2 text-[12px] leading-snug transition-colors duration-300 ${
                isCurrent
                  ? "bg-[#e5dcff] font-medium text-[#0f1620]"
                  : "bg-[#f4f6fa] text-[#4a5462]"
              }`}
            >
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const BUILDING_PILLARS = ["NIN verification", "Recurring schedules", "Direct payouts"];

function BuildingAnimatedPreview({ active }: { active: boolean }) {
  const [doneCount, setDoneCount] = useState(BUILDING_PILLARS.length);

  useEffect(() => {
    if (!active) return;
    setDoneCount(1);
    const timer = window.setInterval(() => {
      setDoneCount((prev) => (prev >= BUILDING_PILLARS.length ? 1 : prev + 1));
    }, 1350);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="relative z-10 w-full max-w-[265px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(17,94,89,0.28)]">
      <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0f1620]">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#e6faf8] text-[#0f766e]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>Castiel operating loop</span>
      </div>
      <ul className="mt-3 space-y-2">
        {BUILDING_PILLARS.map((label, idx) => {
          const checked = idx < doneCount;
          return (
            <li
              key={label}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] transition-colors duration-200 ${
                checked ? "bg-[#e6faf8] text-[#0f1620]" : "bg-[#f4f6fa] text-[#4a5462]"
              }`}
            >
              <span
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border ${
                  checked
                    ? "border-[#0d9488] bg-[#0d9488] text-white"
                    : "border-[#cfd6e2] bg-white"
                }`}
              >
                {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
              </span>
              <span className={checked ? "font-medium" : ""}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const ALLOCATION_ROWS = [
  { label: "Cleaner verification", detail: "Onboarding & checks" },
  { label: "Local city ops", detail: "Neighborhood coverage" },
  { label: "Matching & payouts", detail: "Platform reliability" },
];

function InvestmentAnimatedPreview({ active }: { active: boolean }) {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % ALLOCATION_ROWS.length);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="relative z-10 w-full max-w-[265px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(146,64,14,0.25)]">
      <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0f1620]">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#fef3c7] text-[#b45309]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>Deployment focus</span>
      </div>
      <div className="mt-3 space-y-2">
        {ALLOCATION_ROWS.map((row, idx) => {
          const isFocused = idx === focusIdx;
          return (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[12px] transition-colors duration-300 ${
                isFocused
                  ? "bg-[#fed7aa] text-[#0f1620]"
                  : "bg-[#f4f6fa] text-[#4a5462]"
              }`}
            >
              <span className={isFocused ? "font-semibold" : "font-medium"}>{row.label}</span>
              <span className="text-[11px] text-[#4a5462]">{row.detail}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BecomePartnerPage() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const animationsActive = !reducedMotion;
  const shaderSpeed = animationsActive ? 0.18 : 0;

  return (
    <main id="top" className="overflow-x-clip">
      {/* Section 1: Centered hero on ash (#f7f8fa) with faint contour-line background */}
      <section className="relative overflow-hidden border-b border-[#dfe4ec] bg-[#f7f8fa]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.42]"
          fill="none"
        >
          <path
            d="M-80 120 C 180 40, 320 220, 620 140 C 890 68, 1080 210, 1520 90"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-60 210 C 210 140, 390 310, 700 220 C 980 138, 1180 290, 1500 180"
            stroke="#d5dde8"
            strokeWidth="1"
          />
          <path
            d="M-40 310 C 260 230, 440 400, 760 320 C 1030 250, 1210 380, 1510 285"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <path
            d="M-60 415 C 240 340, 500 470, 820 405 C 1080 350, 1240 460, 1520 395"
            stroke="#d5dde8"
            strokeWidth="1"
          />
          <ellipse cx="118" cy="145" rx="140" ry="72" stroke="#d9e1ec" strokeWidth="0.9" />
          <ellipse cx="1320" cy="360" rx="175" ry="96" stroke="#d9e1ec" strokeWidth="0.9" />
        </svg>

        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 pt-20 pb-20 text-center sm:px-8 sm:pt-28 sm:pb-24">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <FourPointStar
            fill="#d9f9e6"
            className="pointer-events-none absolute top-14 left-6 hidden h-6 w-6 md:block lg:left-14"
          />
          <FourPointStar
            fill="#e6e4ff"
            className="pointer-events-none absolute bottom-16 left-10 hidden h-7 w-7 md:block lg:left-24"
          />
          <FourPointStar
            fill="#ffe5d0"
            className="pointer-events-none absolute top-16 right-8 hidden h-7 w-7 md:block lg:right-20"
          />
          <FourPointStar
            fill="#d9f9e6"
            className="pointer-events-none absolute bottom-20 right-10 hidden h-5 w-5 md:block lg:right-32"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 92 50"
            className="pointer-events-none absolute bottom-10 right-6 hidden h-10 w-20 text-[#0f1620]/65 lg:block"
            fill="none"
          >
            <path
              d="M8 38 C 18 14, 34 44, 46 20 C 56 4, 70 30, 84 12"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="8" cy="40" r="3" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 80 42"
            className="pointer-events-none absolute top-28 left-12 hidden h-8 w-16 text-[#0f1620]/50 lg:block"
            fill="none"
          >
            <path
              d="M6 26 C 24 8, 42 36, 72 14"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          <h1 className="font-display relative mx-auto max-w-[17ch] text-balance text-[clamp(2.45rem,5.2vw,4.25rem)] font-semibold leading-[1.09] tracking-[-0.036em] text-[#0f1620]">
            Help us build{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.38em] rounded-[4px] bg-[#78e4a4]"
              />
              <span className="relative">home care</span>
            </span>{" "}
            people can{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-0.06em] bottom-[0.06em] h-[0.38em] rounded-[4px] bg-[#78e4a4]"
              />
              <span className="relative">depend on</span>
            </span>
          </h1>

          <p className="relative mx-auto mt-6 max-w-[52ch] text-pretty text-[16.5px] leading-[1.6] text-[#4a5462] sm:text-[17.5px]">
            We are partnering with angel and venture investors who want to back dependable recurring home services across Nigerian cities.
          </p>

          <div className="relative mt-9 flex justify-center">
            <BookCallButton />
          </div>
        </div>
      </section>

      {/* Section 2 (directly following hero): 3 animated MeshGradient cards (violet, teal, amber) */}
      <section className="bg-white" aria-label="Investment overview">
        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 pt-16 pb-14 sm:px-8 sm:pt-20 sm:pb-16">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <div className="grid gap-6 md:grid-cols-3">
            {/* The problem (Violet) */}
            <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#7c3aed]"
                />
                <h2 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  The problem
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5462]">
                  Households still rely on informal referrals and unverified contacts for recurring apartment cleaning, while dependable cleaners lack steady monthly income.
                </p>
              </div>
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden p-5">
                <CardShaderBackdrop
                  colors={["#f5f3ff", "#c4b5fd", "#7c3aed", "#ede9fe"]}
                  fallbackClass="mesh-fallback-violet"
                  speed={shaderSpeed}
                />
                <ProblemAnimatedPreview active={animationsActive} />
              </div>
            </article>

            {/* What we are building (Teal) */}
            <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#0d9488]"
                />
                <h2 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  What we are building
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5462]">
                  Castiel pairs households on 4× and 5× monthly plans—plus one-time, deep, and move-in cleans—with NIN-verified independent cleaners and local agencies.
                </p>
              </div>
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden p-5">
                <CardShaderBackdrop
                  colors={["#f0fdfa", "#5eead4", "#0d9488", "#ccfbf1"]}
                  fallbackClass="mesh-fallback-teal"
                  speed={shaderSpeed}
                />
                <BuildingAnimatedPreview active={animationsActive} />
              </div>
            </article>

            {/* Where investment goes (Amber) */}
            <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
              <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#d97706]"
                />
                <h2 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                  Where investment goes
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5462]">
                  Capital funds cleaner verification and onboarding capacity, local city operations, matching and payout reliability, and neighborhood expansion.
                </p>
              </div>
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden p-5">
                <CardShaderBackdrop
                  colors={["#fffbeb", "#fcd34d", "#d97706", "#fef3c7"]}
                  fallbackClass="mesh-fallback-amber"
                  speed={shaderSpeed}
                />
                <InvestmentAnimatedPreview active={animationsActive} />
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
