import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CASTIEL_CONFIG } from "../lib/config";
import { CalBookingEmbed } from "./CalBookingEmbed";
import { GridCrosshairFrame } from "./GridCrosshair";

import type { ReactNode } from "react";

interface SpeakWithUsSectionProps {
  defaultOpenCalendar?: boolean;
  headingAs?: "h1" | "h2";
  id?: string;
  children?: ReactNode;
}

export function SpeakWithUsSection({
  defaultOpenCalendar = false,
  headingAs = "h2",
  id = "speak-with-us",
  children,
}: SpeakWithUsSectionProps) {
  const [calendarOpen, setCalendarOpen] = useState(defaultOpenCalendar);
  const reduceMotion = useReducedMotion();
  const Heading = headingAs;

  const secondaryActionClass =
    "inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#dfe4ec] bg-white px-5 py-2.5 text-[14px] font-medium text-[#0f1620] transition-colors hover:border-[#0f1620]/30 hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]";

  return (
    <section
      id={id}
      className="border-y border-[#dfe4ec] bg-white"
    >
      <div className="mx-auto max-w-[1180px] border-x border-[#dfe4ec]">
        {/* Header band framed with corner + crosshairs */}
        <div className="relative px-5 py-16 text-center sm:px-8 sm:py-20">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <Heading className="font-display mx-auto max-w-[18ch] text-balance text-[clamp(2.2rem,4.8vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0f1620]">
            Speak with us
          </Heading>
          <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-[16px] leading-[1.6] text-[#4a5462]">
            Schedule a call with our team for home cleaning plans, estate partnerships, or investment inquiries, or message us directly below.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCalendarOpen((prev) => !prev)}
              aria-expanded={calendarOpen}
              aria-controls={`${id}-calendar`}
              className="castiel-btn inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap px-6 py-3 text-[15px] font-medium"
            >
              <Calendar className="h-4 w-4 stroke-[2.25]" aria-hidden="true" />
              {calendarOpen ? "Hide booking calendar" : "Book a call with us"}
            </button>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`mailto:${CASTIEL_CONFIG.contact.email}`}
                className={secondaryActionClass}
              >
                <Mail className="h-4 w-4 text-[#2c46d1]" aria-hidden="true" />
                Email
              </a>
              <a
                href={CASTIEL_CONFIG.contact.instagramHref}
                target="_blank"
                rel="noreferrer"
                className={secondaryActionClass}
              >
                <Instagram className="h-4 w-4 text-[#0f1620]" aria-hidden="true" />
                Instagram
              </a>
              <a
                href={CASTIEL_CONFIG.contact.phoneHref}
                className={secondaryActionClass}
              >
                <Phone className="h-4 w-4 text-[#0f1620]" aria-hidden="true" />
                Phone call
              </a>
              <a
                href={CASTIEL_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={secondaryActionClass}
              >
                <MessageCircle className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Inline Cal.com picker framed beneath crosshair rule */}
        <AnimatePresence initial={false}>
          {calendarOpen && (
            <motion.div
              id={`${id}-calendar`}
              key="cal-panel"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }
              className="overflow-hidden border-t border-[#dfe4ec]"
            >
              <div className="relative bg-[#f7f8fa] px-4 py-8 sm:px-8 sm:py-12">
                <div className="mx-auto max-w-[880px]">
                  <CalBookingEmbed />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {children}
      </div>
    </section>
  );
}
