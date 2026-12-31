import { useEffect, useRef, useState } from "react";
import { Play, X, Volume2, VolumeX } from "lucide-react";

const VIDEO_SRC = "/videos/intro.mp4";
const VIDEO_POSTER = "/videos/intro-poster.jpg";
const CAPTIONS_SRC = "/videos/intro.vtt";

export function VideoWidget({
  suppressed = false,
  side = "right",
}: {
  suppressed?: boolean;
  side?: "right" | "left";
}) {
  const [dismissed, setDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);
  const [muted, setMuted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        window.setTimeout(() => triggerRef.current?.focus(), 0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  useEffect(() => {
    if (expanded && modalVideoRef.current && !videoMissing) {
      modalVideoRef.current.play().catch(() => {});
    }
  }, [expanded, videoMissing]);

  if (dismissed || suppressed) return null;

  return (
    <>
      {!expanded && (
        <aside
          aria-label="Intro video preview"
          className={`fixed bottom-3 z-30 sm:bottom-6 ${
            side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"
          }`}
        >
          <div className="group relative h-[148px] w-[104px] rounded-[20px] border-[5px] border-white bg-[#131826] shadow-[0_20px_48px_-14px_rgba(15,22,32,0.45),0_4px_12px_rgba(15,22,32,0.16)] sm:h-[228px] sm:w-[164px] sm:rounded-[24px] sm:border-[6px]">
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss intro video"
              className={`absolute -top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#dfe4ec] bg-white text-[#0f1620] shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c46d1] ${
                side === "left" ? "-left-3" : "-right-3"
              }`}
            >
              <X className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand intro video with sound"
              className="relative h-full w-full cursor-pointer overflow-hidden rounded-[14px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2c46d1] sm:rounded-[18px]"
            >
              {!videoMissing ? (
                <video
                  src={VIDEO_SRC}
                  poster={VIDEO_POSTER}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-cover"
                >
                  <track
                    kind="captions"
                    src={CAPTIONS_SRC}
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-between bg-[#5258f2] p-2.5 text-white sm:p-4">
                  <div className="flex w-full items-center justify-end">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18">
                      <Play className="h-3 w-3 translate-x-[0.5px] fill-white text-white" />
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 sm:h-12 sm:w-12">
                      <Play className="h-4 w-4 translate-x-[1px] fill-white text-white sm:h-5 sm:w-5" />
                    </div>
                    <p className="mt-2.5 hidden font-display text-[13px] font-semibold leading-tight sm:block">
                      See how Castiel works
                    </p>
                  </div>

                  <div className="w-full text-center">
                    <span className="inline-block rounded-[4px] bg-[#0f1620]/85 px-2 py-0.5 text-[10px] font-medium leading-tight text-white">
                      Watch overview
                    </span>
                  </div>
                </div>
              )}

              {!videoMissing && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0f1620]/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0f1620] shadow-lg">
                    <Play className="h-4.5 w-4.5 translate-x-[1px] fill-current" />
                  </span>
                </div>
              )}
            </button>
          </div>
        </aside>
      )}

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Castiel intro video"
          onClick={() => {
            setExpanded(false);
            window.setTimeout(() => triggerRef.current?.focus(), 0);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1620]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[380px] overflow-hidden rounded-[26px] border-[6px] border-white bg-[#131826] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              {!videoMissing && (
                <button
                  type="button"
                  onClick={() => setMuted((prev) => !prev)}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0f1620] shadow-md transition-colors hover:bg-white"
                >
                  {muted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  window.setTimeout(() => triggerRef.current?.focus(), 0);
                }}
                aria-label="Close expanded video"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0f1620] shadow-md transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[9/13] w-full">
              {!videoMissing ? (
                <video
                  ref={modalVideoRef}
                  src={VIDEO_SRC}
                  poster={VIDEO_POSTER}
                  muted={muted}
                  controls
                  autoPlay
                  playsInline
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-cover"
                >
                  <track
                    kind="captions"
                    src={CAPTIONS_SRC}
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#5258f2] p-8 text-center text-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-white/15">
                    <Play className="h-7 w-7 translate-x-[1.5px] fill-white text-white" />
                  </div>
                  <h2 className="mt-5 font-display text-[22px] font-semibold tracking-[-0.02em]">
                    Castiel overview
                  </h2>
                  <p className="mt-2.5 max-w-[28ch] text-[14px] leading-relaxed text-white/90">
                    A quick walkthrough of requesting, matching, and scheduling your recurring apartment clean.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setExpanded(false);
                      window.setTimeout(() => triggerRef.current?.focus(), 0);
                    }}
                    className="mt-6 min-h-[44px] cursor-pointer rounded-[9px] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0f1620] transition-opacity hover:opacity-92"
                  >
                    Close preview
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
