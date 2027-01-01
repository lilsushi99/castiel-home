import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CleaningBucketIcon, Location01Icon } from "@hugeicons/core-free-icons";
import type { AppRoute } from "../components/Navbar";
import { CASTIEL_CONFIG } from "../lib/config";
import { GridCrosshairFrame } from "../components/GridCrosshair";
import { SpeakWithUsSection } from "../components/SpeakWithUsSection";
import { FallingPillsCard, type FallingPillItem } from "../components/FallingPillsCard";

const ICON_SPRAY = "/src/assets/images/castiel_icon_spray.png";

const AREAS_ITEMS: FallingPillItem[] = [
  { label: "Akure", rotate: -4, bg: "#fde047", text: "#0f1620" },
  { label: "Ado", rotate: 3, bg: "#bef264", text: "#0f1620" },
  { label: "Ondo", rotate: -2, bg: "#6ee7b7", text: "#0f1620" },
  { label: "Alagbaka", rotate: 4, bg: "#bae6fd", text: "#0f1620" },
  { label: "Osogbo", rotate: -3, bg: "#fbcfe8", text: "#0f1620" },
];

const SERVICES_ITEMS: FallingPillItem[] = [
  { label: "Post-construction cleaning", rotate: -2, bg: "#3b46e0", text: "#ffffff" },
  { label: "Home cleaning", rotate: 3, bg: "rgba(255,255,255,0.88)", text: "#1f7a44", borderColor: "#1f7a44" },
  { label: "Laundry", rotate: -4, bg: "#f5a524", text: "#0f1620" },
  { label: "Move-in and move-out", rotate: 2, bg: "rgba(255,255,255,0.88)", text: "#6d4be8", borderColor: "#6d4be8" },
];

