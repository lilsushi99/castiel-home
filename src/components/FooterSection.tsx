import type { MouseEvent } from "react";
import { Instagram } from "lucide-react";
import { CastielMark, LinkedInMark } from "./BrandMark";
import { FooterGradient } from "./FooterGradient";
import type { AppRoute } from "./Navbar";
import { CASTIEL_CONFIG } from "../lib/config";

export function FooterSection({
  onNavigate,
}: {
  onNavigate: (route: AppRoute, hash?: string) => void;
}) {
  const linkTo = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  const linkClass =
    "inline-flex min-h-[40px] items-center text-[14.5px] font-medium text-[#d9d8ff] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:rounded";

  return (
    <footer
      className="relative isolate w-full overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #07071a 0%, #0d1035 30%, #2c46d1 58%, #5f66f5 78%, #e6e7ff 100%)",
      }}
    >
      <FooterGradient />

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 pt-16 pb-6 sm:px-8 sm:pt-20 lg:pt-24">
        {/* Top layout matching Opnest reference: left brand block, right 3 columns */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left: logo + name, one line of text under it, social icons */}
          <div className="max-w-[340px]">
            <a
              href="/"
              onClick={(e) => linkTo(e, "/", "top")}
              className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-[24px] font-semibold tracking-[-0.025em] text-white"
            >
              <CastielMark className="h-8 w-8" size={32} />
              Castiel
            </a>
            <p className="mt-3 text-[15px] leading-[1.55] text-[#d9d8ff]">
              Dependable recurring home cleaning built for Nigerian households.
            </p>

            <div className="mt-5 flex items-center gap-1">
              <a
                href={CASTIEL_CONFIG.contact.twitterHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Castiel on X"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#d9d8ff] transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={CASTIEL_CONFIG.contact.instagramHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Castiel on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#d9d8ff] transition-colors hover:bg-white/10 hover:text-white"
              >
                <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={CASTIEL_CONFIG.contact.linkedinHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Castiel on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#d9d8ff] transition-colors hover:bg-white/10 hover:text-white"
              >
                <LinkedInMark className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: 3 columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <div>
              <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-white">
                Quick links
              </h3>
              <ul className="mt-3.5 space-y-0.5">
                <li>
                  <a
                    href="/find-a-cleaner"
                    onClick={(e) => linkTo(e, "/find-a-cleaner")}
                    className={linkClass}
                  >
                    Find a cleaner
                  </a>
                </li>
                <li>
                  <a
                    href="/for-cleaners"
                    onClick={(e) => linkTo(e, "/for-cleaners")}
                    className={linkClass}
                  >
                    For cleaners
                  </a>
                </li>
                <li>
                  <a
                    href="/#services"
                    onClick={(e) => linkTo(e, "/", "services")}
                    className={linkClass}
                  >
                    Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-white">
                Company
              </h3>
              <ul className="mt-3.5 space-y-0.5">
                <li>
                  <a
                    href="/company"
                    onClick={(e) => linkTo(e, "/company")}
                    className={linkClass}
                  >
                    Our story
                  </a>
                </li>
                <li>
                  <a
                    href="/become-a-partner"
                    onClick={(e) => linkTo(e, "/become-a-partner")}
                    className={linkClass}
                  >
                    Become a partner
                  </a>
                </li>
                <li>
                  <a
                    href="/company/contact"
                    onClick={(e) => linkTo(e, "/company/contact")}
                    className={linkClass}
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-white">
                Legal
              </h3>
              <ul className="mt-3.5 space-y-0.5">
                <li>
                  <a
                    href="/legal/privacy"
                    onClick={(e) => linkTo(e, "/legal/privacy")}
                    className={linkClass}
                  >
                    Privacy policy
                  </a>
                </li>
                <li>
                  <a
                    href="/legal/terms"
                    onClick={(e) => linkTo(e, "/legal/terms")}
                    className={linkClass}
                  >
                    Terms of service
                  </a>
                </li>
                <li>
                  <a
                    href="/legal/privacy#cookies"
                    onClick={(e) => linkTo(e, "/legal/privacy", "cookies")}
                    className={linkClass}
                  >
                    Cookie policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Centered copyright */}
        <p className="mt-16 text-center text-[14px] font-medium text-[#d9d8ff] sm:mt-20">
          © 2026 Castiel
        </p>
      </div>

      {/* Enormous edge-to-edge CASTIEL wordmark in #07071a over pale lavender bottom */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full select-none overflow-x-clip px-2 pt-3 pb-2 leading-none sm:px-4"
      >
        <p
          className="font-display whitespace-nowrap text-center font-bold uppercase tracking-[-0.045em] text-[#07071a]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(4.2rem, 22vw, 20.5rem)",
            lineHeight: 0.86,
            opacity: "var(--footer-wordmark-opacity)",
          }}
        >
          CASTIEL
        </p>
      </div>
    </footer>
  );
}
