import { useState } from "react";
import { PixelFadeBand } from "../components/PixelFadeBand";
import { RequestChatStage } from "../components/RequestChatStage";
import { WhatHappensNextSection } from "../components/WhatHappensNextSection";
import { FaqSection, type FaqItem } from "../components/FaqSection";
import type { AppRoute } from "../components/Navbar";

const BOOKING_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does pairing take after I submit?",
    answer:
      "After submitting your location, apartment size, rooms, cleaning cadence, and phone number, we run an initial check and move you to account confirmation.",
  },
  {
    question: "Do I see the cleaner's name before confirming?",
    answer:
      "No. Cleaner profiles and identity details are shown only after your booking is matched and confirmed through your account.",
  },
  {
    question: "When will I see final pricing?",
    answer:
      "Pricing is shared after matching and confirmation, before payment is initiated.",
  },
  {
    question: "Can I book recurring 4× or 5× monthly visits?",
    answer:
      "Yes. Choose Recurring home cleaning during intake and select 4× monthly, 5× monthly, every two weeks, or weekly.",
  },
  {
    question: "How is my phone number used?",
    answer:
      "Your phone or WhatsApp number is used only for updates related to your cleaning booking and arrival notice.",
  },
  {
    question: "Can I edit an answer before submitting?",
    answer:
      "Yes. Click any filled tile in the Your request panel to update your response.",
  },
];

export function FindACleanerPage({
  onContactNavigate,
  onOverlayChange,
  onNavigate,
}: {
  onContactNavigate: () => void;
  onOverlayChange?: (open: boolean) => void;
  onNavigate?: (route: AppRoute) => void;
}) {
  const [overlayOpen, setOverlayOpen] = useState(false);

  const handleOverlayChange = (open: boolean) => {
    setOverlayOpen(open);
    onOverlayChange?.(open);
  };

  return (
    <main id="top" className="bg-[#f7f8fa]">
      <section className="relative overflow-hidden">
        <PixelFadeBand />

        <div className="relative z-10 mx-auto max-w-[1180px] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 sm:pb-14">
          <div className="mx-auto max-w-[680px] text-center">
            <h1 className="font-display text-balance text-[clamp(2.4rem,5vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0f1620]">
              Find a cleaner
            </h1>
            <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-[16.5px] leading-[1.58] text-[#4a5462] sm:text-[17.5px]">
              Tell us your location, home size, rooms, and cleaning cadence so we can pair you with someone nearby.
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <RequestChatStage onOverlayChange={handleOverlayChange} onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      <WhatHappensNextSection paused={overlayOpen} />

      <div className="bg-[#f7f8fa] pt-10">
        <FaqSection
          onContactNavigate={onContactNavigate}
          items={BOOKING_FAQ_ITEMS}
          heading="Booking questions"
        />
      </div>
    </main>
  );
}
