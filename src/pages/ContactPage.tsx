import { SpeakWithUsSection } from "../components/SpeakWithUsSection";

export function ContactPage() {
  return (
    <main id="top" className="overflow-x-clip bg-[#f7f8fa]">
      <SpeakWithUsSection
        id="contact-speak"
        headingAs="h1"
        defaultOpenCalendar={true}
      />
    </main>
  );
}
