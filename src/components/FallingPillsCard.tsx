import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface FallingPillItem {
  label: string;
  rotate: number;
  bg: string;
  text: string;
  borderColor?: string;
  offsetX?: number;
}

interface FallingPillsCardProps {
  title: string;
  subtitle: string;
  iconTile: ReactNode;
  items: FallingPillItem[];
  variant: "brand" | "light";
}

export function FallingPillsCard({
  title,
  subtitle,
  iconTile,
  items,
  variant,
}: FallingPillsCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Trigger fresh falling bounce every time the card scrolls back into view
  const inView = useInView(containerRef, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  const isBrand = variant === "brand";

  return (
    <article
      ref={containerRef}
      className={`relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[24px] border p-7 sm:min-h-[395px] sm:p-9 ${
        isBrand
          ? "border-[#4349e0] bg-[#5258f2] text-white"
          : "border-[#dfe4ec] text-[#0f1620]"
      }`}
      style={
        isBrand
          ? {
              background:
                "linear-gradient(155deg, #5c62f6 0%, #4b50e6 55%, #4448dc 100%)",
            }
          : {
              background:
                "linear-gradient(140deg, #ecfbf4 0%, #f5fae8 54%, #fef9de 100%)",
            }
      }
    >
      {/* Layered decorative backgrounds behind text (refs 3, 4, 5) */}
      {isBrand ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 520 400"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {/* Soft tonal circle */}
          <circle cx="460" cy="340" r="165" fill="#ffffff" fillOpacity="0.075" />
          <circle cx="64" cy="320" r="120" fill="#2f35b8" fillOpacity="0.24" />
          {/* Second lighter violet curved band */}
          <path
            d="M-30 270 Q 170 215, 340 285 T 560 245 L 560 420 L -30 420 Z"
            fill="#7b81ff"
            fillOpacity="0.16"
          />
          {/* Loose faint spiral line */}
          <path
            d="M320 -10 C 370 55, 290 120, 345 160 C 405 202, 470 115, 425 75 C 385 40, 335 95, 385 135 C 430 172, 495 168, 535 120"
            stroke="#ffffff"
            strokeOpacity="0.18"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 520 400"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {/* Faint overlapping pastel circles */}
          <circle cx="430" cy="88" r="135" fill="#86efac" fillOpacity="0.18" />
          <circle cx="350" cy="180" r="118" fill="#fde68a" fillOpacity="0.24" />
          <circle cx="110" cy="345" r="145" fill="#a7f3d0" fillOpacity="0.2" />
          <circle cx="455" cy="335" r="95" fill="#fef08a" fillOpacity="0.28" />
        </svg>
      )}

      <div className="relative z-10 max-w-[36ch]">
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-white shadow-[0_8px_20px_-10px_rgba(15,22,32,0.22)] ring-1 ring-[#0f1620]/6"
            aria-hidden="true"
          >
            {iconTile}
          </span>
          <h3
            className={`font-display text-[clamp(1.55rem,2.5vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] ${
              isBrand ? "text-white" : "text-[#0f1620]"
            }`}
          >
            {title}
          </h3>
        </div>
        <p
          className={`mt-3 text-[15px] leading-[1.55] ${
            isBrand ? "text-white/92" : "text-[#374151]"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {/* Reserved space prevents layout shift while chips drop in and bounce */}
      <div className="relative z-10 mt-10 flex min-h-[126px] flex-wrap content-end items-end justify-start gap-2.5 sm:gap-3">
        {items.map((item, idx) => (
          <motion.span
            key={item.label}
            initial={
              reduceMotion
                ? { opacity: 1, y: 0, rotate: item.rotate }
                : { opacity: 0, y: -56 - idx * 8, rotate: item.rotate * 1.8 }
            }
            animate={
              inView || reduceMotion
                ? { opacity: 1, y: 0, rotate: item.rotate }
                : { opacity: 0, y: -56 - idx * 8, rotate: item.rotate * 1.8 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : inView
                  ? {
                      type: "spring",
                      stiffness: 260,
                      damping: 15,
                      mass: 0.9,
                      delay: idx * 0.08,
                    }
                  : { duration: 0.15 }
            }
            whileHover={
              reduceMotion
                ? undefined
                : { y: -4, rotate: 0, transition: { duration: 0.16 } }
            }
            style={{
              backgroundColor: item.bg,
              color: item.text,
              borderColor: item.borderColor || "transparent",
              borderWidth: item.borderColor ? "1.5px" : "0px",
              marginLeft: item.offsetX ? `${item.offsetX}px` : undefined,
            }}
            className="inline-flex min-h-[44px] cursor-default items-center rounded-full border-solid px-5 py-2 font-display text-[15px] font-semibold tracking-[-0.015em] shadow-[0_6px_14px_-10px_rgba(15,22,32,0.22)] sm:text-[16px]"
          >
            {item.label}
          </motion.span>
        ))}
      </div>
    </article>
  );
}
