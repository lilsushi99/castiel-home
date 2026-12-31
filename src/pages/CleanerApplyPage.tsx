import { useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { CastielMark, GoogleMark } from "../components/BrandMark";
import type { AppRoute } from "../components/Navbar";

function AppleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.465 2.2-1.225 2.99-.82.85-2.09 1.5-3.19 1.41-.14-1.1.41-2.25 1.16-3.03.81-.85 2.18-1.48 3.255-1.37zM20.9 17.34c-.54 1.24-.8 1.79-1.49 2.89-.97 1.54-2.34 3.46-4.04 3.48-1.51.02-1.9-.98-3.95-.97-2.05.01-2.48.99-3.99.97-1.7-.02-3-.76-3.97-2.3-2.72-4.27-3-9.29-1.32-11.96 1.19-1.89 3.07-3 4.83-3 1.8 0 2.93.99 4.42.99 1.45 0 2.33-.99 4.41-.99 1.57 0 3.23.85 4.42 2.33-3.88 2.13-3.25 7.67.68 9.56z" />
    </svg>
  );
}

function FacebookMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#1877F2" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

export function CleanerApplyPage({
  onNavigate,
}: {
  onNavigate: (route: AppRoute) => void;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);

  const handleProvider = (provider: "Google" | "Apple" | "Facebook") => {
    setError(null);
    setConfirmationMessage(
      `${provider} sign-up initiated. Finish verification in the next step to complete your NIN check.`
    );
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setConfirmationMessage(
      `Check ${email.trim()} for your sign-up link to finish your profile and NIN verification.`
    );
  };

  const providerButtonClass =
    "flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[10px] border border-[#dfe4ec] bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#0f1620] transition-colors hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]";

  return (
    <main id="top" className="min-h-[calc(100vh-68px)] bg-[#f7f8fa] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[440px]">
        <button
          type="button"
          onClick={() => onNavigate("/for-cleaners")}
          className="mb-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-[14px] font-medium text-[#4a5462] transition-colors hover:text-[#0f1620]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to For cleaners
        </button>

        <div className="rounded-[20px] border border-[#dfe4ec] bg-white p-7 shadow-[0_14px_40px_-24px_rgba(15,22,32,0.14)] sm:p-9">
          <div className="flex flex-col items-center text-center">
            <CastielMark className="h-9 w-9" size={36} />
            <h1 className="mt-4 font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-[#0f1620]">
              Create your cleaner account
            </h1>
            <p className="mt-2 max-w-[34ch] text-[14.5px] leading-relaxed text-[#4a5462]">
              Sign up to verify your NIN, set your preferred neighborhoods, and receive cleaning jobs.
            </p>
          </div>

          {confirmationMessage ? (
            <div className="mt-7 rounded-[14px] border border-[#bbf7d0] bg-[#f0fdf4] p-5 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#16a34a] text-white">
                <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </span>
              <p className="mt-3 text-[14px] leading-relaxed text-[#14532d]">
                {confirmationMessage}
              </p>
              <button
                type="button"
                onClick={() => setConfirmationMessage(null)}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-[9px] border border-[#bbf7d0] bg-white px-4 py-2 text-[13.5px] font-medium text-[#0f1620] hover:bg-[#f7f8fa]"
              >
                Use a different method
              </button>
            </div>
          ) : (
            <>
              <div className="mt-7 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleProvider("Google")}
                  className={providerButtonClass}
                >
                  <GoogleMark className="h-4.5 w-4.5" />
                  Continue with Google
                </button>

                <button
                  type="button"
                  onClick={() => handleProvider("Apple")}
                  className={providerButtonClass}
                >
                  <AppleMark className="h-4.5 w-4.5 text-[#0f1620]" />
                  Continue with Apple
                </button>

                <button
                  type="button"
                  onClick={() => handleProvider("Facebook")}
                  className={providerButtonClass}
                >
                  <FacebookMark className="h-4.5 w-4.5" />
                  Continue with Facebook
                </button>
              </div>

              <div className="my-6 flex items-center gap-3 text-[12.5px] font-medium text-[#646e7d]">
                <span className="h-[1px] flex-1 bg-[#dfe4ec]" />
                <span>or</span>
                <span className="h-[1px] flex-1 bg-[#dfe4ec]" />
              </div>

              <form onSubmit={handleEmailSubmit} noValidate className="space-y-3.5">
                <div>
                  <label
                    htmlFor="cleaner-signup-email"
                    className="mb-1.5 block text-[13px] font-medium text-[#0f1620]"
                  >
                    Email address
                  </label>
                  <input
                    id="cleaner-signup-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[46px] w-full rounded-[10px] border border-[#cfd6e2] bg-white px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-[13px] font-medium text-[#b42318]">{error}</p>
                )}

                <button
                  type="submit"
                  className="castiel-btn min-h-[46px] w-full cursor-pointer px-5 py-2.5 text-[14.5px] font-medium"
                >
                  Continue with email
                </button>
              </form>
            </>
          )}

          <p className="mt-6 text-center text-[12.5px] leading-relaxed text-[#4a5462]">
            By continuing, you agree to Castiel&apos;s{" "}
            <a
              href="/legal/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/legal/terms");
              }}
              className="font-medium text-[#0f1620] underline underline-offset-2"
            >
              Terms of service
            </a>{" "}
            and{" "}
            <a
              href="/legal/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/legal/privacy");
              }}
              className="font-medium text-[#0f1620] underline underline-offset-2"
            >
              Privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
