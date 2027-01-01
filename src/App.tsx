import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ListChecks, Clock, Star } from "lucide-react";
import { GoogleMark } from "./components/BrandMark";
import { Navbar, type AppRoute } from "./components/Navbar";
import { PixelGridBackground } from "./components/PixelGridBackground";
import { HowItWorksPanel } from "./components/HowItWorksPanel";
import { RecentBookingsPanel } from "./components/RecentBookingsPanel";
import { AboutSection } from "./components/AboutSection";
import { HowCastielWorksSection } from "./components/HowCastielWorksSection";
import { ServicesSection } from "./components/ServicesSection";
import { BecomeCleanerSection } from "./components/BecomeCleanerSection";
import { FaqSection } from "./components/FaqSection";
import { FooterSection } from "./components/FooterSection";
import { GoogleReviewsModal } from "./components/GoogleReviewsModal";
import { SimpleActionModal, type ActionModalMode } from "./components/SimpleActionModal";
import { VideoWidget } from "./components/VideoWidget";
import { IntercomWidget } from "./components/IntercomWidget";
import { FindACleanerPage } from "./pages/FindACleanerPage";
import { ForCleanersPage } from "./pages/ForCleanersPage";
import { AuthPage } from "./pages/AuthPage";
import { CompanyPage } from "./pages/CompanyPage";
import { ContactPage } from "./pages/ContactPage";
import { BecomePartnerPage } from "./pages/BecomePartnerPage";
import { LegalPage } from "./pages/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CASTIEL_CONFIG } from "./lib/config";
import { applyRouteSeo } from "./lib/seo";

// Preserved 3D hero icons gated behind CASTIEL_CONFIG.showHero3DCharacters
const ICON_SPRAY = "/src/assets/images/castiel_icon_spray.png";
const ICON_SUN = "/src/assets/images/castiel_icon_sun.png";

type ShowcaseTab = "how-it-works" | "recent-activities";

function readCurrentRoute(): AppRoute {
  if (typeof window === "undefined") return "/";
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return "/";
  if (path === "/find-a-cleaner") return "/find-a-cleaner";
  if (path === "/for-cleaners") return "/for-cleaners";
  if (
    path === "/cleaners/sign-up" ||
    path === "/cleaners/apply" ||
    path === "/auth/cleaner"
  ) {
    return "/cleaners/sign-up";
  }
  if (path === "/cleaners/sign-in") return "/cleaners/sign-in";
  if (path === "/sign-up") return "/sign-up";
  if (path === "/sign-in") return "/sign-in";
  if (path === "/company") return "/company";
  if (path === "/company/contact") return "/company/contact";
  if (path === "/become-a-partner" || path === "/partner") return "/become-a-partner";
  if (path === "/legal/privacy") return "/legal/privacy";
  if (path === "/legal/terms") return "/legal/terms";
  return "/404";
}

