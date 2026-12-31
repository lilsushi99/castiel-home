import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CastielMark } from "./BrandMark";

export type AppRoute = "/" | "/find-a-cleaner";

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onSignIn: () => void;
  onPartner: () => void;
  onRequestCleaner: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  onSignIn,
  onPartner,
  onRequestCleaner,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const isFindCleaner = currentRoute === "/find-a-cleaner";

  return (
    <>
      <header className="castiel-nav-glass sticky top-0 z-40">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-[18px] font-semibold tracking-[-0.025em] text-[#0f1620]"
          >
            <CastielMark className="h-5 w-5" />
            <span className="font-display">Castiel</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-[14px] font-medium text-[#1b2432] md:flex"
          >
            <a
              href="/find-a-cleaner"
              aria-current={isFindCleaner ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/find-a-cleaner")}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-[#2c46d1] ${
                isFindCleaner ? "font-semibold text-[#2c46d1]" : "text-[#1b2432]"
              }`}
            >
              Find a cleaner
            </a>
            <a
              href="/#for-cleaners"
              onClick={(e) => handleNavClick(e, "/", "for-cleaners")}
              className="shrink-0 whitespace-nowrap text-[#1b2432] transition-colors hover:text-[#2c46d1]"
            >
              For cleaners
            </a>
            <a
              href="/#company"
              onClick={(e) => handleNavClick(e, "/", "company")}
              className="shrink-0 whitespace-nowrap text-[#1b2432] transition-colors hover:text-[#2c46d1]"
            >
              Company
            </a>
            <button
              type="button"
              onClick={onPartner}
              className="shrink-0 cursor-pointer whitespace-nowrap text-[#1b2432] transition-colors hover:text-[#2c46d1]"
            >
              Become a partner
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onSignIn}
              className="hidden min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-[9px] border border-[#0f1620]/14 bg-white/85 px-4 py-2 text-[14px] font-medium text-[#0f1620] shadow-[0_1px_2px_rgba(15,22,32,0.06)] transition-colors hover:bg-white md:inline-flex md:items-center"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[9px] border border-[#0f1620]/14 bg-white/85 text-[#0f1620] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0f1620]/40 backdrop-blur-[2px] md:hidden"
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
                <span className="flex items-center gap-2 font-display text-[18px] font-semibold text-[#0f1620]">
                  <CastielMark className="h-5 w-5" />
                  Castiel
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#e3e7ee] text-[#0f1620]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col space-y-2 text-[16px] font-medium text-[#0f1620]">
                <a
                  href="/find-a-cleaner"
                  aria-current={isFindCleaner ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/find-a-cleaner")}
                  className={`min-h-[44px] rounded-lg px-3 py-2.5 ${
                    isFindCleaner
                      ? "bg-[#eef2ff] font-semibold text-[#2c46d1]"
                      : "hover:bg-[#f7f8fa]"
                  }`}
                >
                  Find a cleaner
                </a>
                <a
                  href="/#for-cleaners"
                  onClick={(e) => handleNavClick(e, "/", "for-cleaners")}
                  className="min-h-[44px] rounded-lg px-3 py-2.5 hover:bg-[#f7f8fa]"
                >
                  For cleaners
                </a>
                <a
                  href="/#company"
                  onClick={(e) => handleNavClick(e, "/", "company")}
                  className="min-h-[44px] rounded-lg px-3 py-2.5 hover:bg-[#f7f8fa]"
                >
                  Company
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onPartner();
                  }}
                  className="min-h-[44px] cursor-pointer rounded-lg px-3 py-2.5 text-left hover:bg-[#f7f8fa]"
                >
                  Become a partner
                </button>
              </nav>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignIn();
                }}
                className="min-h-[46px] w-full cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#0f1620]"
              >
                Sign in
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