function CursorArrow({ color, flip }: { color: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 shrink-0 ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M4 3 L20 11 L12 13 L9 21 Z"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CompanyPageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function CompanyPage({ onNavigate }: CompanyPageProps) {
  const reduceMotion = useReducedMotion();

  const scrollToSpeak = () => {
    const el = document.getElementById("speak-with-us");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="top" className="overflow-x-clip">
      {/* 1. Centered Hero + Floating Pointer Callouts */}
      <section className="border-b border-[#dfe4ec] bg-[#f7f8fa]">
        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
          <GridCrosshairFrame corners={["bl", "br"]} />

          {/* Left side floating tags: Invest + Talk to us (violet) */}
          <motion.button
            type="button"
            onClick={() => onNavigate("/become-a-partner")}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.35, delay: 0.08 }}
            className="hidden min-h-[44px] cursor-pointer items-start gap-1 lg:absolute lg:top-24 lg:left-10 lg:inline-flex"
            aria-label="Invest in Castiel"
          >
            <span className="mt-2 inline-flex min-h-[38px] items-center rounded-full bg-[#2c46d1] px-4 py-1.5 text-[13.5px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(44,70,209,0.5)] transition-transform hover:-translate-y-0.5">
              Invest
            </span>
            <CursorArrow color="#2c46d1" flip />
          </motion.button>

          <motion.button
            type="button"
            onClick={scrollToSpeak}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.35, delay: 0.14 }}
            className="hidden min-h-[44px] cursor-pointer items-start gap-1 lg:absolute lg:bottom-16 lg:left-16 lg:inline-flex"
            aria-label="Talk to Castiel"
          >
            <span className="mt-2 inline-flex min-h-[38px] items-center rounded-full bg-[#7c3aed] px-4 py-1.5 text-[13.5px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(124,58,237,0.48)] transition-transform hover:-translate-y-0.5">
              Talk to us
            </span>
            <CursorArrow color="#7c3aed" flip />
          </motion.button>

          {/* Right side floating tags: Book a cleaner + Join us */}
          <motion.button
            type="button"
            onClick={() => onNavigate("/find-a-cleaner")}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.35, delay: 0.2 }}
            className="hidden min-h-[44px] cursor-pointer items-start gap-1 lg:absolute lg:top-24 lg:right-10 lg:inline-flex"
            aria-label="Book a cleaner with Castiel"
          >
            <CursorArrow color="#0f1620" />
            <span className="mt-2 inline-flex min-h-[38px] items-center rounded-full bg-[#0f1620] px-4 py-1.5 text-[13.5px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(15,22,32,0.35)] transition-transform hover:-translate-y-0.5">
              Book a cleaner
            </span>
          </motion.button>

          <motion.button
            type="button"
            onClick={() => onNavigate("/for-cleaners")}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.35, delay: 0.26 }}
            className="hidden min-h-[44px] cursor-pointer items-start gap-1 lg:absolute lg:bottom-16 lg:right-20 lg:inline-flex"
            aria-label="Join us as a cleaner or team"
          >
            <CursorArrow color="#16a34a" />
            <span className="mt-2 inline-flex min-h-[38px] items-center rounded-full bg-[#16a34a] px-4 py-1.5 text-[13.5px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(22,163,74,0.45)] transition-transform hover:-translate-y-0.5">
              Join us
            </span>
          </motion.button>

          <div className="mx-auto max-w-[760px] text-center">
            <h1 className="font-display text-balance text-[clamp(2.55rem,5.8vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0f1620]">
              We make recurring home care dependable{" "}
              <img
                src={ICON_SPRAY}
                alt=""
                aria-hidden="true"
                className="inline-block h-[0.82em] w-auto select-none align-[-0.08em]"
              />
            </h1>

            <p className="mx-auto mt-6 max-w-[52ch] text-pretty text-[16.5px] leading-[1.6] text-[#4a5462] sm:text-[17.5px]">
              Castiel is building reliable apartment cleaning across Nigerian cities—giving households more free weekends and verified cleaners steady, dignified work.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("/for-cleaners")}
                className="castiel-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap px-7 py-3 text-[15px] font-medium"
              >
                Join us
                <ArrowUpRight className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
              </button>
            </div>

            {/* Compact pointer-tag callouts on mobile/tablet */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
              <button
                type="button"
                onClick={() => onNavigate("/become-a-partner")}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2c46d1] px-4 py-2 text-[13.5px] font-semibold text-white"
              >
                <CursorArrow color="#ffffff" />
                Invest
              </button>
              <button
                type="button"
                onClick={scrollToSpeak}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#7c3aed] px-4 py-2 text-[13.5px] font-semibold text-white"
              >
                <CursorArrow color="#ffffff" />
                Talk to us
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/find-a-cleaner")}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#0f1620] px-4 py-2 text-[13.5px] font-semibold text-white"
              >
                <CursorArrow color="#ffffff" />
                Book a cleaner
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/for-cleaners")}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#16a34a] px-4 py-2 text-[13.5px] font-semibold text-white"
              >
                <CursorArrow color="#ffffff" />
                Join us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className="border-b border-[#dfe4ec] bg-white">
        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 py-20 sm:px-8 sm:py-28">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-balance text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0f1620]">
                Our story
              </h2>
              <p className="mt-4 max-w-[34ch] text-[16px] leading-[1.58] text-[#4a5462]">
                A simpler, calmer way to keep Nigerian homes consistently clean.
              </p>
            </div>

            <div className="space-y-6 text-[17px] leading-[1.68] lg:col-span-7 lg:text-[18.5px]">
              <p className="font-medium text-[#0f1620]">
                Keeping a home clean should not take an entire weekend or depend on endless WhatsApp back-and-forth with strangers who may never show up.
              </p>

              <p className="text-[#2c3543]">
                We started Castiel because too many busy households faced the same pattern: calling three different contacts before a visit, repeating basic instructions every week, and still coming back to missed corners or last-minute cancellations.
              </p>

              <p className="text-[#3f4a59]">
                At the same time, skilled cleaners and small cleaning teams lacked a trustworthy platform that matched them with respectful recurring work close to where they live, with clear schedules and dependable payouts.
              </p>

              <p className="text-[#4a5462]">
                Our recurring-care model fixes both sides at once. Households pick a 4× or 5× monthly plan or a one-time reset, get matched with a verified cleaner near their neighborhood, and build a rhythm they can rely on.
              </p>

              <p className="text-[#556070]">
                Our long-term goal is straightforward: become the most trusted home-care platform across Nigeria, starting city by city with standards that respect both the people who live in the home and the people who care for it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Meet the Founders */}
      <section className="bg-[#f7f8fa]">
        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 py-20 sm:px-8 sm:py-28">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-balance text-[clamp(2rem,3.8vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0f1620]">
                Meet the founders
              </h2>
              <p className="mt-4 max-w-[36ch] text-[16px] leading-[1.6] text-[#4a5462]">
                Built by a focused team obsessed with practical operations, dependable service, and treating both customers and cleaners with care.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {CASTIEL_CONFIG.founders.map((founder) => (
                <figure key={`${founder.name}-${founder.role}`} className="flex flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-[#dfe4ec] bg-[#eef0f3]">
                    <img
                      src={founder.photoSrc}
                      alt={`${founder.name}, ${founder.role} at Castiel`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="font-display text-[19px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                      {founder.name}
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#4a5462]">{founder.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Combined section: Speak with us + Areas we serve & Our services right before footer */}
      <SpeakWithUsSection>
        <div className="relative border-t border-[#dfe4ec] bg-[#eef0f3] px-5 py-14 sm:px-8 sm:py-20">
          <GridCrosshairFrame corners={["bl", "br"]} />
          <div className="grid gap-6 md:grid-cols-2">
            <FallingPillsCard
              title="Areas we serve"
              subtitle="Growing neighborhood by neighborhood with verified local cleaners."
              iconTile={<HugeiconsIcon icon={Location01Icon} size={22} color="#e11d48" strokeWidth={2} />}
              items={AREAS_ITEMS}
              variant="brand"
            />
            <FallingPillsCard
              title="Our services"
              subtitle="Recurring home care and targeted resets built around your schedule."
              iconTile={<HugeiconsIcon icon={CleaningBucketIcon} size={22} color="#0d9488" strokeWidth={2} />}
              items={SERVICES_ITEMS}
              variant="light"
            />
          </div>
        </div>
      </SpeakWithUsSection>
    </main>
  );
}