function isAuthRoute(route: AppRoute): boolean {
  return (
    route === "/sign-up" ||
    route === "/sign-in" ||
    route === "/cleaners/sign-up" ||
    route === "/cleaners/sign-in" ||
    route === "/cleaners/apply"
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => readCurrentRoute());
  const [askRole, setAskRole] = useState(false);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("how-it-works");
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [actionModal, setActionModal] = useState<ActionModalMode>(null);
  const [pageOverlayOpen, setPageOverlayOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setPageOverlayOpen(false);
      setAskRole(false);
      setRoute(readCurrentRoute());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    applyRouteSeo(route);
    const hash = window.location.hash.replace(/^#/, "");
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }, [route]);

  const navigate = (nextRoute: AppRoute, hash?: string, opts?: { askRole?: boolean }) => {
    setPageOverlayOpen(false);
    setAskRole(Boolean(opts?.askRole && nextRoute === "/sign-up"));
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (
      window.location.pathname !== nextRoute ||
      window.location.hash !== (hash ? `#${hash}` : "")
    ) {
      window.history.pushState({}, "", targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) =>
        prev === "how-it-works" ? "recent-activities" : "how-it-works"
      );
    }
  };

  const onAuthPage = isAuthRoute(route);
  const anyModalOpen = reviewsOpen || Boolean(actionModal) || pageOverlayOpen || onAuthPage;
  const intercomEnabled = route === "/company" || route === "/for-cleaners";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f7f8fa] text-[#0f1620]">
      {!onAuthPage && (
        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          onSignIn={() => navigate("/sign-up", undefined, { askRole: true })}
          onRequestCleaner={() => navigate("/find-a-cleaner")}
        />
      )}

      {route === "/sign-up" ? (
        <AuthPage
          role="customer"
          mode="signup"
          askRoleOnMount={askRole}
          onRoleResolved={() => setAskRole(false)}
          onNavigate={navigate}
        />
      ) : route === "/sign-in" ? (
        <AuthPage role="customer" mode="signin" onNavigate={navigate} />
      ) : route === "/cleaners/sign-up" || route === "/cleaners/apply" ? (
        <AuthPage role="cleaner" mode="signup" onNavigate={navigate} />
      ) : route === "/cleaners/sign-in" ? (
        <AuthPage role="cleaner" mode="signin" onNavigate={navigate} />
      ) : route === "/find-a-cleaner" ? (
        <FindACleanerPage
          onContactNavigate={() => navigate("/company", "speak-with-us")}
          onOverlayChange={setPageOverlayOpen}
          onNavigate={navigate}
        />
      ) : route === "/for-cleaners" ? (
        <ForCleanersPage
          onApply={() => navigate("/cleaners/sign-up")}
          onContactNavigate={() => navigate("/company", "speak-with-us")}
        />
      ) : route === "/company" ? (
        <CompanyPage onNavigate={navigate} />
      ) : route === "/company/contact" ? (
        <ContactPage />
      ) : route === "/become-a-partner" ? (
        <BecomePartnerPage />
      ) : route === "/legal/privacy" ? (
        <LegalPage type="privacy" />
      ) : route === "/legal/terms" ? (
        <LegalPage type="terms" />
      ) : route === "/404" ? (
        <NotFoundPage onNavigate={navigate} />
      ) : (
        <main id="top">
          {/* HERO */}
          <section className="relative overflow-hidden">
            <PixelGridBackground />

            <div className="relative z-10 mx-auto max-w-[1180px] px-5 pt-12 pb-16 sm:px-8 sm:pt-18 lg:pt-20 lg:pb-20">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-7">
                  {CASTIEL_CONFIG.googleReviewCountLabel && (
                    <button
                      type="button"
                      onClick={() => setReviewsOpen(true)}
                      className="group mb-4 inline-flex min-h-[44px] cursor-pointer flex-wrap items-center gap-x-2 gap-y-1 text-left text-[13.5px] text-[#4a5462] transition-colors hover:text-[#0f1620]"
                      aria-label={`${CASTIEL_CONFIG.googleReviewCountLabel} reviews on Google`}
                    >
                      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-[#d99014] text-[#d99014]" />
                        ))}
                      </span>
                      <span className="tabular-nums font-medium text-[#0f1620]">
                        {CASTIEL_CONFIG.googleReviewCountLabel} reviews on
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0f1620] underline-offset-4 group-hover:underline">
                        <GoogleMark className="h-3.5 w-3.5" />
                        Google
                      </span>
                    </button>
                  )}

                  <h1 className="font-display max-w-[16.5ch] text-left text-balance text-[clamp(2.35rem,4.7vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0f1620]">
                    Let us handle{" "}
                    {/* 3D soap spray icon preserved behind showHero3DCharacters flag for admin toggle */}
                    {CASTIEL_CONFIG.showHero3DCharacters && (
                      <>
                        <img
                          src={ICON_SPRAY}
                          alt=""
                          aria-hidden="true"
                          className="mx-[0.06em] inline-block h-[0.86em] w-auto select-none align-[-0.08em]"
                        />{" "}
                      </>
                    )}
                    the{" "}
                    <span className="inline-block rounded-[10px] bg-[#5258f2] px-[0.22em] py-[0.02em] leading-[1.06] text-white">
                      cleaning
                    </span>{" "}
                    while you take{" "}
                    {/* 3D sun icon preserved behind showHero3DCharacters flag for admin toggle */}
                    {CASTIEL_CONFIG.showHero3DCharacters && (
                      <>
                        <img
                          src={ICON_SUN}
                          alt=""
                          aria-hidden="true"
                          className="mx-[0.05em] inline-block h-[0.84em] w-auto select-none align-[-0.09em]"
                        />{" "}
                      </>
                    )}
                    the{" "}
                    <span className="relative inline-block whitespace-nowrap">
                      day off
                      <svg
                        viewBox="0 0 180 18"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.26em] w-full overflow-visible"
                        preserveAspectRatio="none"
                      >
                        <path
                          d="M2 7.5 C 42 3, 128 2.5, 178 6.5"
                          stroke="#5258f2"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M8 14.5 C 52 10.5, 134 10, 174 13.2"
                          stroke="#5258f2"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          opacity="0.82"
                        />
                      </svg>
                    </span>
                  </h1>
                </div>

                <div className="flex flex-col items-start lg:col-span-5 lg:pt-12">
                  <p className="max-w-[40ch] text-pretty text-[16.5px] leading-[1.58] text-[#4a5462]">
                    Book a recurring 4× or 5× monthly clean, or a one-time reset.
                    We match you with a vetted cleaner and you come back to a spotless apartment.
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate("/find-a-cleaner")}
                    className="castiel-btn mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap px-6 py-3 text-[15px] font-medium"
                  >
                    Request a cleaner
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </button>
                </div>
              </div>

              {/* Exactly 2 Hero Tabs */}
              <div className="mt-12 flex justify-center sm:mt-14">
                <div
                  role="tablist"
                  aria-label="Castiel preview"
                  onKeyDown={handleTabKeyDown}
                  className="inline-flex items-center gap-1 rounded-[12px] border border-[#dfe4ec] bg-[#eef0f3]/95 p-1 backdrop-blur-sm"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "how-it-works"}
                    aria-controls="hero-showcase"
                    onClick={() => setActiveTab("how-it-works")}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[9px] px-4 py-2 text-[14px] font-medium transition-[background-color,color,box-shadow] duration-150 ${
                      activeTab === "how-it-works"
                        ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
                        : "text-[#4a5462] hover:text-[#0f1620]"
                    }`}
                  >
                    <ListChecks className="h-4 w-4 shrink-0" />
                    How it works
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "recent-activities"}
                    aria-controls="hero-showcase"
                    onClick={() => setActiveTab("recent-activities")}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-[9px] px-4 py-2 text-[14px] font-medium transition-[background-color,color,box-shadow] duration-150 ${
                      activeTab === "recent-activities"
                        ? "bg-white text-[#0f1620] shadow-[0_1px_3px_rgba(15,22,32,0.12)]"
                        : "text-[#4a5462] hover:text-[#0f1620]"
                    }`}
                  >
                    <Clock className="h-4 w-4 shrink-0" />
                    Recent activities
                  </button>
                </div>
              </div>

              <div
                id="hero-showcase"
                className="relative mt-5 h-[460px] w-full overflow-hidden rounded-[22px] border border-[#dfe4ec] bg-[#e6eaf0] shadow-[0_24px_60px_-28px_rgba(15,22,32,0.2)] sm:h-[500px]"
              >
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                    activeTab === "how-it-works"
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                  aria-hidden={activeTab !== "how-it-works"}
                >
                  <HowItWorksPanel active={activeTab === "how-it-works"} />
                </div>

                <div
                  className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                    activeTab === "recent-activities"
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                  aria-hidden={activeTab !== "recent-activities"}
                >
                  <RecentBookingsPanel active={activeTab === "recent-activities"} />
                </div>
              </div>
            </div>
          </section>

          <AboutSection />

          <HowCastielWorksSection />

          <ServicesSection />

          <BecomeCleanerSection onApply={() => navigate("/cleaners/sign-up")} />

          <div className="bg-[#f7f8fa] pt-10">
            <FaqSection onContactNavigate={() => navigate("/company", "speak-with-us")} />
          </div>
        </main>
      )}

      {!onAuthPage && <FooterSection onNavigate={navigate} />}

      <GoogleReviewsModal open={reviewsOpen} onClose={() => setReviewsOpen(false)} />
      <SimpleActionModal mode={actionModal} onClose={() => setActionModal(null)} />
      <VideoWidget
        suppressed={anyModalOpen}
        side={intercomEnabled ? "left" : "right"}
      />
      <IntercomWidget
        enabled={intercomEnabled && !anyModalOpen}
        onContactNavigate={() => navigate("/company", "speak-with-us")}
      />
    </div>
  );
}
