import { useMemo, useState, type FormEvent } from "react";
import { Check, ChevronLeft, ChevronRight, ExternalLink, Globe } from "lucide-react";
import { CASTIEL_CONFIG } from "../lib/config";
import { pushActivityEvent } from "../lib/activityStore";

const TIMEZONES = [
  "Africa/Lagos",
  "UTC",
  "Europe/London",
  "America/New_York",
] as const;

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"] as const;

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const BASE_SLOTS_24H = ["09:00", "10:00", "11:00", "14:00", "15:30", "16:30"] as const;

function formatSlot(slot24: string, format: "12h" | "24h"): string {
  if (format === "24h") return slot24;
  const [hStr, mStr] = slot24.split(":");
  const hour = Number(hStr);
  const period = hour >= 12 ? "pm" : "am";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${mStr}${period}`;
}

function getDayLabel(date: Date): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const d = date.getDate();
  const suffix =
    d % 10 === 1 && d !== 11
      ? "st"
      : d % 10 === 2 && d !== 12
        ? "nd"
        : d % 10 === 3 && d !== 13
          ? "rd"
          : "th";
  return `${days[date.getDay()]} ${d}${suffix}`;
}

function getInitialMonthDate(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

function isBookableDate(candidate: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (candidate < today) return false;
  const dow = candidate.getDay();
  // Weekdays (Mon–Fri) open for calls
  return dow >= 1 && dow <= 5;
}

export function CalBookingEmbed() {
  const minMonth = useMemo(() => getInitialMonthDate(), []);
  const [viewMonth, setViewMonth] = useState<Date>(minMonth);
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);
  const [timeFormat, setTimeFormat] = useState<"12h" | "24h">("12h");

  const defaultSelected = useMemo(() => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    for (let i = 1; i <= 10; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      if (isBookableDate(d)) return d;
    }
    return start;
  }, []);

  const [selectedDate, setSelectedDate] = useState<Date>(defaultSelected);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstDayIndex; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(year, month, d));
    }
    return cells;
  }, [viewMonth]);

  const canGoPrev =
    viewMonth.getFullYear() > minMonth.getFullYear() ||
    (viewMonth.getFullYear() === minMonth.getFullYear() &&
      viewMonth.getMonth() > minMonth.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1));
  };

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (guestName.trim().length < 2) {
      setFormError("Enter your name to confirm this time.");
      return;
    }
    if (!guestEmail.includes("@")) {
      setFormError("Enter a valid email address for the calendar invite.");
      return;
    }
    setFormError(null);
    setConfirmed(true);
    pushActivityEvent({
      kind: "confirmed",
      title: "Call scheduled",
      detail: `${guestName.trim()} picked ${getDayLabel(selectedDate)} at ${formatSlot(
        selectedSlot ?? BASE_SLOTS_24H[0],
        timeFormat
      )}.`,
    });
  };

  const resetBooking = () => {
    setConfirmed(false);
    setSelectedSlot(null);
    setTopic("");
    setFormError(null);
  };

  return (
    <div className="w-full rounded-[18px] border border-[#dfe4ec] bg-white shadow-[0_18px_48px_-28px_rgba(15,22,32,0.18)]">
      {confirmed ? (
        <div className="flex flex-col items-center px-6 py-12 text-center sm:px-10">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfbf2] text-[#15803d]">
            <Check className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
            Time slot reserved
          </h3>
          <p className="mt-2 max-w-[44ch] text-[14.5px] leading-relaxed text-[#4a5462]">
            {getDayLabel(selectedDate)} at {formatSlot(selectedSlot ?? BASE_SLOTS_24H[0], timeFormat)} ({timezone}). We will follow up at{" "}
            <span className="font-medium text-[#0f1620]">{guestEmail}</span> to confirm the call link.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={CASTIEL_CONFIG.contact.calHref}
              target="_blank"
              rel="noreferrer"
              className="castiel-btn inline-flex min-h-[44px] items-center gap-2 px-5 py-2 text-[14px] font-medium"
            >
              Open on Cal.com
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={resetBooking}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] transition-colors hover:bg-[#f7f8fa]"
            >
              Pick another time
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid divide-y divide-[#dfe4ec] md:grid-cols-12 md:divide-x md:divide-y-0">
            {/* Calendar side */}
            <div className="p-5 sm:p-6 md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef0f3] pb-4">
                <label className="inline-flex items-center gap-2 text-[13.5px] text-[#4a5462]">
                  <span>Times shown in</span>
                  <Globe className="h-4 w-4 text-[#4a5462]" aria-hidden="true" />
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    aria-label="Timezone"
                    className="min-h-[36px] cursor-pointer rounded-lg border border-transparent bg-[#f7f8fa] px-2.5 py-1 text-[13.5px] font-medium text-[#0f1620] hover:border-[#dfe4ec] focus:border-[#2c46d1] focus:outline-none"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz} value={tz}>
                        {tz}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-[#0f1620] tabular-nums">
                  {MONTH_NAMES[viewMonth.getMonth()]}{" "}
                  <span className="font-normal text-[#4a5462]">
                    {viewMonth.getFullYear()}
                  </span>
                </p>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={!canGoPrev}
                    aria-label="Previous month"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-transparent text-[#0f1620] transition-colors hover:bg-[#f7f8fa] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-transparent text-[#0f1620] transition-colors hover:bg-[#f7f8fa]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold tracking-[0.06em] text-[#4a5462]">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="py-1.5">
                    {day}
                  </div>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1.5">
                {calendarCells.map((cell, idx) => {
                  if (!cell) {
                    return <div key={`empty-${idx}`} className="h-11" aria-hidden="true" />;
                  }
                  const bookable = isBookableDate(cell);
                  const selected = isSameDay(cell, selectedDate);
                  return (
                    <button
                      key={cell.toISOString()}
                      type="button"
                      disabled={!bookable}
                      onClick={() => {
                        setSelectedDate(cell);
                        setSelectedSlot(null);
                      }}
                      aria-label={cell.toDateString()}
                      aria-pressed={selected}
                      className={`flex h-11 w-full items-center justify-center rounded-[9px] text-[13.5px] font-medium tabular-nums transition-colors ${
                        selected
                          ? "cursor-pointer bg-[#2c46d1] text-white"
                          : bookable
                            ? "cursor-pointer bg-[#eef2ff] text-[#0f1620] hover:bg-[#dce4fc]"
                            : "cursor-not-allowed text-[#646e7d]/60"
                      }`}
                    >
                      {cell.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot side */}
            <div className="p-5 sm:p-6 md:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-[15.5px] font-semibold text-[#0f1620] tabular-nums">
                  {getDayLabel(selectedDate)}
                </p>
                <div
                  className="inline-flex rounded-lg border border-[#dfe4ec] bg-[#f7f8fa] p-0.5 text-[12px] font-medium"
                  role="group"
                  aria-label="Time format"
                >
                  <button
                    type="button"
                    onClick={() => setTimeFormat("12h")}
                    aria-pressed={timeFormat === "12h"}
                    className={`min-h-[32px] cursor-pointer rounded-[6px] px-2.5 transition-colors ${
                      timeFormat === "12h"
                        ? "bg-white text-[#0f1620] shadow-xs"
                        : "text-[#4a5462] hover:text-[#0f1620]"
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeFormat("24h")}
                    aria-pressed={timeFormat === "24h"}
                    className={`min-h-[32px] cursor-pointer rounded-[6px] px-2.5 transition-colors ${
                      timeFormat === "24h"
                        ? "bg-white text-[#0f1620] shadow-xs"
                        : "text-[#4a5462] hover:text-[#0f1620]"
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {BASE_SLOTS_24H.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-[9px] border text-[14px] font-medium tabular-nums transition-colors ${
                        active
                          ? "border-[#2c46d1] bg-[#2c46d1] text-white"
                          : "border-[#dfe4ec] bg-white text-[#0f1620] hover:border-[#2c46d1]/50 hover:bg-[#f7f8fa]"
                      }`}
                    >
                      {formatSlot(slot, timeFormat)}
                    </button>
                  );
                })}
              </div>

              {selectedSlot && (
                <form onSubmit={handleConfirm} noValidate className="mt-5 space-y-3 border-t border-[#eef0f3] pt-4">
                  <div>
                    <label htmlFor="cal-name" className="mb-1 block text-[12.5px] font-medium text-[#0f1620]">
                      Your name
                    </label>
                    <input
                      id="cal-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Full name"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[13.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cal-email" className="mb-1 block text-[12.5px] font-medium text-[#0f1620]">
                      Email address
                    </label>
                    <input
                      id="cal-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[13.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cal-topic" className="mb-1 block text-[12.5px] font-medium text-[#0f1620]">
                      Note (optional)
                    </label>
                    <input
                      id="cal-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Partnership, estate, or home"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[13.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>
                  {formError && (
                    <p className="text-[12.5px] font-medium text-[#b42318]">{formError}</p>
                  )}
                  <button
                    type="submit"
                    className="castiel-btn min-h-[44px] w-full cursor-pointer px-4 py-2 text-[14px] font-medium"
                  >
                    Confirm {formatSlot(selectedSlot, timeFormat)}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#eef0f3] px-5 py-3.5 sm:px-6">
            <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#0f1620]">
              Cal.com
            </span>
            <a
              href={CASTIEL_CONFIG.contact.calHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-[13px] font-medium text-[#4a5462] transition-colors hover:text-[#0f1620]"
            >
              Open full calendar
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </>
      )}
    </div>
  );
}
