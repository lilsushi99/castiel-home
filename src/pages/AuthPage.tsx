import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { CastielMark, GoogleMark } from "../components/BrandMark";
import { FooterGradient } from "../components/FooterGradient";
import type { AppRoute } from "../components/Navbar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../components/ui/dialog";

export type AuthRole = "customer" | "cleaner";
export type AuthMode = "signup" | "signin";

interface AuthSlide {
  title: string;
  body: string;
}

const CUSTOMER_SLIDES: AuthSlide[] = [
  {
    title: "Book with ease.",
    body: "Tell us about your home in a few taps.",
  },
  {
    title: "Matched near you.",
    body: "We look for a cleaner close to your home.",
  },
  {
    title: "Know before you confirm.",
    body: "See your cleaner’s profile and the price.",
  },
  {
    title: "Come home to clean.",
    body: "Keep your bookings in one place.",
  },
];

const CLEANER_SLIDES: AuthSlide[] = [
  {
    title: "Work your way.",
    body: "Choose the days that suit you.",
  },
  {
    title: "Jobs near you.",
    body: "Get matched with homes close by.",
  },
  {
    title: "Clear job details.",
    body: "See what is needed before you go.",
  },
  {
    title: "Build your record.",
    body: "Keep your jobs in one place.",
  },
];

