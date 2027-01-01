import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I book a cleaner?",
    answer:
      "Share your location, home size, number of rooms, cleaning type, and phone number on our booking page. We review your details and reach out to confirm your visit.",
  },
  {
    question: "What recurring plans are available?",
    answer:
      "You can book 4× or 5× monthly recurring visits, plus one-time resets, deep cleans, and move-in or move-out cleaning.",
  },
  {
    question: "How are cleaners verified?",
    answer:
      "Every applicant submits identity verification including NIN checks and references before being paired with households on Castiel.",
  },
  {
    question: "When do I see pricing and pay?",
    answer:
      "We share your booking summary and total after matching and before payment is confirmed.",
  },
  {
    question: "Can I update my booking details?",
    answer:
      "Yes. You can edit any answered tile before sending your request, or message our team if your schedule changes.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We serve apartments across key Nigerian neighborhoods including Ikeja, Yaba, Lekki, Surulere, and Akure (such as Oda Road).",
  },
];

export function FaqSection({
  onContactNavigate,
  items = DEFAULT_FAQ_ITEMS,
  heading = "Frequently asked questions",
}: {
  onContactNavigate: () => void;
  items?: FaqItem[];
  heading?: string;
}) {
  return (
    <section
      id="faq"
      className="mx-auto max-w-[1180px] px-5 pt-10 pb-20 sm:px-8 sm:pb-24 lg:pb-28"
      aria-labelledby="faq-heading"
    >
      <div className="grid gap-10 rounded-[26px] border border-[#e6e9f0] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(15,22,32,0.14)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-display max-w-[12ch] text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0f1620] sm:text-[38px]"
          >
            {heading}
          </h2>

          <div>
            <p className="text-[15px] font-semibold text-[#0f1620]">
              Still have a question?
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#4a5462]">
              Reach our team by phone, social channels, or Calendly.
            </p>
            <a
              href="/company#speak-with-us"
              onClick={(e) => {
                e.preventDefault();
                onContactNavigate();
              }}
              className="castiel-btn mt-4 inline-flex min-h-[44px] items-center px-5 py-2.5 text-[14px] font-medium whitespace-nowrap"
            >
              Contact us
            </a>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="space-y-3 lg:col-span-8"
        >
          {items.map((item, idx) => (
            <AccordionItem key={item.question} value={`item-${idx}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
