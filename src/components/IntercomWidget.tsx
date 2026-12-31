import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Intercom, { onUnreadCountChange, shutdown } from "@intercom/messenger-js-sdk";

interface IntercomWidgetProps {
  enabled: boolean;
  onContactNavigate: () => void;
}

const INTERCOM_APP_ID = (import.meta.env.VITE_INTERCOM_APP_ID as string | undefined)?.trim() || "";

export function IntercomWidget({ enabled, onContactNavigate }: IntercomWidgetProps) {
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setOpen(false);
      return;
    }

    if (!INTERCOM_APP_ID) return;

    Intercom({
      app_id: INTERCOM_APP_ID,
      action_color: "#000000",
      background_color: "#000000",
      alignment: "right",
      horizontal_padding: 20,
      vertical_padding: 20,
    });

    onUnreadCountChange((count: number) => {
      if (typeof count === "number") setUnreadCount(count);
    });

    return () => {
      shutdown();
      setUnreadCount(0);
    };
  }, [enabled]);

  if (!enabled || INTERCOM_APP_ID) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Live chat setup notice"
          className="w-[min(300px,calc(100vw-2rem))] rounded-[18px] border border-[#dfe4ec] bg-white p-4 shadow-[0_20px_50px_-16px_rgba(15,22,32,0.3)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-[15px] font-semibold text-[#0f1620]">
                Chat with Castiel
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4a5462]">
                Live Intercom chat activates once{" "}
                <code className="rounded bg-[#eef0f3] px-1 py-0.5 text-[12px] text-[#0f1620]">
                  VITE_INTERCOM_APP_ID
                </code>{" "}
                is configured.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat notice"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#4a5462] hover:bg-[#f4f5f7] hover:text-[#0f1620]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onContactNavigate();
            }}
            className="castiel-btn-charcoal mt-3.5 min-h-[40px] w-full cursor-pointer px-4 py-2 text-[13.5px] font-medium"
          >
            Go to contact page
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#000000] text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.48),0_2px_8px_rgba(0,0,0,0.22)] transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1]"
      >
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#dc2626] px-1 text-[11px] font-bold text-white tabular-nums">
            {unreadCount}
          </span>
        )}
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <svg
            viewBox="0 0 28 28"
            className="h-6 w-6 fill-white"
            aria-hidden="true"
          >
            <path d="M5 4h18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-1l1 4-5.5-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
            <path
              d="M8.5 14.8c1.5 1.8 3.5 2.7 5.5 2.7s4-.9 5.5-2.7"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