const ACCOUNTS_NOT_OPEN_MESSAGE =
  "Accounts are not open yet. We will let you know once sign-up launches.";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function AuthPage({
  role,
  mode,
  askRoleOnMount = false,
  onRoleResolved,
  onNavigate,
}: {
  role: AuthRole;
  mode: AuthMode;
  askRoleOnMount?: boolean;
  onRoleResolved?: () => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}) {
  const reduceMotion = useReducedMotion();
  const slides = role === "cleaner" ? CLEANER_SLIDES : CUSTOMER_SLIDES;

  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});
  const [notice, setNotice] = useState<string | null>(null);

  const [roleDialogOpen, setRoleDialogOpen] = useState(
    Boolean(askRoleOnMount && role === "customer" && mode === "signup")
  );

  // Sync role dialog when navigated via Dashboard
  useEffect(() => {
    setRoleDialogOpen(
      Boolean(askRoleOnMount && role === "customer" && mode === "signup")
    );
  }, [askRoleOnMount, role, mode]);

  // Reset form errors/notice when switching route/mode
  useEffect(() => {
    setSlideIdx(0);
    setErrors({});
    setNotice(null);
    setShowPassword(false);
  }, [role, mode]);

  // Auto-advance slides every 5s unless paused or reduced motion
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, slides.length]);

  const isSignUp = mode === "signup";
  const alternateRoute: AppRoute =
    role === "cleaner"
      ? isSignUp
        ? "/cleaners/sign-in"
        : "/cleaners/sign-up"
      : isSignUp
      ? "/sign-in"
      : "/sign-up";

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  const handleGoogleClick = () => {
    setErrors({});
    setNotice(ACCOUNTS_NOT_OPEN_MESSAGE);
  };

  const handleForgotPassword = () => {
    setErrors({});
    setNotice(ACCOUNTS_NOT_OPEN_MESSAGE);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string; password?: string } = {};

    if (isSignUp && fullName.trim().length < 2) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (!isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice(null);
      return;
    }

    // Never store passwords or pretend an account was created.
    setPassword("");
    setNotice(ACCOUNTS_NOT_OPEN_MESSAGE);
  };

  const chooseCustomer = () => {
    setRoleDialogOpen(false);
    onRoleResolved?.();
  };

  const chooseCleaner = () => {
    setRoleDialogOpen(false);
    onRoleResolved?.();
    onNavigate("/cleaners/sign-up");
  };

  const gradientPanel = (
    <aside
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="Castiel highlights"
      className="relative flex min-h-[210px] w-full flex-col justify-between overflow-hidden rounded-[20px] bg-[#07071a] p-6 text-white sm:min-h-[230px] sm:p-8 lg:min-h-[calc(100svh-2.5rem)] lg:rounded-[24px] lg:p-10"
    >
      {/* Flipped animated Castiel footer gradient: wave glow at top, dark midnight indigo at bottom */}
      <div className="pointer-events-none absolute inset-0 rotate-180">
        <div className="relative isolate h-full w-full">
          <FooterGradient />
        </div>
      </div>

      {/* Subtle dark scrim anchored to the bottom so white copy stays high-contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07071a]/25 via-[#07071a]/35 to-[#07071a]/88"
      />

      <div className="relative z-10 flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          aria-label="Castiel home"
          className="inline-flex items-center gap-2.5 font-display text-[19px] font-semibold tracking-[-0.025em] text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <CastielMark className="h-7 w-7" size={28} />
          Castiel
        </a>
      </div>

      <div className="relative z-10 mt-8 lg:mt-0 lg:max-w-[380px]">
        <div className="mb-4 flex items-center gap-2" role="tablist" aria-label="Slide controls">
          {slides.map((slide, idx) => {
            const active = idx === slideIdx;
            return (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active ? "w-7 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>

        <div className="min-h-[84px] sm:min-h-[92px] lg:min-h-[126px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${role}-${slideIdx}`}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display text-balance text-[clamp(1.6rem,2.6vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                {slides[slideIdx].title}
              </h2>
              <p className="mt-2.5 max-w-[34ch] text-pretty text-[14.5px] leading-[1.55] text-white/82 sm:text-[15.5px]">
                {slides[slideIdx].body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );

  const formPanel = (
    <div className="flex w-full items-center justify-center px-3 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
      <div className="w-full max-w-[400px]">
        <div className="text-center">
          <h1 className="font-display text-balance text-[clamp(1.9rem,3vw,2.3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#0f1620]">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-pretty text-[15px] leading-[1.5] text-[#5a6475]">
            {role === "cleaner"
              ? isSignUp
                ? "Set up your cleaner profile and choose the days that suit you."
                : "Sign in to check your matched jobs and schedule."
              : isSignUp
              ? "Book vetted cleaners and keep your home visits in one place."
              : "Sign in to view your upcoming cleanings and saved details."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogleClick}
          className="mt-7 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[11px] border border-[#e3e7ee] bg-white px-4 text-[14.5px] font-medium text-[#0f1620] transition-colors hover:bg-[#f7f8fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1]"
        >
          <GoogleMark className="h-[18px] w-[18px]" />
          {isSignUp ? "Sign up with Google" : "Sign in with Google"}
        </button>

        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#e8ecf2]" />
          <span className="text-[11.5px] font-medium tracking-[0.06em] text-[#7a8494]">
            OR
          </span>
          <span className="h-px flex-1 bg-[#e8ecf2]" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {isSignUp && (
            <div>
              <label
                htmlFor="auth-full-name"
                className="mb-1.5 block text-[13.5px] font-medium text-[#0f1620]"
              >
                Full name
              </label>
              <div className="relative">
                <User
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-[17px] w-[17px] -translate-y-1/2 text-[#7a8494]"
                />
                <input
                  id="auth-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    if (notice) setNotice(null);
                  }}
                  placeholder="Chinedu Okafor"
                  className="min-h-[46px] w-full rounded-[11px] border border-transparent bg-[#f4f5f7] pr-3.5 pl-10 text-[14.5px] text-[#0f1620] placeholder:text-[#8d96a6] transition-colors focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/20"
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-[12.5px] font-medium text-[#b42318]">
                  {errors.fullName}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-[13.5px] font-medium text-[#0f1620]"
            >
              Email
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-[17px] w-[17px] -translate-y-1/2 text-[#7a8494]"
              />
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  if (notice) setNotice(null);
                }}
                placeholder="you@example.com"
                className="min-h-[46px] w-full rounded-[11px] border border-transparent bg-[#f4f5f7] pr-3.5 pl-10 text-[14.5px] text-[#0f1620] placeholder:text-[#8d96a6] transition-colors focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/20"
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-[12.5px] font-medium text-[#b42318]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1.5 block text-[13.5px] font-medium text-[#0f1620]"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-[17px] w-[17px] -translate-y-1/2 text-[#7a8494]"
              />
              <input
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                  if (notice) setNotice(null);
                }}
                placeholder={isSignUp ? "At least 8 characters" : "Enter your password"}
                className="min-h-[46px] w-full rounded-[11px] border border-transparent bg-[#f4f5f7] pr-11 pl-10 text-[14.5px] text-[#0f1620] placeholder:text-[#8d96a6] transition-colors focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[9px] text-[#6d7686] transition-colors hover:text-[#0f1620] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2c46d1]"
              >
                {showPassword ? (
                  <EyeOff className="h-[17px] w-[17px]" />
                ) : (
                  <Eye className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1.5 text-[12.5px] font-medium text-[#b42318]">
                {errors.password}
              </p>
            )}
          </div>

          {!isSignUp && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="cursor-pointer text-[13px] font-medium text-[#2c46d1] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1]"
              >
                Forgot password?
              </button>
            </div>
          )}

          {notice && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-[11px] bg-[#eef2ff] px-4 py-3 text-[13.5px] leading-[1.45] text-[#1e3199]"
            >
              {notice}
            </div>
          )}

          <button
            type="submit"
            className="castiel-btn min-h-[48px] w-full cursor-pointer rounded-[11px] px-5 py-3 text-[15px] font-medium"
          >
            {isSignUp ? "Create account" : "Sign in"}
          </button>
        </form>

        {isSignUp && (
          <p className="mt-4 text-center text-[12.5px] leading-[1.5] text-[#646e7d]">
            By creating an account, you agree to our{" "}
            <a
              href="/legal/terms"
              onClick={(e) => handleLinkClick(e, "/legal/terms")}
              className="underline underline-offset-2 hover:text-[#0f1620]"
            >
              Terms of service
            </a>{" "}
            and{" "}
            <a
              href="/legal/privacy"
              onClick={(e) => handleLinkClick(e, "/legal/privacy")}
              className="underline underline-offset-2 hover:text-[#0f1620]"
            >
              Privacy policy
            </a>
            .
          </p>
        )}

        <p className="mt-6 text-center text-[14px] text-[#5a6475]">
          {isSignUp ? "Already have an account? " : "Don't have an account? "}
          <a
            href={alternateRoute}
            onClick={(e) => handleLinkClick(e, alternateRoute)}
            className="font-semibold text-[#2c46d1] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1]"
          >
            {isSignUp ? "Sign in" : "Create an account"}
          </a>
        </p>
      </div>
    </div>
  );

  return (
    <main id="top" className="min-h-screen bg-white p-3 sm:p-4 lg:p-5">
      <div className="mx-auto grid min-h-[calc(100svh-1.5rem)] max-w-[1400px] grid-cols-1 gap-4 sm:min-h-[calc(100svh-2rem)] lg:min-h-[calc(100svh-2.5rem)] lg:grid-cols-2 lg:gap-6">
        {isSignUp ? (
          <>
            {gradientPanel}
            {formPanel}
          </>
        ) : (
          <>
            <div className="order-1 lg:order-2">{gradientPanel}</div>
            <div className="order-2 flex items-center lg:order-1">{formPanel}</div>
          </>
        )}
      </div>

      {/* Role choice dialog shown only when entering /sign-up from Dashboard */}
      <Dialog
        open={roleDialogOpen}
        onOpenChange={(open) => {
          setRoleDialogOpen(open);
          if (!open) onRoleResolved?.();
        }}
      >
        <DialogContent className="w-[min(410px,calc(100vw-2rem))]">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2ff]">
            <CastielMark className="h-7 w-7" size={28} />
          </div>
          <DialogTitle className="mt-4">Are you a customer or a cleaner?</DialogTitle>
          <DialogDescription>
            Choose how you want to use Castiel so we can take you to the right page.
          </DialogDescription>
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={chooseCustomer}
              className="castiel-btn min-h-[46px] w-full cursor-pointer rounded-[11px] px-4 py-2.5 text-[14.5px] font-medium"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={chooseCleaner}
              className="min-h-[46px] w-full cursor-pointer rounded-[11px] border border-[#cfd6e2] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#0f1620] transition-colors hover:bg-[#f4f6fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1]"
            >
              Cleaner
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
