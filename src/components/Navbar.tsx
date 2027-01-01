import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CastielMark } from "./BrandMark";

export type AppRoute =
  | "/"
  | "/find-a-cleaner"
  | "/for-cleaners"
  | "/cleaners/apply"
  | "/cleaners/sign-up"
  | "/cleaners/sign-in"
  | "/sign-up"
  | "/sign-in"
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

function FlipText({ label }: { label: string }) {
  return (
    <span className="nav-flip">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

function HiringTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[6px] bg-[#e6f4ea] px-2 py-[3px] text-[12px] font-medium leading-none text-[#166534] ${className}`}
    >
      We’re hiring
    </span>
  );
}

function MenuLinesIcon({ open, reduceMotion }: { open: boolean; reduceMotion: boolean | null }) {
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <span className="relative block h-4 w-[26px]" aria-hidden="true">
      <motion.span
        initial={false}
        animate={open ? { y: 0, rotate: 45 } : { y: -4.5, rotate: 0 }}
        transition={transition}
        className="absolute top-1/2 left-0 block h-[1.5px] w-[26px] -translate-y-1/2 bg-[#0f1620]"
      />
      <motion.span
        initial={false}
        animate={open ? { y: 0, rotate: -45 } : { y: 4.5, rotate: 0 }}
        transition={transition}
        className="absolute top-1/2 left-0 block h-[1.5px] w-[26px] -translate-y-1/2 bg-[#0f1620]"
      />
    </span>
  );
}

export function Navbar({
  currentRoute,
  onNavigate,
  onSignIn,
  onRequestCleaner,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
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
        : "text-[#0f1620]/65 hover:text-[#0f1620] font-medium"
    }`;

  const isForCleanersActive =
    currentRoute === "/for-cleaners" || currentRoute === "/cleaners/apply";
  const isCompanyActive =
    currentRoute === "/company" || currentRoute === "/company/contact";
  const isPartnerActive = currentRoute === "/become-a-partner";

  return (
    <>
      <header className="castiel-nav-glass sticky top-0 z-50">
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
              <FlipText label="Find a cleaner" />
            </a>

            <a
              href="/for-cleaners"
              aria-current={isForCleanersActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/for-cleaners")}
              className={`${navLinkClass(isForCleanersActive)} gap-[6px]`}
            >
              <FlipText label="For cleaners" />
              <HiringTag />
            </a>

            <a
              href="/company"
              aria-current={isCompanyActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/company")}
              className={navLinkClass(isCompanyActive)}
            >
              <FlipText label="Company" />
            </a>

            <a
              href="/become-a-partner"
              aria-current={isPartnerActive ? "page" : undefined}
              onClick={(e) => handleNavClick(e, "/become-a-partner")}
              className={navLinkClass(isPartnerActive)}
            >
              <FlipText label="Become a partner" />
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
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#0f1620] lg:hidden"
            >
              <MenuLinesIcon open={mobileMenuOpen} reduceMotion={reduceMotion} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-0 top-[68px] z-40 flex justify-end bg-[#0f1620]/30 backdrop-blur-[2px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
              className="flex h-full w-full flex-col justify-between bg-white px-5 pb-6 shadow-2xl sm:max-w-[420px]"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="mt-2 flex flex-col" aria-label="Mobile">
                <a
                  href="/"
                  aria-current={currentRoute === "/" ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/", "top")}
                  className={`flex min-h-[58px] w-full items-center border-b border-[#e8ecf2] text-[20px] tracking-[-0.015em] transition-colors ${
                    currentRoute === "/"
                      ? "font-semibold text-[#0f1620]"
                      : "font-normal text-[#0f1620]/80 hover:text-[#0f1620]"
                  }`}
                >
                  Home
                </a>

                <a
                  href="/find-a-cleaner"
                  aria-current={currentRoute === "/find-a-cleaner" ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/find-a-cleaner")}
                  className={`flex min-h-[58px] w-full items-center border-b border-[#e8ecf2] text-[20px] tracking-[-0.015em] transition-colors ${
                    currentRoute === "/find-a-cleaner"
                      ? "font-semibold text-[#0f1620]"
                      : "font-normal text-[#0f1620]/80 hover:text-[#0f1620]"
                  }`}
                >
                  Find a cleaner
                </a>

                <a
                  href="/for-cleaners"
                  aria-current={isForCleanersActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/for-cleaners")}
                  className={`flex min-h-[58px] w-full items-center gap-[8px] border-b border-[#e8ecf2] text-[20px] tracking-[-0.015em] transition-colors ${
                    isForCleanersActive
                      ? "font-semibold text-[#0f1620]"
                      : "font-normal text-[#0f1620]/80 hover:text-[#0f1620]"
                  }`}
                >
                  <span>For cleaners</span>
                  <HiringTag />
                </a>

                <a
                  href="/company"
                  aria-current={isCompanyActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/company")}
                  className={`flex min-h-[58px] w-full items-center border-b border-[#e8ecf2] text-[20px] tracking-[-0.015em] transition-colors ${
                    isCompanyActive
                      ? "font-semibold text-[#0f1620]"
                      : "font-normal text-[#0f1620]/80 hover:text-[#0f1620]"
                  }`}
                >
                  Company
                </a>

                <a
                  href="/become-a-partner"
                  aria-current={isPartnerActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, "/become-a-partner")}
                  className={`flex min-h-[58px] w-full items-center border-b border-[#e8ecf2] text-[20px] tracking-[-0.015em] transition-colors ${
                    isPartnerActive
                      ? "font-semibold text-[#0f1620]"
                      : "font-normal text-[#0f1620]/80 hover:text-[#0f1620]"
                  }`}
                >
                  Become a partner
                </a>
              </nav>

              <div className="border-t border-[#e8ecf2] pt-4">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignIn();
                    }}
                    className="castiel-btn-charcoal min-h-[46px] w-full cursor-pointer whitespace-nowrap px-3 py-2.5 text-[14px] font-medium"
                  >
                    Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onRequestCleaner();
                    }}
                    className="castiel-btn min-h-[46px] w-full cursor-pointer whitespace-nowrap px-3 py-2.5 text-[14px] font-medium"
                  >
                    Request a cleaner
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
