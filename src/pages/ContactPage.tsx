import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { pushActivityEvent } from "../lib/activityStore";
import { SpeakWithUsSection } from "../components/SpeakWithUsSection";
import { GridCrosshairFrame } from "../components/GridCrosshair";

export function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter your name.");
      return;
    }
    if (contact.trim().length < 5) {
      setError("Enter your email or phone number.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Tell us briefly how we can help.");
      return;
    }
    setError(null);
    setSent(true);
    pushActivityEvent({
      kind: "request",
      title: "Support inquiry sent",
      detail: `${name.trim()} reached out via Contact page.`,
    });
  };

  return (
    <main id="top" className="overflow-x-clip bg-[#f7f8fa]">
      <SpeakWithUsSection
        id="contact-speak"
        headingAs="h1"
        defaultOpenCalendar={true}
      />

      {/* Optional direct message card below the crosshair calendar */}
      <section className="border-b border-[#dfe4ec] bg-[#f7f8fa]">
        <div className="relative mx-auto max-w-[1180px] border-x border-[#dfe4ec] px-5 py-16 sm:px-8 sm:py-20">
          <GridCrosshairFrame corners={["bl", "br"]} />

          <div className="mx-auto max-w-[680px] rounded-[20px] border border-[#dfe4ec] bg-white p-6 sm:p-10">
            {sent ? (
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ecfbf2] text-[#15803d]">
                  <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-[22px] font-semibold text-[#0f1620]">
                    Message received
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#4a5462]">
                    Thanks for reaching out, {name}. We will reply via {contact}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setMessage("");
                    }}
                    className="mt-4 min-h-[44px] cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] hover:bg-[#eef0f3]"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                  Send a message
                </h2>
                <p className="text-[14.5px] text-[#4a5462]">
                  Prefer writing to us instead of booking a call? Leave a short note and we will get back to you.
                </p>
                <div className="grid gap-4 pt-1 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                    >
                      Email or phone
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0803 000 0000"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-msg"
                    className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 py-2.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                  />
                </div>
                {error && <p className="text-[13px] font-medium text-[#b42318]">{error}</p>}
                <button
                  type="submit"
                  className="castiel-btn min-h-[46px] cursor-pointer px-6 py-2.5 text-[14.5px] font-medium"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
