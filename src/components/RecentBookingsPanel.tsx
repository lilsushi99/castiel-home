import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, CheckCircle2, DoorOpen, UserCheck } from "lucide-react";
import {
  type ActivityEvent,
  type ActivityKind,
  getActivityEvents,
  subscribeActivityEvents,
} from "../lib/activityStore";

const HERO_GRASS_PHONE_IMAGE =
  "/src/assets/images/castiel_activity_grass_phone_1798725616152.jpg";

const ACTIVITY_META: Record<
  ActivityKind,
  { Icon: typeof CalendarCheck; bg: string; fg: string }
> = {
  request: {
    Icon: CalendarCheck,
    bg: "bg-[#eef2ff]",
    fg: "text-[#2c46d1]",
  },
  matched: {
    Icon: UserCheck,
    bg: "bg-[#fdf2f8]",
    fg: "text-[#be185d]",
  },
  confirmed: {
    Icon: CheckCircle2,
    bg: "bg-[#ecfbf2]",
    fg: "text-[#15803d]",
  },
  arrival: {
    Icon: DoorOpen,
    bg: "bg-[#f3f0ff]",
    fg: "text-[#6d28d9]",
  },
};

const MAX_VISIBLE = 3;
const INTERVAL_MS = 2500;

const GENTLE_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 32,
  mass: 0.95,
};

interface DisplayedActivity extends ActivityEvent {
  seqKey: string;
}

export function RecentBookingsPanel({ active }: { active: boolean }) {
  const [events, setEvents] = useState<ActivityEvent[]>(() => getActivityEvents());
  const [visibleItems, setVisibleItems] = useState<DisplayedActivity[]>(() => {
    const initial = getActivityEvents();
    if (initial.length === 0) return [];
    return [{ ...initial[0], seqKey: "act-0" }];
  });
  const [imgFailed, setImgFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    () => typeof document !== "undefined" && document.hidden
  );

  const cursorRef = useRef(1);
  const seqRef = useRef(1);

  useEffect(() => {
    const unsubscribe = subscribeActivityEvents((next) => {
      setEvents(next);
      if (next.length === 0) {
        setVisibleItems([]);
        return;
      }
      const nextKey = `act-${seqRef.current++}`;
      setVisibleItems((prev) =>
        [...prev, { ...next[0], seqKey: nextKey }].slice(-MAX_VISIBLE)
      );
      cursorRef.current = 1;
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Reset to 1 card arriving one-by-one when the tab becomes active
  useEffect(() => {
    if (!active || events.length === 0) return;
    if (reducedMotion) {
      setVisibleItems(
        events.slice(0, MAX_VISIBLE).map((evt, idx) => ({
          ...evt,
          seqKey: `static-${evt.id}-${idx}`,
        }))
      );
      return;
    }
    const firstKey = `act-${seqRef.current++}`;
    setVisibleItems([{ ...events[0], seqKey: firstKey }]);
    cursorRef.current = 1;
  }, [active, reducedMotion, events]);

  // Append one new notification every ~2.5s; oldest fades out once > 3
  useEffect(() => {
    if (!active || reducedMotion || tabHidden || events.length === 0) return;
    const timer = window.setInterval(() => {
      const nextEvent = events[cursorRef.current % events.length];
      cursorRef.current = (cursorRef.current + 1) % events.length;
      const nextKey = `act-${seqRef.current++}`;
      setVisibleItems((prev) => {
        const appended = [...prev, { ...nextEvent, seqKey: nextKey }];
        return appended.length > MAX_VISIBLE
          ? appended.slice(appended.length - MAX_VISIBLE)
          : appended;
      });
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [active, reducedMotion, tabHidden, events]);

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#dce6d5]"
      role="tabpanel"
      aria-label="Recent Castiel activities"
    >
      {!imgFailed ? (
        <img
          src={HERO_GRASS_PHONE_IMAGE}
          alt="Smartphone resting in sunlit green grass dotted with white daisies"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-bottom"
        />
      ) : (
        <div className="h-full w-full bg-[#dce6d5]" />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0f1620]/14"
      />

      {/* Fixed notification zone strictly above the phone silhouette */}
      <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center px-3.5 sm:top-5 sm:px-8">
        {visibleItems.length === 0 ? (
          <div className="flex h-[108px] w-full max-w-[420px] flex-col items-center justify-center rounded-2xl border border-white/80 bg-white/88 px-5 text-center backdrop-blur-md">
            <p className="font-display text-[17px] font-semibold text-[#0f1620]">
              Recent updates appear here
            </p>
            <p className="mt-1 text-[13.5px] text-[#4a5462]">
              New requests, matches, confirmations, and arrivals show up as they happen.
            </p>
          </div>
        ) : (
          <div className="relative flex h-[212px] w-full max-w-[460px] flex-col justify-start gap-2 overflow-hidden sm:h-[218px]">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleItems.map((activity, idx) => {
                const isNewest = idx === visibleItems.length - 1;
                const { Icon, bg, fg } = ACTIVITY_META[activity.kind];

                return (
                  <motion.div
                    key={activity.seqKey}
                    layout="position"
                    initial={
                      reducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{
                      opacity: isNewest ? 1 : idx === visibleItems.length - 2 ? 0.94 : 0.86,
                      y: 0,
                    }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -14 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            layout: GENTLE_SPRING,
                            opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                            y: GENTLE_SPRING,
                          }
                    }
                    className={`flex h-[64px] w-full shrink-0 items-center gap-3 rounded-2xl border border-white/85 px-3.5 backdrop-blur-md sm:h-[66px] sm:px-4 ${
                      isNewest
                        ? "bg-white/94 shadow-[0_14px_30px_-14px_rgba(15,22,32,0.26)]"
                        : "bg-white/82 shadow-[0_8px_18px_-12px_rgba(15,22,32,0.16)]"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/90 ${bg} ${fg}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4 stroke-[2.2]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[13.5px] font-semibold leading-snug text-[#0f1620]">
                          {activity.title}
                        </p>
                        <span className="shrink-0 tabular-nums text-[11.5px] font-medium text-[#3b4452]">
                          {isNewest ? "Just now" : activity.time}
                        </span>
                      </div>
                      <p className="truncate text-[12.5px] leading-snug text-[#2f3845]">
                        {activity.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
