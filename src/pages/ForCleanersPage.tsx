import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Pause,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
  Wallet,
} from "lucide-react";
import { CASTIEL_CONFIG } from "../lib/config";
import { FaqSection, type FaqItem } from "../components/FaqSection";

const EXPECTATIONS_VIDEO_SRC = "/videos/expectations.mp4";
const EXPECTATIONS_POSTER = "/videos/expectations-poster.jpg";

const CLEANER_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who can apply?",
    answer:
      "Independent residential cleaners and small cleaning teams who want recurring apartment bookings near their preferred neighborhoods can apply.",
  },
  {
    question: "Do agencies qualify?",
    answer:
      "Yes. Cleaning agencies and multi-person teams can create an account, register their preferred service areas, and complete verification.",
  },
  {
    question: "Why do you need my NIN?",
    answer:
      "Because cleaners enter customers’ private homes, we verify every applicant’s National Identification Number (NIN) alongside references to help keep households and workers safe.",
  },
  {
    question: "How are jobs matched?",
    answer:
      "We pair bookings with verified cleaners based on proximity to the apartment, preferred work days, and whether the job is a recurring 4×/5× monthly plan or a one-time reset.",
  },
  {
    question: "When and how do I get paid?",
    answer:
      "After a clean is completed, payouts are sent directly to your bank account and tracked inside your dashboard.",
  },
  {
    question: "Do I need my own supplies?",
    answer:
      "You will confirm supply preferences with each household inside your job checklist before arriving for a booking.",
  },
];

// PLACEHOLDER: sample cleaner data — replace with real, consenting cleaners before launch.
interface CleanerShowcaseTile {
  name: string;
  role: string;
  photo: string;
  alt: string;
  verified: boolean;
  grayscale?: boolean;
}

const CLEANER_PLACEHOLDERS: Record<"mary" | "james" | "titi", CleanerShowcaseTile> = {
  mary: {
    name: "Mary",
    role: "Cleaner",
    photo: "/src/assets/images/cleaner_mary.jpg",
    alt: "Mary, residential cleaner",
    verified: true,
  },
  james: {
    name: "James",
    role: "Cleaner",
    photo: "/src/assets/images/cleaner_james.jpg",
    alt: "James, residential cleaner",
    verified: true,
    grayscale: true,
  },
  titi: {
    name: "Titi",
    role: "Cleaner",
    photo: "/src/assets/images/castiel_cleaner_portrait_one_1798725617591.jpg",
    alt: "Titi, residential cleaner",
    verified: true,
  },
};

const AVATAR_CLUSTER = [
  CLEANER_PLACEHOLDERS.mary.photo,
  CLEANER_PLACEHOLDERS.james.photo,
  CLEANER_PLACEHOLDERS.titi.photo,
];

