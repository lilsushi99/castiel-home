import React, { Component, useEffect, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import {
  Calendar,
  Check,
  CreditCard,
  DoorOpen,
  Home,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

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

const REVIEW_CHECKS = ["Address checked", "Rooms & size", "Plan cadence"];

function ReviewChecklistPreview({ active }: { active: boolean }) {
  const [doneCount, setDoneCount] = useState(REVIEW_CHECKS.length);

  useEffect(() => {
    if (!active) return;
    setDoneCount(1);
    const timer = window.setInterval(() => {
      setDoneCount((prev) => (prev >= REVIEW_CHECKS.length ? 1 : prev + 1));
    }, 1300);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(38,44,140,0.28)]">
      <p className="text-[12px] font-semibold text-[#0f1620]">Review checklist</p>
      <ul className="mt-3 space-y-2">
        {REVIEW_CHECKS.map((label, idx) => {
          const checked = idx < doneCount;
          return (
            <li
              key={label}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] transition-colors duration-200 ${
                checked ? "bg-[#eef0ff] text-[#0f1620]" : "bg-[#f4f6fa] text-[#646e7d]"
              }`}
            >
              <span
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border ${
                  checked
                    ? "border-[#5258f2] bg-[#5258f2] text-white"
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

export function WhatHappensNextSection({ paused = false }: { paused?: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const animationsActive = !paused && !reducedMotion;
  const shaderSpeed = animationsActive ? 0.18 : 0;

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

        {/* 6 aligned cards in a uniform 3×2 desktop grid, non-clashing horizontal gradient alignment */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1. Send your request (Blue) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#2c46d1]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                Send your request
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Share your location, home size, rooms, and phone number.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#eef2ff", "#93b4ff", "#2c46d1", "#dbeafe"]}
                fallbackClass="mesh-fallback-blue"
                speed={shaderSpeed}
              />
              <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(24,33,108,0.28)]">
                <div className="flex items-center justify-between text-[12px] font-semibold text-[#0f1620]">
                  <span>Request summary</span>
                  <span className="text-[11px] font-medium text-[#2c46d1]">Saved</span>
                </div>
                <div className="mt-3 space-y-2 text-[12.5px]">
                  <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
                    <span className="text-[#646e7d]">Area</span>
                    <span className="font-medium text-[#0f1620]">Oda Road, Akure</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
                    <span className="text-[#646e7d]">Home</span>
                    <span className="font-medium text-[#0f1620]">2-bed flat</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#f4f6fa] px-2.5 py-1.5">
                    <span className="text-[#646e7d]">Plan</span>
                    <span className="inline-flex items-center gap-1 tabular-nums font-medium text-[#0f1620]">
                      <Calendar className="h-3.5 w-3.5 text-[#2c46d1]" />
                      4× monthly
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 2. We review (Indigo) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#5258f2]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                We review
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                We verify your neighborhood, rooms, and preferred cadence.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#eef0ff", "#a5b4fc", "#5258f2", "#e0e7ff"]}
                fallbackClass="mesh-fallback-indigo"
                speed={shaderSpeed}
              />
              <ReviewChecklistPreview active={animationsActive} />
            </div>
          </article>

          {/* 3. We pair you (Pink) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#ec4899]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                We pair you
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                We search for a vetted cleaner available in your area.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#fff1f5", "#f9a8d4", "#ec4899", "#fce7f3"]}
                fallbackClass="mesh-fallback-pink"
                speed={shaderSpeed}
              />
              <div className="relative z-10 flex w-full max-w-[262px] items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/95 px-5 py-5 shadow-[0_18px_40px_-14px_rgba(131,24,67,0.24)]">
                <div className="flex flex-col items-center gap-1.5 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf2f8] text-[#be185d] ring-1 ring-[#fbcfe8]">
                    <Home className="h-5 w-5" />
                  </span>
                  <span className="text-[11.5px] font-medium text-[#0f1620]">Your home</span>
                </div>

                <div className="flex flex-1 items-center gap-1.5 px-1" aria-hidden="true">
                  <span className="h-px flex-1 border-t-2 border-dashed border-[#f472b6]" />
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ec4899] text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span className="h-px flex-1 border-t-2 border-dashed border-[#f472b6]" />
                </div>

                <div className="flex flex-col items-center gap-1.5 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2c46d1] ring-1 ring-[#d5defc]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <span className="text-[11.5px] font-medium text-[#0f1620]">Cleaner</span>
                </div>
              </div>
            </div>
          </article>

          {/* 4. See cleaner profile (Violet) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#7c3aed]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                See cleaner profile
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Log in to view your assigned cleaner and finish preferences.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f5f3ff", "#c4b5fd", "#7c3aed", "#ede9fe"]}
                fallbackClass="mesh-fallback-violet"
                speed={shaderSpeed}
              />
              <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(76,29,149,0.26)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3f0ff] text-[#6d28d9]">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[#0f1620]">
                      Verified profile
                    </p>
                    <p className="text-[12px] text-[#4a5462]">Revealed after login</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                  <div className="rounded-lg bg-[#f4f6fa] px-2.5 py-2">
                    <p className="text-[#646e7d]">Checks</p>
                    <p className="font-semibold text-[#0f1620]">NIN &amp; refs</p>
                  </div>
                  <div className="rounded-lg bg-[#f4f6fa] px-2.5 py-2">
                    <p className="text-[#646e7d]">Access</p>
                    <p className="font-semibold text-[#0f1620]">Post-auth</p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* 5. Make payment (Green) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#16a34a]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                Make payment
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Review your final quote after confirmation and pay securely.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f0fdf4", "#86efac", "#16a34a", "#dcfce7"]}
                fallbackClass="mesh-fallback-green"
                speed={shaderSpeed}
              />
              <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(20,83,45,0.24)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ecfbf2] text-[#15803d]">
                    <CreditCard className="h-5 w-5" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#15803d]">After confirmation</span>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-lg bg-[#f4f6fa] px-3 py-2 text-[12.5px]">
                  <span className="text-[#4a5462]">Booking total</span>
                  <span className="font-semibold text-[#0f1620]">Shown at checkout</span>
                </div>
                <div className="mt-2.5 flex h-9 items-center justify-center rounded-[9px] bg-[#16a34a] text-[12.5px] font-medium text-white">
                  Confirm &amp; pay
                </div>
              </div>
            </div>
          </article>

          {/* 6. Cleaner arrives (Teal) */}
          <article className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]">
            <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] bg-[#0d9488]"
              />
              <h3 className="font-display pr-6 text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                Cleaner arrives
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#4a5462]">
                Receive a quick alert when your cleaner reaches your door.
              </p>
            </div>
            <div className="relative flex h-[270px] items-center justify-center overflow-hidden p-5">
              <CardShaderBackdrop
                colors={["#f0fdfa", "#5eead4", "#0d9488", "#ccfbf1"]}
                fallbackClass="mesh-fallback-teal"
                speed={shaderSpeed}
              />
              <div className="relative z-10 w-full max-w-[260px] rounded-2xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(17,94,89,0.26)]">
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
                      At the gate and ready to begin your scheduled clean.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
