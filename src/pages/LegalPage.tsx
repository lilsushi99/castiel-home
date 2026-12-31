export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const isPrivacy = type === "privacy";

  return (
    <main id="top" className="bg-[#f7f8fa] py-16 sm:py-24">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <h1 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0f1620]">
          {isPrivacy ? "Privacy policy" : "Terms of service"}
        </h1>
        <p className="mt-3 text-[14px] text-[#4a5462]">
          Last updated December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15.5px] leading-[1.68] text-[#4a5462]">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Information we collect
                </h2>
                <p className="mt-2">
                  When you request a cleaner, Castiel collects the location, apartment size,
                  number of rooms, service type, cadence, and phone or WhatsApp number you provide.
                  Cleaners applying to join submit contact details and verification records such as NIN.
                </p>
              </section>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  How we use booking details
                </h2>
                <p className="mt-2">
                  Your details are used strictly to match your household with a cleaner, confirm
                  your schedule, share arrival notices, and coordinate support.
                </p>
              </section>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Consent and updates
                </h2>
                <p className="mt-2">
                  Booking details are never shared publicly without consent. You may request edits
                  or removal of your stored information by contacting our team directly.
                </p>
              </section>
              <section id="cookies">
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Cookies and local storage
                </h2>
                <p className="mt-2">
                  Castiel uses essential browser storage strictly to remember your booking request
                  progress while signing in and to keep the interface responsive.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Booking requests and confirmation
                </h2>
                <p className="mt-2">
                  Submitting a request on Castiel starts cleaner matching for your area and
                  preferred cadence (4× or 5× monthly recurring, one-time, deep, or move-in/move-out).
                  A booking is confirmed only after account verification and payment confirmation.
                </p>
              </section>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Cleaner onboarding and standards
                </h2>
                <p className="mt-2">
                  Independent cleaners and partner agencies agree to complete identity checks,
                  arrive punctually, follow agreed room checklists, and respect customer homes.
                </p>
              </section>
              <section>
                <h2 className="font-display text-[20px] font-semibold text-[#0f1620]">
                  Rescheduling and support
                </h2>
                <p className="mt-2">
                  If your plans change, reach Castiel through our Contact page so we can adjust
                  your visit window and notify your assigned cleaner.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
