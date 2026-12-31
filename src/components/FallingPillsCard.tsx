import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface FallingPillItem {
  label: string;
  rotate: number;
  tone: "solid" | "outline";
  offsetX?: number;
}

interface FallingPillsCardProps {
  title: string;
  subtitle: string;
  items: FallingPillItem[];
  variant: "brand" | "light";
}

export function FallingPillsCard({
  title,
  subtitle,
  items,
  variant,
}: FallingPillsCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  const isBrand = variant === "brand";

  return (
    <article
      ref={containerRef}
      className={`relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] border p-7 sm:min-h-[380px] sm:p-9 ${
        isBrand
          ? "border-[#4349e0] bg-[#5258f2] text-white"
          : "border-[#dfe4ec] bg-white text-[#0f1620]"
      }`}
    >
      <div className="max-w-[34ch]">
        <h3
          className={`font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] ${
            isBrand ? "text-white" : "text-[#0f1620]"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-2.5 text-[15px] leading-[1.55] ${
            isBrand ? "text-white/90" : "text-[#4a5462]"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {/* Settling stacked pill cluster modeled on reference Services card */}
      <div className="mt-10 flex flex-wrap items-end justify-start gap-2.5 sm:gap-3">
        {items.map((item, idx) => {
          const pillStyle = isBrand
            ? item.tone === "solid"
              ? "bg-[#0f1620] text-white border-[#0f1620]"
              : "bg-white text-[#0f1620] border-white"
            : item.tone === "solid"
              ? "bg-[#0f1620] text-white border-[#0f1620]"
              : "bg-white text-[#0f1620] border-[#0f1620]";

          return (
            <motion.span
              key={item.label}
              initial={
                reduceMotion
                  ? { opacity: 1, y: 0, rotate: item.rotate }
                  : { opacity: 0, y: -38 - idx * 8, rotate: item.rotate * 1.6 }
              }
              animate={
                inView || reduceMotion
                  ? { opacity: 1, y: 0, rotate: item.rotate }
                  : { opacity: 0, y: -38 - idx * 8, rotate: item.rotate * 1.6 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.38,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -3, rotate: 0, transition: { duration: 0.16 } }
              }
              style={{
                marginLeft: item.offsetX ? `${item.offsetX}px` : undefined,
              }}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-5 py-2 font-display text-[15px] font-medium tracking-[-0.015em] shadow-[0_6px_14px_-10px_rgba(15,22,32,0.28)] sm:text-[16.5px] ${pillStyle}`}
            >
              {item.label}
            </motion.span>
          );
        })}
      </div>
    </article>
  );
}
