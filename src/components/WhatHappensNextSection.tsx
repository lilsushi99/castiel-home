import React, { Component, useEffect, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { Check, Home, MapPin, ShieldCheck, DoorOpen, Calendar } from "lucide-react";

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
          distortion={0.78}
          swirl={0.22}
          grainMixer={0.18}
          grainOverlay={0.12}
          speed={speed}
          style={{ width: "100%", height: "100%" }}
        />
      </ShaderErrorBoundary>
    </div>
  );
}

function SendRequestPreview() {
  return (
    <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(24,33,108,0.3)] backdrop-blur-md">
      <div className="flex items-center justify-between text-[12px] font-semibold text-[#0f1620]">
        <span>Request summary</span>
        <span className="inline-flex h-5 items-center rounded-md bg-[#eef2ff] px-2 text-[11px] font-medium text-[#2c46d1]">
          Ready
        </span>
      </div>
      <div className="mt-3 space-y-2 text-[12.5px]">
        <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
          <span className="text-[#646e7d]">Home</span>
          <span className="font-medium text-[#0f1620]">2-bed flat</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
          <span className="text-[#646e7d]">Clean</span>
          <span className="font-medium text-[#0f1620]">Deep cleaning</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
          <span className="text-[#646e7d]">Visit</span>
          <span className="inline-flex items-center gap-1 tabular-nums font-medium text-[#0f1620]">
            <Calendar className="h-3.5 w-3.5 text-[#2c46d1]" />
            Sat, 9 AM
          </span>
        </div>
      </div>
    </div>
  );
}

const REVIEW_CHECKS = ["Address confirmed", "Home size checked", "Date slot open"];

