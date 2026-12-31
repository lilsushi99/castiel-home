import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { CastielMark } from "./BrandMark";

export type AppRoute =
  | "/"
  | "/find-a-cleaner"
  | "/for-cleaners"
  | "/cleaners/apply"
  | "/company"
  | "/company/contact"
  | "/become-a-partner"
  | "/legal/privacy"
  | "/legal/terms"
  | "/404";

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onSignIn: () => void;
  onRequestCleaner: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  onSignIn,
  onRequestCleaner,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  // Active route indicated strictly via 100% text opacity (no underline indicator)
  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? "text-[#0f1620] font-semibold"
        : "text-[#0f1620]/60 hover:text-[#0f1620] font-medium"
    }`;

  const isForCleanersActive =
    currentRoute === "/for-cleaners" || currentRoute === "/cleaners/apply";
  const isCompanyActive =
    currentRoute === "/company" || currentRoute === "/company/contact";
  const isPartnerActive = currentRoute === "/become-a-partner";

  return (
    <>
      <header className="castiel-nav-glass sticky top-0 z-40">
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/", "top")}
            aria-label="Castiel home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[19px] font-semibold tracking-[-0.025em] text-[#0f1620]"
          >
            <CastielMark className="h-7 w-7" size={28} />
            Castiel
          </a>

          <nav
            className="hidden items-center gap-7 text-[14px] lg:flex"
            aria-label="Primary"
          >
            <a
              href="/find-a-cleaner"
              aria-current={currentRoute === "/find-a-cleaner" ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/find-a-cleaner")}
              className={navLinkClass(currentRoute === "/find-a-cleaner")}
            >
              Find a cleaner
            </a>

            <a
              href="/for-cleaners"
              aria-current={isForCleanersActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/for-cleaners")}
              className={navLinkClass(isForCleanersActive)}
            >
              <span className="relative inline-flex items-center">
                <span className="absolute right-0 -top-[14px] whitespace-nowrap rounded-[6px] bg-[#bbf7d0] px-1.5 py-[1px] text-[9.5px] font-semibold leading-tight tracking-[0.01em] text-[#14532d]">
                  We’re hiring
                </span>
                For cleaners
              </span>
            </a>

            <a
              href="/company"
              aria-current={isCompanyActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/company")}
              className={navLinkClass(isCompanyActive)}
            >
              Company
            </a>

            <a
              href="/become-a-partner"
              aria-current={isPartnerActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/become-a-partner")}
              className={navLinkClass(isPartnerActive)}
            >
              Become a partner
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onSignIn}
              className="castiel-btn-charcoal hidden min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap px-5 py-2 text-[14px] font-medium lg:inline-flex lg:items-center"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[9px] border border-[#0f1620]/14 bg-white/90 text-[#0f1620] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0f1620]/45 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-[min(320px,86vw)] flex-col justify-between bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between">
                <a
                  href="/"
                  onClick={(e) => handleNavClick(e, "/", "top")}
                  className="flex items-center gap-2.5 font-display text-[18px] font-semibold text-[#0f1620]"
                >
                  <CastielMark className="h-7 w-7" size={28} />
                  Castiel
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[9px] border border-[#dfe4ec] text-[#0f1620]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-1.5 text-[16px]" aria-label="Mobile">
                <a
                  href="/find-a-cleaner"
                  aria-current={currentRoute === "/find-a-cleaner" ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/find-a-cleaner")}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 transition-colors ${
                    currentRoute === "/find-a-cleaner"
                      ? "bg-[#f4f5f7] font-semibold text-[#0f1620]"
                      : "font-medium text-[#0f1620]/60 hover:bg-[#f7f8fa] hover:text-[#0f1620]"
                  }`}
                >
                  Find a cleaner
                </a>

                <a
                  href="/for-cleaners"
                  aria-current={isForCleanersActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/for-cleaners")}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 pt-5 pb-2 transition-colors ${
                    isForCleanersActive
                      ? "bg-[#f4f5f7] font-semibold text-[#0f1620]"
                      : "font-medium text-[#0f1620]/60 hover:bg-[#f7f8fa] hover:text-[#0f1620]"
                  }`}
                >
                  <span className="relative inline-flex items-center">
                    <span className="absolute right-0 -top-[16px] whitespace-nowrap rounded-[6px] bg-[#bbf7d0] px-1.5 py-[1px] text-[10px] font-semibold leading-tight text-[#14532d]">
                      We’re hiring
                    </span>
                    For cleaners
                  </span>
                </a>

                <a
                  href="/company"
                  aria-current={isCompanyActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/company")}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 transition-colors ${
                    isCompanyActive
                      ? "bg-[#f4f5f7] font-semibold text-[#0f1620]"
                      : "font-medium text-[#0f1620]/60 hover:bg-[#f7f8fa] hover:text-[#0f1620]"
                  }`}
                >
                  Company
                </a>

                <a
                  href="/become-a-partner"
                  aria-current={isPartnerActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/become-a-partner")}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 transition-colors ${
                    isPartnerActive
                      ? "bg-[#f4f5f7] font-semibold text-[#0f1620]"
                      : "font-medium text-[#0f1620]/60 hover:bg-[#f7f8fa] hover:text-[#0f1620]"
                  }`}
                >
                  Become a partner
                </a>
              </nav>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignIn();
                }}
                className="castiel-btn-charcoal min-h-[46px] w-full cursor-pointer px-4 py-2.5 text-[14.5px] font-medium"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestCleaner();
                }}
                className="castiel-btn min-h-[46px] w-full cursor-pointer px-4 py-2.5 text-[14.5px] font-medium"
              >
                Request a cleaner
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
