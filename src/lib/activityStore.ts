import { CASTIEL_CONFIG } from "./config";

export type ActivityKind = "request" | "matched" | "confirmed" | "arrival";

export interface ActivityEvent {
  id: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  time: string;
  timestamp: number;
}

const STORAGE_KEY = "castiel_activity_feed_v2";

export const CYCLE_TEMPLATES: Array<Omit<ActivityEvent, "id" | "timestamp">> = [
  {
    kind: "request",
    title: "New request",
    detail: "Amaka requested a 2-bedroom clean in Ikeja.",
    time: "Just now",
  },
  {
    kind: "matched",
    title: "Cleaner matched",
    detail: "Mary was matched to a flat in Yaba.",
    time: "1m ago",
  },
  {
    kind: "confirmed",
    title: "Booking confirmed",
    detail: "Lola confirmed a 4× monthly plan in Alagbaka.",
    time: "2m ago",
  },
  {
    kind: "arrival",
    title: "Cleaner arrived",
    detail: "James arrived for a deep clean in Lekki.",
    time: "3m ago",
  },
  {
    kind: "request",
    title: "New request",
    detail: "Tunde requested a 5× monthly plan in Akure.",
    time: "Just now",
  },
  {
    kind: "matched",
    title: "Cleaner matched",
    detail: "Sarah was matched to a studio in Osogbo.",
    time: "1m ago",
  },
  {
    kind: "confirmed",
    title: "Booking confirmed",
    detail: "Kemi confirmed a move-in clean in Ado.",
    time: "2m ago",
  },
  {
    kind: "arrival",
    title: "Cleaner arrived",
    detail: "Matthew arrived for a home clean in Surulere.",
    time: "3m ago",
  },
];

const SEEDED_EVENTS: ActivityEvent[] = CYCLE_TEMPLATES.map((tpl, i) => ({
  ...tpl,
  id: `seed-${i + 1}`,
  timestamp: Date.now() - i * 60_000,
}));

type Listener = (events: ActivityEvent[]) => void;

const listeners = new Set<Listener>();

function normalizeKind(kind: string): ActivityKind {
  if (kind === "matched" || kind === "confirmed" || kind === "arrival") return kind;
  if (kind === "payment") return "confirmed";
  return "request";
}

function readStoredEvents(): ActivityEvent[] {
  if (typeof window === "undefined") {
    return CASTIEL_CONFIG.enableActivitySeed ? SEEDED_EVENTS : [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ActivityEvent[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((e) => ({ ...e, kind: normalizeKind(e.kind) }));
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return CASTIEL_CONFIG.enableActivitySeed ? SEEDED_EVENTS : [];
}

let memoryEvents: ActivityEvent[] = readStoredEvents();

export function getActivityEvents(): ActivityEvent[] {
  return memoryEvents;
}

export function pushActivityEvent(
  event: Omit<ActivityEvent, "id" | "time" | "timestamp">
): ActivityEvent {
  const next: ActivityEvent = {
    ...event,
    kind: normalizeKind(event.kind),
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    time: "Just now",
    timestamp: Date.now(),
  };
  memoryEvents = [next, ...memoryEvents].slice(0, 12);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryEvents));
    } catch {
      // Ignore storage write errors
    }
  }
  listeners.forEach((listener) => listener(memoryEvents));
  return next;
}

export function subscribeActivityEvents(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