function ReviewPreview({ reducedMotion }: { reducedMotion: boolean }) {
  const [doneCount, setDoneCount] = useState(reducedMotion ? REVIEW_CHECKS.length : 1);

  useEffect(() => {
    if (reducedMotion) {
      setDoneCount(REVIEW_CHECKS.length);
      return;
    }
    const timer = window.setInterval(() => {
      setDoneCount((prev) => (prev >= REVIEW_CHECKS.length ? 0 : prev + 1));
    }, 1250);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(16,94,52,0.28)] backdrop-blur-md">
      <p className="text-[12px] font-semibold text-[#0f1620]">Review checklist</p>
      <ul className="mt-3 space-y-2">
        {REVIEW_CHECKS.map((label, idx) => {
          const checked = idx < doneCount;
          return (
            <li
              key={label}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] transition-colors duration-200 ${
                checked ? "bg-[#ecfbf2] text-[#0f1620]" : "bg-[#f4f6fa] text-[#646e7d]"
              }`}
            >
              <span
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                  checked
                    ? "border-[#16a34a] bg-[#16a34a] text-white"
                    : "border-[#cfd6e2] bg-white"
                }`}
              >
                {checked && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
              <span className={checked ? "font-medium" : ""}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PairPreview() {
  return (
    <div className="relative z-10 flex w-full max-w-[268px] items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/95 px-5 py-5 shadow-[0_18px_40px_-14px_rgba(131,24,67,0.25)] backdrop-blur-md">
      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf2f8] text-[#be185d] ring-1 ring-[#fbcfe8]">
          <Home className="h-5.5 w-5.5" />
        </span>
        <span className="text-[11.5px] font-medium text-[#0f1620]">Your home</span>
      </div>

      <div className="flex flex-1 items-center gap-1.5 px-1" aria-hidden="true">
        <span className="h-px flex-1 border-t-2 border-dashed border-[#f472b6]" />
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ec4899] text-white shadow-sm">
          <Check className="h-3.5 w-3.5 stroke-[3]" />
        </span>
        <span className="h-px flex-1 border-t-2 border-dashed border-[#f472b6]" />
      </div>

      <div className="flex flex-col items-center gap-1.5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2c46d1] ring-1 ring-[#d5defc]">
          <ShieldCheck className="h-5.5 w-5.5" />
        </span>
        <span className="text-[11.5px] font-medium text-[#0f1620]">Cleaner</span>
      </div>
    </div>
  );
}

function ProfileConfirmPreview() {
  return (
    <div className="relative z-10 w-full max-w-[450px] rounded-2xl border border-white/85 bg-white/95 p-5 shadow-[0_22px_48px_-16px_rgba(38,32,128,0.34)] backdrop-blur-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#eef0ff] text-[#5258f2] ring-1 ring-[#d8dcff]">
            <ShieldCheck className="h-6.5 w-6.5" />
          </div>
          <div>
            <p className="font-display text-[17px] font-semibold leading-tight text-[#0f1620]">
              Assigned cleaner profile
            </p>
            <p className="mt-1 flex items-center gap-1 text-[13px] text-[#4a5462]">
              <MapPin className="h-3.5 w-3.5 text-[#5258f2]" />
              Nearby and vetted before arrival
            </p>
          </div>
        </div>

        <span className="self-start rounded-lg bg-[#eef0ff] px-2.5 py-1 text-[12px] font-medium text-[#3b42d4] sm:self-auto">
          Available
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-[12.5px]">
        <div className="rounded-xl bg-[#f4f6fa] px-3.5 py-2.5">
          <p className="text-[#646e7d]">Verification</p>
          <p className="mt-0.5 font-semibold text-[#0f1620]">ID &amp; references</p>
        </div>
        <div className="rounded-xl bg-[#f4f6fa] px-3.5 py-2.5">
          <p className="text-[#646e7d]">Total</p>
          <p className="mt-0.5 font-semibold text-[#0f1620]">Shown at checkout</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <span className="inline-flex h-10 flex-1 items-center justify-center rounded-[9px] border border-[#dfe4ec] bg-white px-4 text-[13.5px] font-medium text-[#0f1620]">
          Confirm
        </span>
        <span className="inline-flex h-10 flex-1 items-center justify-center rounded-[9px] bg-[#5258f2] px-4 text-[13.5px] font-medium text-white shadow-[0_6px_14px_-4px_rgba(82,88,242,0.55)]">
          Pay
        </span>
      </div>
    </div>
  );
}

function ArrivalPreview() {
  return (
    <div className="relative z-10 w-full max-w-[266px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(17,94,89,0.28)] backdrop-blur-md">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6faf8] text-[#0f766e]">
          <DoorOpen className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13.5px] font-semibold text-[#0f1620]">
              Cleaner arrived
            </p>
            <span className="shrink-0 text-[11px] font-medium text-[#646e7d]">
              Now
            </span>
          </div>
          <p className="mt-1 text-[12.5px] leading-snug text-[#4a5462]">
            Your cleaner is at the door and ready to begin.
          </p>
        </div>
      </div>
    </div>
  );
}

export function WhatHappensNextSection() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const shaderSpeed = reducedMotion ? 0 : 0.22;

  return (
    <section
      className="bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="what-happens-next-heading"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <h2
          id="what-happens-next-heading"
          className="font-display text-left text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0f1620]"
        >
          What happens next
        </h2>

        {/* 3-column desktop grid: Row 1 = cards 1, 2, 3; Row 2 = card 4 spans 2 cols, card 5 sits under card 3 */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Card 1: Blue */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#60a5fa] to-[#2c46d1]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                Send your request
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Share your home details and preferred visit window.
              </p>
            </div>
            <div className="relative flex h-[286px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#eef2ff", "#93b4ff", "#4f6cf7", "#dbeafe"]}
                fallbackClass="mesh-fallback-blue"
                speed={shaderSpeed}
              />
              <SendRequestPreview />
            </div>
          </article>

          {/* Card 2: Green */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#4ade80] to-[#15803d]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                We review it
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                We check your area, home size, and timing.
              </p>
            </div>
            <div className="relative flex h-[286px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f0fdf4", "#86efac", "#22c55e", "#dcfce7"]}
                fallbackClass="mesh-fallback-green"
                speed={shaderSpeed}
              />
              <ReviewPreview reducedMotion={reducedMotion} />
            </div>
          </article>

          {/* Card 3: Pink */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#f9a8d4] to-[#db2777]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                We pair you with a cleaner
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                We match your home with someone available nearby.
              </p>
            </div>
            <div className="relative flex h-[286px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#fff1f5", "#fbcfe8", "#ec4899", "#fce7f3"]}
                fallbackClass="mesh-fallback-pink"
                speed={shaderSpeed}
              />
              <PairPreview />
            </div>
          </article>

          {/* Card 4: Violet (spans first two columns on desktop) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)] lg:col-span-2">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#a5b4fc] to-[#5258f2]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                See the profile, confirm and pay
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Log in to review the assigned cleaner and lock in your visit.
              </p>
            </div>
            <div className="relative flex h-[286px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f5f3ff", "#c4b5fd", "#6366f1", "#e0e7ff"]}
                fallbackClass="mesh-fallback-violet"
                speed={shaderSpeed}
              />
              <ProfileConfirmPreview />
            </div>
          </article>

          {/* Card 5: Teal (sits under card 3) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-gradient-to-br from-[#5eead4] to-[#0d9488]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                Your cleaner arrives
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Get a quick notice when they reach your door.
              </p>
            </div>
            <div className="relative flex h-[286px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f0fdfa", "#5eead4", "#0d9488", "#ccfbf1"]}
                fallbackClass="mesh-fallback-teal"
                speed={shaderSpeed}
              />
              <ArrivalPreview />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