function CleanerPhotoTile({
  cleaner,
  className = "",
}: {
  cleaner: CleanerShowcaseTile;
  className?: string;
}) {
  return (
    <article
      className={`relative overflow-hidden rounded-[16px] bg-[#1b1f27] sm:rounded-[20px] ${className}`}
    >
      <img
        src={cleaner.photo}
        alt={cleaner.alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover object-top ${
          cleaner.grayscale ? "grayscale contrast-[1.06]" : ""
        }`}
      />
      <div className="absolute bottom-2.5 left-0 max-w-[92%] rounded-r-full bg-white/95 py-1.5 pl-2.5 pr-3 shadow-[0_6px_18px_-8px_rgba(15,22,32,0.32)] sm:bottom-3.5 sm:py-2 sm:pl-3.5 sm:pr-4">
        <div className="flex items-center gap-1">
          <p className="truncate text-[12px] font-semibold leading-tight text-[#0f1620] sm:text-[13.5px]">
            {cleaner.name}
          </p>
          {cleaner.verified && (
            <BadgeCheck
              className="h-3.5 w-3.5 shrink-0 text-[#2c46d1] sm:h-4 sm:w-4"
              aria-label="Verified cleaner"
            />
          )}
        </div>
        <p className="truncate text-[12px] leading-tight text-[#4a5462] sm:text-[12px]">
          {cleaner.role}
        </p>
      </div>
    </article>
  );
}

const HOW_IT_WORKS_CARDS = [
  {
    title: "Create account & verify NIN",
    description:
      "Set up your profile with your preferred neighborhoods and whether you work solo or as an agency, then verify your NIN and references.",
    dot: "bg-[#2c46d1]",
    meshClass: "mesh-fallback-indigo",
    Icon: ShieldCheck,
    previewTitle: "Account & verification",
    previewRows: [
      { label: "Profile", value: "Solo or agency" },
      { label: "NIN check", value: "Verified securely" },
      { label: "Areas", value: "Akure, Ado, Ondo" },
    ],
  },
  {
    title: "Get matched to jobs",
    description:
      "Receive recurring and one-time cleaning bookings close to your neighborhood on the days you choose to work.",
    dot: "bg-[#ec4899]",
    meshClass: "mesh-fallback-pink",
    Icon: Briefcase,
    previewTitle: "Nearby booking",
    previewRows: [
      { label: "Home", value: "2-bedroom flat" },
      { label: "Schedule", value: "4× monthly" },
      { label: "Checklist", value: "Included up front" },
    ],
  },
  {
    title: "Get paid after completion",
    description:
      "Finish your checklist, mark the clean complete, and receive reliable payouts straight to your bank account.",
    dot: "bg-[#16a34a]",
    meshClass: "mesh-fallback-green",
    Icon: Wallet,
    previewTitle: "Payout summary",
    previewRows: [
      { label: "Status", value: "Job completed" },
      { label: "Transfer", value: "Direct to bank" },
      { label: "Tracking", value: "Inside dashboard" },
    ],
  },
];

export function ForCleanersPage({
  onApply,
  onContactNavigate,
}: {
  onApply: () => void;
  onContactNavigate: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoMissing, setVideoMissing] = useState(false);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el || videoMissing) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !isMuted;
    el.muted = next;
    setIsMuted(next);
  };

  return (
    <main id="top" className="bg-[#f7f8fa]">
      {/* Hero split matching Teamway reference — no kicker/badge above headline */}
      <section className="mx-auto max-w-[1180px] px-5 pt-16 pb-20 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-5">
            <h1 className="font-display max-w-[13ch] text-balance text-[clamp(2.5rem,4.9vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0f1620]">
              Build your cleaning career with Castiel
            </h1>
            <p className="mt-5 max-w-[40ch] text-pretty text-[16.5px] leading-[1.6] text-[#4a5462]">
              Join independent cleaners and agencies getting consistent recurring
              apartment jobs near them, with flexible schedules and clear payouts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApply}
                className="castiel-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap px-6 py-3 text-[15px] font-medium"
              >
                Apply to be a cleaner
                <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
              </button>

              <div className="flex items-center">
                <div className="flex -space-x-2.5">
                  {AVATAR_CLUSTER.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt="Castiel cleaner"
                      width={38}
                      height={38}
                      referrerPolicy="no-referrer"
                      className="h-9.5 w-9.5 rounded-full border-2 border-[#f7f8fa] object-cover object-top"
                      style={{ zIndex: AVATAR_CLUSTER.length - idx }}
                    />
                  ))}
                </div>
                <span className="ml-2.5 tabular-nums rounded-full bg-[#eef0f3] px-2.5 py-1 text-[12.5px] font-semibold text-[#0f1620]">
                  {CASTIEL_CONFIG.cleanerRosterCountLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right column: 3 unequal columns (34 / 29 / 27), 2 rows, kept 3-col on mobile (ref 3 & ref 9) */}
          <div className="grid h-[410px] grid-cols-[34fr_29fr_27fr] gap-2 sm:h-[465px] sm:gap-3.5 lg:col-span-7 lg:h-[480px]">
            {/* Column 1: Mary (tall) + Lilac card */}
            <div className="flex min-w-0 flex-col gap-2 sm:gap-3.5">
              <CleanerPhotoTile cleaner={CLEANER_PLACEHOLDERS.mary} className="min-h-0 flex-[1.35]" />

              <article className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-[16px] bg-[#e6dcf8] p-2.5 text-[#0f1620] sm:rounded-[20px] sm:p-4 lg:p-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full border-[14px] border-[#ffffff]/45 sm:-top-10 sm:-right-10 sm:h-32 sm:w-32 sm:border-[18px]"
                />
                <h2 className="font-display relative z-10 text-[13px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[18px] lg:text-[20px]">
                  Your days.
                  <br />
                  Your rhythm.
                </h2>
                <p className="relative z-10 text-[12px] leading-[1.28] text-[#1f1a33] sm:text-[13.5px]">
                  Choose your own working days.
                </p>
              </article>
            </div>

            {/* Column 2: Sage card + James (tall) */}
            <div className="flex min-w-0 flex-col gap-2 sm:gap-3.5">
              <article className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden rounded-[16px] bg-[#dff2e0] p-2.5 text-[#0f1620] sm:rounded-[20px] sm:p-4 lg:p-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-32 sm:w-32"
                  style={{
                    background:
                      "conic-gradient(from 0deg, rgba(114, 168, 120, 0.24) 0deg 270deg, rgba(114, 168, 120, 0.06) 270deg 360deg)",
                  }}
                />
                <h2 className="font-display relative z-10 text-[13px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[18px] lg:text-[20px]">
                  Closer to your next job.
                </h2>
                <p className="relative z-10 text-[12px] leading-[1.28] text-[#16301a] sm:text-[13.5px]">
                  Get matched with homes near you.
                </p>
              </article>

              <CleanerPhotoTile cleaner={CLEANER_PLACEHOLDERS.james} className="min-h-0 flex-[1.32]" />
            </div>

            {/* Column 3: Titi (shorter) + Peach card (tall) */}
            <div className="flex min-w-0 flex-col gap-2 sm:gap-3.5">
              <CleanerPhotoTile cleaner={CLEANER_PLACEHOLDERS.titi} className="min-h-0 flex-[0.88]" />

              <article className="relative flex min-h-0 flex-[1.42] flex-col justify-between overflow-hidden rounded-[16px] bg-[#fbd9be] p-2.5 text-[#0f1620] sm:rounded-[20px] sm:p-4 lg:p-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 -right-7 h-32 w-16 rounded-full border-[10px] border-[#d99d73]/28 sm:top-12 sm:-right-8 sm:h-44 sm:w-24 sm:border-[14px]"
                />
                <h2 className="font-display relative z-10 text-[13px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[18px] lg:text-[20px]">
                  Not on
                  <br />
                  your own.
                </h2>
                <p className="relative z-10 text-[12px] leading-[1.28] text-[#3a200d] sm:text-[13.5px]">
                  A team that verifies and supports its cleaners.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* How it works: 3 wider gradient cards */}
      <section className="bg-white py-20 sm:py-24 lg:py-28" aria-labelledby="cleaner-how-heading">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="max-w-[620px]">
            <h2
              id="cleaner-how-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0f1620]"
            >
              How it works
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4a5462]">
              From sign-up to your first paid apartment clean in three straightforward steps.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_CARDS.map((card) => {
              const Icon = card.Icon;
              return (
                <article
                  key={card.title}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#e6e9ef] bg-[#f4f5f7] shadow-[0_14px_36px_-24px_rgba(15,22,32,0.16)]"
                >
                  <div className="relative bg-[#f4f5f7] px-6 pt-6 pb-5">
                    <span
                      aria-hidden="true"
                      className={`absolute top-3.5 right-3.5 h-3 w-3 rounded-[3px] ${card.dot}`}
                    />
                    <h3 className="font-display pr-6 text-[21px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4a5462]">
                      {card.description}
                    </p>
                  </div>

                  <div
                    className={`${card.meshClass} flex min-h-[270px] flex-1 items-center justify-center p-6`}
                  >
                    <div className="w-full rounded-2xl border border-white/85 bg-white/95 p-5 shadow-[0_16px_36px_-14px_rgba(15,22,32,0.26)]">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef0f3] text-[#0f1620]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#0f1620]">
                          {card.previewTitle}
                        </span>
                      </div>
                      <div className="mt-3.5 space-y-2 text-[12.5px]">
                        {card.previewRows.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between gap-2 rounded-lg bg-[#f4f6fa] px-3 py-2"
                          >
                            <span className="text-[#4a5462]">{row.label}</span>
                            <span className="font-medium text-[#0f1620]">{row.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* What we expect from you: scoped violet/blue-violet grid backdrop, full-width video surface, NO CTA button */}
      <section className="about-grid-bg w-full py-20 text-white sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <div className="mx-auto max-w-[680px] text-center">
            <h2 className="font-display text-balance text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              What we expect from you
            </h2>
            <p className="mx-auto mt-4 max-w-[50ch] text-pretty text-[16.5px] leading-relaxed text-white/90">
              Arrive on time, follow every room checklist carefully, and respect each customer&apos;s home so your schedule stays consistently full.
            </p>
          </div>

          <div className="mt-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-white/25 bg-[#1e2478] shadow-[0_28px_70px_-24px_rgba(15,22,32,0.45)]">
              {!videoMissing ? (
                <video
                  ref={videoRef}
                  src={EXPECTATIONS_VIDEO_SRC}
                  poster={EXPECTATIONS_POSTER}
                  muted={isMuted}
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={EXPECTATIONS_POSTER}
                  alt="Cleaner wiping down a bright modern kitchen counter"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1620]/65 via-transparent to-[#0f1620]/18"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                <div className="text-left">
                  <p className="font-display text-[19px] font-semibold text-white sm:text-[22px]">
                    Standards and punctuality briefing
                  </p>
                  <p className="mt-1 max-w-[44ch] text-[14px] text-white/90">
                    How Castiel cleaners prepare before every visit and deliver a consistent finish.
                  </p>
                </div>

                {!videoMissing && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute expectations video" : "Mute expectations video"}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#0f1620]/60 text-white backdrop-blur-sm transition-colors hover:bg-[#0f1620]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4.5 w-4.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4.5 w-4.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={togglePlayback}
                      aria-label={isPlaying ? "Pause expectations video" : "Play expectations video"}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/95 text-[#0f1620] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {isPlaying ? (
                        <Pause className="h-4.5 w-4.5 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="h-4.5 w-4.5 translate-x-[1px] fill-current" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cleaner FAQ reusing Home FaqSection */}
      <div className="bg-[#f7f8fa] pt-10">
        <FaqSection
          heading="Questions from cleaners"
          items={CLEANER_FAQ_ITEMS}
          onContactNavigate={onContactNavigate}
        />
      </div>
    </main>
  );
}
