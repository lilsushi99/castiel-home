import { PixelFadeBand } from "../components/PixelFadeBand";
import { RequestChatStage } from "../components/RequestChatStage";
import { WhatHappensNextSection } from "../components/WhatHappensNextSection";
import { FaqSection, type FaqItem } from "../components/FaqSection";

const BOOKING_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to match me with a cleaner?",
    answer:
      "[CONFIRM: State the typical matching time — e.g. within 15 minutes during business hours — and what happens for late-night requests.]",
  },
  {
    question: "Do I pay before I see who is coming?",
    answer:
      "[CONFIRM: Confirm that customers see the assigned cleaner's profile and booking total before paying, and list accepted payment methods.]",
  },
  {
    question: "How is my phone number used?",
    answer:
      "Your phone number is used only for this booking, so we can reach you on WhatsApp or by phone with updates about your match and arrival.",
  },
  {
    question: "Can I change my request after answering the questions?",
    answer:
      "Yes. Click any filled tile in the Your request panel to update your address, home size, service, date, or contact details before confirming.",
  },
  {
    question: "What happens if no cleaner is available right away?",
    answer:
      "[CONFIRM: Describe the exact follow-up process when a cleaner cannot be paired immediately — e.g. priority search window and how customers are notified.]",
  },
  {
    question: "What is your cancellation or rescheduling policy?",
    answer:
      "[CONFIRM: Specify the free rescheduling window, cancellation deadline, and any applicable fees.]",
  },
];

export function FindACleanerPage({ onContact }: { onContact: () => void }) {
  return (
    <main id="top" className="bg-[#f7f8fa]">
      {/* Page top: dissolving square pixel band + centred heading & supporting text */}
      <section className="relative overflow-hidden">
        <PixelFadeBand />

        <div className="relative z-10 mx-auto max-w-[1180px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-14">
          <div className="mx-auto max-w-[680px] text-center">
            <h1 className="font-display text-balance text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0f1620]">
              Find a cleaner
            </h1>
            <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-[16.5px] leading-[1.58] text-[#4a5462] sm:text-[17.5px]">
              Answer a few quick questions and we will match you with a cleaner
              near you.
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <RequestChatStage />
          </div>
        </div>
      </section>

      {/* What happens next: 5 Paper Shaders MeshGradient cards */}
      <WhatHappensNextSection />

      {/* Reused FAQ component with booking-specific questions */}
      <div className="bg-[#f7f8fa] pt-10">
        <FaqSection
          onContact={onContact}
          items={BOOKING_FAQ_ITEMS}
          heading="Booking questions"
        />
      </div>
    </main>
  );
}
