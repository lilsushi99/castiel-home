import type { AppRoute } from "../components/Navbar";

export function NotFoundPage({
  onNavigate,
}: {
  onNavigate: (route: AppRoute) => void;
}) {
  return (
    <main id="top" className="flex min-h-[68vh] items-center bg-[#f7f8fa] py-20">
      <div className="mx-auto max-w-[600px] px-5 text-center sm:px-8">
        <p className="font-display tabular-nums text-[15px] font-semibold text-[#2c46d1]">
          404
        </p>
        <h1 className="mt-2 font-display text-balance text-[clamp(2.2rem,4.6vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0f1620]">
          We could not find that page
        </h1>
        <p className="mx-auto mt-4 max-w-[42ch] text-[16px] leading-relaxed text-[#4a5462]">
          The link may have moved. Head back home or start a new cleaning request.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="castiel-btn min-h-[46px] cursor-pointer px-6 py-2.5 text-[14.5px] font-medium"
          >
            Back to home
          </button>
          <button
            type="button"
            onClick={() => onNavigate("/find-a-cleaner")}
            className="min-h-[46px] cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-6 py-2.5 text-[14.5px] font-medium text-[#0f1620] hover:bg-[#eef0f3]"
          >
            Find a cleaner
          </button>
        </div>
      </div>
    </main>
  );
}
