export type CleaningServiceOption =
  | "Recurring home cleaning"
  | "One-time cleaning"
  | "Deep cleaning"
  | "Move-in or move-out cleaning";

export type HomeTypeOption = "Flat" | "Bungalow" | "Duplex";
export type BedroomOption = "1" | "2" | "3" | "4 or more";
export type FrequencyOption = "4× monthly" | "5× monthly" | "Every two weeks" | "Weekly";
export type TimeOfDayOption =
  | "Morning (8am–12pm)"
  | "Afternoon (12pm–4pm)"
  | "Late afternoon (4pm–6pm)";
export type ContactMethodOption = "WhatsApp" | "Phone call";

export interface CleaningRequestData {
  location: string;
  homeType: HomeTypeOption | "";
  bedrooms: BedroomOption | "";
  service: CleaningServiceOption | "";
  frequency: FrequencyOption | "";
  phone: string;
  // Remaining preferences collected after auth/confirmation
  date: string;
  timeOfDay: TimeOfDayOption | "";
  contactMethod: ContactMethodOption | "";
  accessNotes: string;
}

export const EMPTY_REQUEST: CleaningRequestData = {
  location: "",
  homeType: "",
  bedrooms: "",
  service: "",
  frequency: "",
  phone: "",
  date: "",
  timeOfDay: "",
  contactMethod: "WhatsApp",
  accessNotes: "",
};

export const REQUEST_STORAGE_KEY = "castiel_booking_request_v2";

export function loadSavedRequest(): CleaningRequestData {
  if (typeof window === "undefined") return EMPTY_REQUEST;
  try {
    const raw = window.localStorage.getItem(REQUEST_STORAGE_KEY);
    if (!raw) return EMPTY_REQUEST;
    const parsed = JSON.parse(raw) as Partial<CleaningRequestData>;
    return { ...EMPTY_REQUEST, ...parsed };
  } catch {
    return EMPTY_REQUEST;
  }
}

export function saveRequest(data: CleaningRequestData) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(REQUEST_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function clearSavedRequest() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(REQUEST_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function validatePhoneNumber(input: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, error: "Enter your phone or WhatsApp number." };
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return {
      valid: false,
      error: "Enter a valid phone number (10 to 15 digits).",
    };
  }
  return { valid: true };
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export type MatchResult =
  | { status: "matched" }
  | { status: "still_looking"; channel: ContactMethodOption };

/**
 * Single matching entry point. Never reveal a cleaner identity prior to
 * backend assignment and authenticated confirmation.
 */
export async function requestMatch(
  request: CleaningRequestData,
  options?: { forceOutcome?: "matched" | "still_looking"; delayMs?: number }
): Promise<MatchResult> {
  const delay = options?.delayMs ?? 0;
  if (delay > 0) {
    await new Promise((resolve) => window.setTimeout(resolve, delay));
  }

  let outcome = options?.forceOutcome;
  if (!outcome && typeof window !== "undefined") {
    const param = new URLSearchParams(window.location.search).get("match");
    if (param === "pending" || param === "still_looking") {
      outcome = "still_looking";
    }
  }

  if (outcome === "still_looking") {
    return {
      status: "still_looking",
      channel: request.contactMethod || "WhatsApp",
    };
  }

  return { status: "matched" };
}
