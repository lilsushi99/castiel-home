import { ArrowUpRight, TrendingUp, User } from "lucide-react";
import { CASTIEL_CONFIG } from "../lib/config";

const INVESTOR_CARDS = [
  {
    title: "The problem",
    body: "Households in Nigerian cities still rely on informal referrals and unverified contacts for recurring apartment cleaning—dealing with missed visits, inconsistent standards, and safety concerns. On the other side, dependable cleaners and small teams lack steady, predictable monthly income.",
    note: "Verified city-level market sizing: [CONFIRM]",
  },
  {
    title: "What we are building",
    body: "Castiel pairs households on 4× and 5× monthly subscriptions—plus one-time, deep, and move-in cleans—with NIN-verified independent cleaners and local agencies near them. Clear checklists, recurring schedules, and direct payouts make both sides more dependable.",
    note: "Active households & retention figures: [CONFIRM]",
  },
  {
    title: "Where investment goes",
    body: "Capital goes toward cleaner verification and onboarding capacity, local city operations, matching and payout reliability, and expanding into additional Nigerian neighborhoods with disciplined unit economics.",
    note: "Target round size & allocation breakdown: [CONFIRM]",
  },
];

function BookCallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={CASTIEL_CONFIG.contact.calendlyHref}
      target="_blank"
      rel="noreferrer"
      className={`castiel-btn inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap px-6 py-3 text-[15px] font-medium ${className}`}
    >
      Book a call
      <span
        aria-hidden="true"
        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0f1620] text-white"
      >
        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4]" />
      </span>
    </a>
  );
}

export function BecomePartnerPage() {
  const leadFounder = CASTIEL_CONFIG.founders[0];

  return (
    <main id="top" className="bg-[#f7f8fa]">
      {/* Section 1: Centered hero modeled on Aelixa reference (no eyebrows, no logo strip, no yellow) */}
      <section className="mx-auto max-w-[1180px] px-5 pt-20 pb-20 text-center sm:px-8 sm:pt-28 sm:pb-24">
        <h1 className="font-display mx-auto max-w-[18ch] text-balance text-[clamp(2.45rem,5.4vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.038em] text-[#0f1620]">
          Help us build home care{" "}
          <span className="text-[#646e7d]">
            people can depend on{" "}
            <span
              aria-hidden="true"
              className="inline-flex h-[0.76em] w-[0.76em] translate-y-[-0.06em] items-center justify-center rounded-[10px] bg-[#5258f2] align-middle text-white shadow-[0_10px_24px_-10px_rgba(82,88,242,0.55)]"
            >
              <TrendingUp className="h-[0.52em] w-[0.52em] stroke-[2.4]" />
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-[52ch] text-pretty text-[16.5px] leading-[1.6] text-[#4a5462] sm:text-[17.5px]">
          We are partnering with angel and venture investors who want to back dependable recurring home services across Nigerian cities.
        </p>

        <div className="mt-9 flex justify-center">
          <BookCallButton />
        </div>
      </section>

      {/* Section 2: Two large cards — dark thesis card + real founder photo slot with 2 small fact tiles */}
      <section className="mx-auto max-w-[1180px] px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[24px] bg-[#0f1620] p-7 text-white shadow-[0_24px_60px_-28px_rgba(15,22,32,0.45)] sm:p-10 lg:col-span-7">
            <div>
              <h2 className="font-display max-w-[16ch] text-balance text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
                Why we are building Castiel
              </h2>
              <div className="mt-6 space-y-4 text-[16px] leading-[1.68] text-[#cbd5e1] sm:text-[17px]">
                <p>
                  Home cleaning in Nigeria is a high-frequency household need, yet most bookings still happen through fragile word-of-mouth chats with no clear standard, no identity checks, and no predictable schedule.
                </p>
                <p>
                  We believe recurring subscriptions change the economics for everyone: households get the same reliable care each month without repeating themselves, and cleaners gain steadier, safer work close to home.
                </p>
                <p>
                  We are focused on operational quality first—city by city, neighborhood by neighborhood—before scaling broadly.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-white/12 pt-5 text-[14px] text-[#94a3b8]">
              Stage &amp; raising details: [CONFIRM]
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#dfe4ec] bg-white p-5 shadow-[0_18px_48px_-26px_rgba(15,22,32,0.18)] sm:p-6 lg:col-span-5">
            <div className="relative flex-1 min-h-[280px] overflow-hidden rounded-[18px] bg-[#eef0f3]">
              {leadFounder.photoSrc ? (
                <img
                  src={leadFounder.photoSrc}
                  alt={`${leadFounder.name}, ${leadFounder.role} at Castiel`}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center px-6 text-center text-[#646e7d]">
                  <User className="h-14 w-14 stroke-[1.35] opacity-60" aria-hidden="true" />
                  <p className="mt-3 font-display text-[17px] font-semibold text-[#0f1620]">
                    {leadFounder.name}
                  </p>
                  <p className="mt-0.5 text-[13.5px] text-[#4a5462]">{leadFounder.role}</p>
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[16px] border border-[#dfe4ec] bg-[#f7f8fa] p-4">
                <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                  [CONFIRM]
                </p>
                <p className="mt-1 text-[13px] leading-snug text-[#4a5462]">
                  Cities currently operating
                </p>
              </div>
              <div className="rounded-[16px] border border-[#dfe4ec] bg-[#f7f8fa] p-4">
                <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                  [CONFIRM]
                </p>
                <p className="mt-1 text-[13px] leading-snug text-[#4a5462]">
                  Verified cleaners &amp; active plans
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Three cards + Book a call */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid gap-6 md:grid-cols-3">
          {INVESTOR_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-[22px] border border-[#dfe4ec] bg-white p-6 shadow-[0_14px_36px_-24px_rgba(15,22,32,0.14)] sm:p-7"
            >
              <div>
                <h2 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.025em] text-[#0f1620]">
                  {card.title}
                </h2>
                <p className="mt-3.5 text-[15px] leading-[1.65] text-[#4a5462]">
                  {card.body}
                </p>
              </div>
              <p className="mt-6 border-t border-[#eef0f3] pt-4 text-[13px] font-medium text-[#646e7d]">
                {card.note}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <BookCallButton />
        </div>
      </section>
    </main>
  );
}
