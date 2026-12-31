import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, Check, ChevronDown, ChevronUp, Pencil, RotateCcw } from "lucide-react";
import { CastielMark } from "./BrandMark";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";
import { pushActivityEvent } from "../lib/activityStore";
import {
  type BedroomOption,
  type CleaningRequestData,
  type CleaningServiceOption,
  type ContactMethodOption,
  type FrequencyOption,
  type HomeTypeOption,
  type MatchResult,
  type TimeOfDayOption,
  clearSavedRequest,
  formatReadableDate,
  loadSavedRequest,
  requestMatch,
  saveRequest,
  validatePhoneNumber,
} from "../lib/requestMatch";

const ROOM_BG = "/src/assets/images/castiel_about_living_1798663587044.jpg";

type StepId = "location" | "homeType" | "bedrooms" | "service" | "frequency" | "phone";

interface ChatMessage {
  id: string;
  sender: "castiel" | "user";
  text: string;
}

const HOME_TYPES: HomeTypeOption[] = ["Flat", "Bungalow", "Duplex"];
const BEDROOMS: BedroomOption[] = ["1", "2", "3", "4 or more"];
const SERVICES: CleaningServiceOption[] = [
  "Recurring home cleaning",
  "One-time cleaning",
  "Deep cleaning",
  "Move-in or move-out cleaning",
];
const FREQUENCIES: FrequencyOption[] = [
  "4× monthly",
  "5× monthly",
  "Every two weeks",
  "Weekly",
];
const TIMES_OF_DAY: TimeOfDayOption[] = [
  "Morning (8am–12pm)",
  "Afternoon (12pm–4pm)",
  "Late afternoon (4pm–6pm)",
];
const CONTACT_METHODS: ContactMethodOption[] = ["WhatsApp", "Phone call"];

const MATCH_STEPS = [
  "Reviewing request",
  "Searching nearby cleaners",
  "Pairing",
];

// 16 seconds total matching duration (within requested 15–20s window)
const TOTAL_MATCH_MS = 16000;

function getActiveSteps(data: CleaningRequestData): StepId[] {
  const steps: StepId[] = ["location", "homeType", "bedrooms", "service"];
  if (data.service === "Recurring home cleaning") {
    steps.push("frequency");
  }
  steps.push("phone");
  return steps;
}

function getQuestionText(step: StepId): string {
  switch (step) {
    case "location":
      return "Where is your apartment located?";
    case "homeType":
      return "What apartment or home size is it?";
    case "bedrooms":
      return "How many rooms or bedrooms?";
    case "service":
      return "What kind of cleaning do you need?";
    case "frequency":
      return "Which recurring cadence works best?";
    case "phone":
      return "What is your phone or WhatsApp number?";
  }
}

function isStepComplete(step: StepId, data: CleaningRequestData): boolean {
  switch (step) {
    case "location":
      return data.location.trim().length >= 4;
    case "homeType":
      return Boolean(data.homeType);
    case "bedrooms":
      return Boolean(data.bedrooms);
    case "service":
      return Boolean(data.service);
    case "frequency":
      return Boolean(data.frequency);
    case "phone":
      return validatePhoneNumber(data.phone).valid;
  }
}

function formatAnswerLabel(step: StepId, data: CleaningRequestData): string {
  switch (step) {
    case "location":
      return data.location;
    case "homeType":
      return data.homeType;
    case "bedrooms":
      return data.bedrooms === "1" ? "1 bedroom" : `${data.bedrooms} bedrooms`;
    case "service":
      return data.service;
    case "frequency":
      return data.frequency;
    case "phone":
      return data.phone;
  }
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function RequestChatStage({
  onOverlayChange,
}: {
  onOverlayChange?: (open: boolean) => void;
}) {
  const [data, setData] = useState<CleaningRequestData>(() => loadSavedRequest());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStep, setCurrentStep] = useState<StepId>("location");
  const [editingStep, setEditingStep] = useState<StepId | null>(null);
  const [typing, setTyping] = useState(false);
  const [stagePhase, setStagePhase] = useState<"chat" | "matching" | "done" | "confirmed">("chat");
  const [matchStepIdx, setMatchStepIdx] = useState(0);
  const [matchSecondsLeft, setMatchSecondsLeft] = useState(16);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [mobileTilesOpen, setMobileTilesOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [prefSaved, setPrefSaved] = useState(false);

  const [locationDraft, setLocationDraft] = useState("");
  const [locationError, setLocationError] = useState<string | null>(null);
  const [phoneDraft, setPhoneDraft] = useState(() => data.phone);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const countdownRef = useRef<number | null>(null);
  const initializedRef = useRef(false);

  const activeSteps = useMemo(() => getActiveSteps(data), [data]);
  const completedCount = activeSteps.filter((s) => isStepComplete(s, data)).length;

  useEffect(() => {
    onOverlayChange?.(authModalOpen);
  }, [authModalOpen, onOverlayChange]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    saveRequest(data);
  }, [data]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (countdownRef.current) window.clearInterval(countdownRef.current);
    };
  }, []);

  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, typing, currentStep, reducedMotion]);

  const scheduleTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const askQuestion = (step: StepId, isEdit = false) => {
    const delay = reducedMotion ? 0 : 420;
    setCurrentStep(step);
    if (isEdit) setEditingStep(step);

    if (step === "location") {
      setLocationDraft(data.location);
      setLocationError(null);
    } else if (step === "phone") {
      setPhoneDraft(data.phone);
      setPhoneError(null);
    }

    const pushPrompt = () => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `q-${step}-${Date.now()}`,
          sender: "castiel",
          text: isEdit ? `Update: ${getQuestionText(step)}` : getQuestionText(step),
        },
      ]);
    };

    if (delay === 0) {
      pushPrompt();
      return;
    }

    setTyping(true);
    scheduleTimer(pushPrompt, delay);
  };

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const savedSteps = getActiveSteps(data);
    const firstIncomplete = savedSteps.find((s) => !isStepComplete(s, data));

    const seeded: ChatMessage[] = [];
    for (const s of savedSteps) {
      if (isStepComplete(s, data)) {
        seeded.push({ id: `init-q-${s}`, sender: "castiel", text: getQuestionText(s) });
        seeded.push({ id: `init-a-${s}`, sender: "user", text: formatAnswerLabel(s, data) });
      } else {
        break;
      }
    }

    if (firstIncomplete) {
      setMessages(seeded);
      askQuestion(firstIncomplete, false);
    } else {
      setMessages([
        ...seeded,
        {
          id: "restored-ready",
          sender: "castiel",
          text: "Your saved request is ready. Click any tile to edit, or find a cleaner below.",
        },
      ]);
      setCurrentStep("phone");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const beginMatching = (finalData: CleaningRequestData) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (countdownRef.current) window.clearInterval(countdownRef.current);

    setTyping(false);
    setEditingStep(null);
    setAuthError(null);
    setPrefSaved(false);

    // Wire real intake submission into the shared activity event store
    pushActivityEvent({
      kind: "request",
      title: "New booking request",
      detail: `Requested a ${finalData.bedrooms}-bedroom ${finalData.homeType.toLowerCase()} clean in ${finalData.location}.`,
    });

    setStagePhase("matching");
    setMatchStepIdx(0);
    setMatchSecondsLeft(reducedMotion ? 1 : TOTAL_MATCH_MS / 1000);

    const totalMs = reducedMotion ? 1200 : TOTAL_MATCH_MS;

    if (!reducedMotion) {
      const started = Date.now();
      countdownRef.current = window.setInterval(() => {
        const remaining = Math.max(0, Math.ceil((totalMs - (Date.now() - started)) / 1000));
        setMatchSecondsLeft(remaining);
        if (remaining <= 0 && countdownRef.current) {
          window.clearInterval(countdownRef.current);
        }
      }, 250);
    }

    scheduleTimer(() => setMatchStepIdx(1), Math.round(totalMs * 0.34));
    scheduleTimer(() => setMatchStepIdx(2), Math.round(totalMs * 0.68));
    scheduleTimer(async () => {
      if (countdownRef.current) window.clearInterval(countdownRef.current);
      const result = await requestMatch(finalData);
      setMatchResult(result);
      setStagePhase("done");
      setAuthModalOpen(true);

      if (result.status === "matched") {
        pushActivityEvent({
          kind: "matched",
          title: "Cleaner matched",
          detail: `A vetted cleaner is ready for ${finalData.location}.`,
        });
      }
    }, totalMs);
  };

  const commitAnswer = (
    step: StepId,
    nextData: CleaningRequestData,
    displayLabel: string
  ) => {
    setData(nextData);
    setMessages((prev) => [
      ...prev,
      { id: `a-${step}-${Date.now()}`, sender: "user", text: displayLabel },
    ]);

    const nextActive = getActiveSteps(nextData);

    if (editingStep) {
      setEditingStep(null);
      const nextIncomplete = nextActive.find((s) => !isStepComplete(s, nextData));
      if (nextIncomplete) {
        askQuestion(nextIncomplete, false);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `updated-${Date.now()}`,
            sender: "castiel",
            text: "Updated. Everything is saved — click Find my cleaner when ready.",
          },
        ]);
      }
      return;
    }

    const currIdx = nextActive.indexOf(step);
    const nextStep = nextActive[currIdx + 1];
    if (nextStep) {
      if (isStepComplete(nextStep, nextData)) {
        const remaining = nextActive.find((s) => !isStepComplete(s, nextData));
        if (remaining) {
          askQuestion(remaining, false);
        } else {
          beginMatching(nextData);
        }
      } else {
        askQuestion(nextStep, false);
      }
    } else {
      beginMatching(nextData);
    }
  };

  const handleTileClick = (step: StepId) => {
    if (stagePhase !== "chat") return;
    if (!isStepComplete(step, data) && step !== currentStep) return;
    if (step === editingStep && !typing) return;
    setMobileTilesOpen(false);
    askQuestion(step, isStepComplete(step, data));
  };

  const handleLocationSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = locationDraft.trim();
    if (cleaned.length < 4) {
      setLocationError("Enter your street and area (at least 4 characters).");
      return;
    }
    setLocationError(null);
    commitAnswer("location", { ...data, location: cleaned }, cleaned);
  };

  const handleServiceSelect = (service: CleaningServiceOption) => {
    const nextData: CleaningRequestData = {
      ...data,
      service,
      frequency: service === "Recurring home cleaning" ? data.frequency : "",
    };
    commitAnswer("service", nextData, service);
  };

  const handlePhoneSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validatePhoneNumber(phoneDraft);
    if (!check.valid) {
      setPhoneError(check.error || "Enter a valid phone number.");
      return;
    }
    setPhoneError(null);
    const trimmed = phoneDraft.trim();
    commitAnswer("phone", { ...data, phone: trimmed }, trimmed);
  };

  const handleAuthConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (authEmail.trim().length < 5 || !authEmail.includes("@")) {
      setAuthError("Enter a valid email address to continue.");
      return;
    }
    setAuthError(null);
    setAuthModalOpen(false);
    setStagePhase("confirmed");
    pushActivityEvent({
      kind: "confirmed",
      title: "Booking confirmed",
      detail: `Confirmed preferences unlocked for ${data.location}.`,
    });
  };

  const handleSavePreferences = (e: FormEvent) => {
    e.preventDefault();
    saveRequest(data);
    setPrefSaved(true);
    pushActivityEvent({
      kind: "confirmed",
      title: "Schedule saved",
      detail: `${data.service || "Home clean"} scheduled for ${data.location}.`,
    });
  };

  const handleStartOver = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (countdownRef.current) window.clearInterval(countdownRef.current);
    clearSavedRequest();
    const blank: CleaningRequestData = {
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
    setData(blank);
    setMessages([]);
    setStagePhase("chat");
    setMatchResult(null);
    setAuthModalOpen(false);
    setEditingStep(null);
    setLocationDraft("");
    setPhoneDraft("");
    setLocationError(null);
    setPhoneError(null);
    setPrefSaved(false);
    askQuestion("location", false);
  };

  const tiles: Array<{
    step: StepId;
    label: string;
    value: string;
    filled: boolean;
    editable: boolean;
  }> = [
    {
      step: "location",
      label: "Location",
      value: data.location || "e.g. Oda Road, Akure",
      filled: isStepComplete("location", data),
      editable: isStepComplete("location", data),
    },
    {
      step: "homeType",
      label: "Home size",
      value: data.homeType || "Flat, bungalow or duplex",
      filled: isStepComplete("homeType", data),
      editable: isStepComplete("homeType", data),
    },
    {
      step: "bedrooms",
      label: "Rooms",
      value: data.bedrooms
        ? data.bedrooms === "1"
          ? "1 bedroom"
          : `${data.bedrooms} bedrooms`
        : "Not selected",
      filled: isStepComplete("bedrooms", data),
      editable: isStepComplete("bedrooms", data),
    },
    {
      step: "service",
      label: "Cleaning type",
      value: data.service || "Recurring, one-time, deep, or move",
      filled: isStepComplete("service", data),
      editable: isStepComplete("service", data),
    },
    {
      step: "frequency",
      label: "Cadence",
      value:
        data.service === "Recurring home cleaning"
          ? data.frequency || "4× or 5× monthly"
          : data.service
          ? "Single visit"
          : "For recurring only",
      filled:
        data.service === "Recurring home cleaning"
          ? isStepComplete("frequency", data)
          : Boolean(data.service),
      editable:
        data.service === "Recurring home cleaning" &&
        isStepComplete("frequency", data),
    },
    {
      step: "phone",
      label: "Phone / WhatsApp",
      value: data.phone || "Used only for this booking",
      filled: isStepComplete("phone", data),
      editable: isStepComplete("phone", data),
    },
  ];

  const allComplete = activeSteps.every((s) => isStepComplete(s, data));
  const progressPct = Math.round((completedCount / activeSteps.length) * 100);

  return (
    <>
      <div className="relative overflow-hidden rounded-[24px] border border-[#dfe4ec] bg-[#e9eef4] shadow-[0_24px_60px_-28px_rgba(15,22,32,0.24)] lg:h-[620px]">
        <img
          src={ROOM_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#f7f8fa]/58"
        />

        <div className="relative z-10 flex h-full min-h-[560px] flex-col p-3 sm:p-5 lg:min-h-0">
          <AnimatePresence mode="wait">
            {stagePhase === "chat" ? (
              <motion.div
                key="chat-grid"
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col gap-3 overflow-hidden lg:grid lg:grid-cols-[46%_54%] lg:gap-4"
              >
                <div className="rounded-[18px] border border-white/80 bg-white/90 backdrop-blur-xl lg:hidden">
                  <button
                    type="button"
                    onClick={() => setMobileTilesOpen((prev) => !prev)}
                    aria-expanded={mobileTilesOpen}
                    className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-[15px] font-semibold text-[#0f1620]">
                        Your request
                      </span>
                      <span className="tabular-nums text-[12px] font-semibold text-[#2c46d1]">
                        {completedCount}/{activeSteps.length}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-[12.5px] font-medium text-[#4a5462]">
                      {mobileTilesOpen ? "Hide" : "Show"}
                      {mobileTilesOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </span>
                  </button>

                  {mobileTilesOpen && (
                    <div className="grid grid-cols-2 gap-2 border-t border-[#e8ecf2] p-3">
                      {tiles.map((tile) => (
                        <button
                          key={tile.step}
                          type="button"
                          disabled={!tile.editable}
                          onClick={() => handleTileClick(tile.step)}
                          className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                            tile.filled
                              ? "cursor-pointer border-[#d5defc] bg-white hover:border-[#2c46d1]/50"
                              : "cursor-default border-[#e6eaf0] bg-[#f6f7fa]/85 opacity-65"
                          }`}
                        >
                          <p className="text-[11px] font-medium text-[#646e7d]">{tile.label}</p>
                          <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[#0f1620]">
                            {tile.value}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Chat column */}
                <section
                  aria-label="Booking chat with Castiel"
                  className="flex min-h-[460px] flex-1 flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/94 shadow-[0_18px_44px_-22px_rgba(15,22,32,0.22)] backdrop-blur-xl lg:min-h-0"
                >
                  <div className="flex items-center justify-between border-b border-[#e8ecf2] px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-2.5">
                      <CastielMark className="h-7 w-7" size={28} />
                      <div>
                        <p className="font-display text-[15px] font-semibold leading-none text-[#0f1620]">
                          Castiel
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#646e7d]">Cleaning request</p>
                      </div>
                    </div>

                    {completedCount > 0 && (
                      <button
                        type="button"
                        onClick={handleStartOver}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-medium text-[#4a5462] transition-colors hover:bg-[#f2f4f8] hover:text-[#0f1620]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Start over
                      </button>
                    )}
                  </div>

                  <div
                    ref={chatScrollRef}
                    className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5"
                    aria-live="polite"
                  >
                    {messages.map((msg) =>
                      msg.sender === "castiel" ? (
                        <div key={msg.id} className="flex justify-start">
                          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#eef0f4] px-3.5 py-2.5 text-[14.5px] leading-snug text-[#0f1620]">
                            {msg.text}
                          </div>
                        </div>
                      ) : (
                        <div key={msg.id} className="flex justify-end">
                          <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#2c46d1] px-3.5 py-2.5 text-[14.5px] leading-snug text-white">
                            {msg.text}
                          </div>
                        </div>
                      )
                    )}

                    {typing && (
                      <div className="flex justify-start" aria-label="Castiel is typing">
                        <div className="inline-flex items-center gap-1 rounded-2xl rounded-tl-md bg-[#eef0f4] px-4 py-3">
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#4a5462]" />
                          <span
                            className="typing-dot h-1.5 w-1.5 rounded-full bg-[#4a5462]"
                            style={{ animationDelay: "160ms" }}
                          />
                          <span
                            className="typing-dot h-1.5 w-1.5 rounded-full bg-[#4a5462]"
                            style={{ animationDelay: "320ms" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-[#e8ecf2] bg-white/95 px-4 py-3.5 sm:px-5">
                    {!typing && currentStep === "location" && (
                      <form onSubmit={handleLocationSubmit} className="space-y-1.5" noValidate>
                        <label
                          htmlFor="chat-location-input"
                          className="block text-[12px] font-medium text-[#4a5462]"
                        >
                          {editingStep === "location" ? "Edit location" : "Location"}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="chat-location-input"
                            type="text"
                            value={locationDraft}
                            onChange={(e) => {
                              setLocationDraft(e.target.value);
                              if (locationError) setLocationError(null);
                            }}
                            placeholder="e.g. Oda Road, Akure"
                            autoComplete="street-address"
                            className="h-11 flex-1 rounded-[10px] border border-[#cfd6e2] bg-[#f7f8fa] px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/25"
                          />
                          <button
                            type="submit"
                            aria-label="Send location"
                            className="castiel-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
                          >
                            <ArrowUp className="h-4.5 w-4.5 stroke-[2.4]" />
                          </button>
                        </div>
                        {locationError && (
                          <p className="text-[12.5px] font-medium text-[#b42318]">
                            {locationError}
                          </p>
                        )}
                      </form>
                    )}

                    {!typing && currentStep === "homeType" && (
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Apartment size">
                        {HOME_TYPES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              commitAnswer("homeType", { ...data, homeType: opt }, opt)
                            }
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-4 py-2 text-[14px] font-medium transition-colors ${
                              data.homeType === opt
                                ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                                : "border-[#dfe4ec] bg-white text-[#0f1620] hover:border-[#2c46d1]/50 hover:bg-[#f4f7ff]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {!typing && currentStep === "bedrooms" && (
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Number of rooms">
                        {BEDROOMS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              commitAnswer(
                                "bedrooms",
                                { ...data, bedrooms: opt },
                                opt === "1" ? "1 bedroom" : `${opt} bedrooms`
                              )
                            }
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-4 py-2 text-[14px] font-medium transition-colors ${
                              data.bedrooms === opt
                                ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                                : "border-[#dfe4ec] bg-white text-[#0f1620] hover:border-[#2c46d1]/50 hover:bg-[#f4f7ff]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {!typing && currentStep === "service" && (
                      <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Cleaning type">
                        {SERVICES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleServiceSelect(opt)}
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-3.5 py-2 text-left text-[13.5px] font-medium transition-colors ${
                              data.service === opt
                                ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                                : "border-[#dfe4ec] bg-white text-[#0f1620] hover:border-[#2c46d1]/50 hover:bg-[#f4f7ff]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {!typing && currentStep === "frequency" && (
                      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Recurring cadence">
                        {FREQUENCIES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              commitAnswer("frequency", { ...data, frequency: opt }, opt)
                            }
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                              data.frequency === opt
                                ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                                : "border-[#dfe4ec] bg-white text-[#0f1620] hover:border-[#2c46d1]/50 hover:bg-[#f4f7ff]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}

                    {!typing && currentStep === "phone" && (
                      <form onSubmit={handlePhoneSubmit} className="space-y-2" noValidate>
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="chat-phone-input"
                            className="text-[12px] font-medium text-[#0f1620]"
                          >
                            Phone / WhatsApp
                          </label>
                          <span className="text-[12px] text-[#4a5462]">
                            Used only for this booking.
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            id="chat-phone-input"
                            type="tel"
                            inputMode="tel"
                            value={phoneDraft}
                            onChange={(e) => {
                              setPhoneDraft(e.target.value);
                              if (phoneError) setPhoneError(null);
                            }}
                            placeholder="0803 123 4567"
                            autoComplete="tel"
                            className="h-11 flex-1 rounded-[10px] border border-[#cfd6e2] bg-[#f7f8fa] px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/25"
                          />
                          <button
                            type="submit"
                            aria-label="Send phone number"
                            className="castiel-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center"
                          >
                            <ArrowUp className="h-4.5 w-4.5 stroke-[2.4]" />
                          </button>
                        </div>
                        {phoneError && (
                          <p className="text-[12.5px] font-medium text-[#b42318]">
                            {phoneError}
                          </p>
                        )}
                      </form>
                    )}

                    {!typing && allComplete && !editingStep && (
                      <button
                        type="button"
                        onClick={() => beginMatching(data)}
                        className="castiel-btn mt-2.5 min-h-[44px] w-full cursor-pointer px-4 py-2 text-[14px] font-medium"
                      >
                        Find my cleaner
                      </button>
                    )}
                  </div>
                </section>

                {/* Live summary tiles column */}
                <section
                  aria-label="Your request summary"
                  className="hidden flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/88 p-6 shadow-[0_18px_44px_-22px_rgba(15,22,32,0.18)] backdrop-blur-xl lg:flex"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                        Your request
                      </h2>
                      <p className="mt-1 text-[13.5px] text-[#4a5462]">
                        Click any filled tile to update your answer.
                      </p>
                    </div>
                    <span className="tabular-nums text-[13px] font-semibold text-[#2c46d1]">
                      {completedCount} of {activeSteps.length}
                    </span>
                  </div>

                  <div
                    className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e3e7ee]"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progressPct}
                    aria-label="Request completion"
                  >
                    <div
                      className="h-full rounded-full bg-[#2c46d1] transition-[width] duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <div className="mt-5 grid flex-1 grid-cols-2 content-start gap-3">
                    {tiles.map((tile) => {
                      const isWide = tile.step === "location" || tile.step === "phone";
                      return (
                        <button
                          key={tile.step}
                          type="button"
                          disabled={!tile.editable}
                          onClick={() => handleTileClick(tile.step)}
                          className={`group relative rounded-[16px] border p-4 text-left transition-colors ${
                            isWide ? "col-span-2" : ""
                          } ${
                            tile.filled
                              ? "cursor-pointer border-[#d5defc] bg-white hover:border-[#2c46d1]/60"
                              : "cursor-default border-[#e3e7ee] bg-[#f7f8fa]/75 opacity-65"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12px] font-medium text-[#646e7d]">
                              {tile.label}
                            </span>
                            {tile.editable ? (
                              <Pencil className="h-3.5 w-3.5 text-[#646e7d] group-hover:text-[#2c46d1]" />
                            ) : tile.filled ? (
                              <Check className="h-3.5 w-3.5 text-[#2c46d1]" />
                            ) : null}
                          </div>

                          <p
                            className={`mt-1.5 truncate text-[15px] leading-snug ${
                              tile.filled
                                ? "font-semibold text-[#0f1620]"
                                : "font-normal text-[#646e7d]"
                            }`}
                          >
                            {tile.value}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </motion.div>
            ) : stagePhase === "matching" || stagePhase === "done" ? (
              <motion.div
                key="matching-card"
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 items-center justify-center p-2"
              >
                <div className="w-full max-w-[460px] rounded-[24px] border border-white/90 bg-white/96 p-7 shadow-[0_24px_60px_-20px_rgba(15,22,32,0.28)] sm:p-8">
                  <div className="flex items-center gap-3">
                    <CastielMark className="h-8 w-8" size={32} />
                    <div>
                      <h2 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                        {stagePhase === "done"
                          ? matchResult?.status === "matched"
                            ? "Cleaner found"
                            : "Still searching"
                          : "Finding a cleaner"}
                      </h2>
                      <p className="mt-0.5 text-[13.5px] text-[#4a5462]">
                        {stagePhase === "done"
                          ? "Log in or sign up to confirm your booking."
                          : `About ${matchSecondsLeft}s remaining · no cleaner details shown yet`}
                      </p>
                    </div>
                  </div>

                  <ol className="mt-6 space-y-3">
                    {MATCH_STEPS.map((label, idx) => {
                      const finished = stagePhase === "done" || idx < matchStepIdx;
                      const active = stagePhase === "matching" && idx === matchStepIdx;
                      return (
                        <li
                          key={label}
                          className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 text-[14.5px] ${
                            finished
                              ? "border-[#d5defc] bg-[#f4f7ff] text-[#0f1620]"
                              : active
                              ? "border-[#2c46d1] bg-white text-[#0f1620]"
                              : "border-[#e6eaf0] bg-[#f7f8fa] text-[#646e7d]"
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                              finished
                                ? "bg-[#2c46d1] text-white"
                                : active
                                ? "border-2 border-[#2c46d1] border-t-transparent animate-spin"
                                : "border border-[#cfd6e2] bg-white"
                            }`}
                          >
                            {finished && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                          </span>
                          <span className={finished || active ? "font-semibold" : "font-medium"}>
                            {label}
                          </span>
                        </li>
                      );
                    })}
                  </ol>

                  {stagePhase === "done" && (
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAuthModalOpen(true)}
                        className="castiel-btn min-h-[44px] flex-1 cursor-pointer px-4 py-2 text-[14px] font-medium"
                      >
                        Continue to confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setStagePhase("chat")}
                        className="min-h-[44px] cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] hover:bg-[#eef0f3]"
                      >
                        Edit request
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              /* Post-auth step: remaining preferences & pricing note shown only after confirmation */
              <motion.div
                key="confirmed-prefs"
                initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.28 }}
                className="flex flex-1 items-center justify-center overflow-y-auto p-2"
              >
                <form
                  onSubmit={handleSavePreferences}
                  className="w-full max-w-[540px] rounded-[24px] border border-white/90 bg-white/96 p-6 shadow-[0_24px_60px_-20px_rgba(15,22,32,0.28)] sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                        Booking confirmed — finish preferences
                      </h2>
                      <p className="mt-1 text-[14px] text-[#4a5462]">
                        {data.location} · {data.homeType} · {data.bedrooms} bedrooms · {data.service}
                        {data.frequency ? ` (${data.frequency})` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pref-date" className="mb-1.5 block text-[13px] font-medium text-[#0f1620]">
                        Preferred start date
                      </label>
                      <input
                        id="pref-date"
                        type="date"
                        min={getTodayIso()}
                        value={data.date}
                        onChange={(e) => setData((prev) => ({ ...prev, date: e.target.value }))}
                        className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="pref-contact" className="mb-1.5 block text-[13px] font-medium text-[#0f1620]">
                        Preferred update channel
                      </label>
                      <select
                        id="pref-contact"
                        value={data.contactMethod || "WhatsApp"}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            contactMethod: e.target.value as ContactMethodOption,
                          }))
                        }
                        className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:outline-none"
                      >
                        {CONTACT_METHODS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="mb-1.5 block text-[13px] font-medium text-[#0f1620]">
                      Preferred arrival window
                    </span>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {TIMES_OF_DAY.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setData((prev) => ({ ...prev, timeOfDay: slot }))}
                          className={`min-h-[44px] cursor-pointer rounded-[9px] border px-3 py-2 text-[12.5px] font-medium ${
                            data.timeOfDay === slot
                              ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                              : "border-[#dfe4ec] bg-white text-[#0f1620] hover:bg-[#f4f7ff]"
                          }`}
                        >
                          {slot.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="pref-notes" className="mb-1.5 block text-[13px] font-medium text-[#0f1620]">
                      Access or cleaning notes
                    </label>
                    <input
                      id="pref-notes"
                      type="text"
                      value={data.accessNotes}
                      onChange={(e) => setData((prev) => ({ ...prev, accessNotes: e.target.value }))}
                      placeholder="Gate instructions or focus rooms"
                      className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none"
                    />
                  </div>

                  <div className="mt-4 rounded-xl bg-[#f4f6fa] px-4 py-3 text-[13px] text-[#4a5462]">
                    Final pricing is shared directly via {data.contactMethod || "WhatsApp"} once your cleaner assignment and visit window are locked in.
                  </div>

                  {prefSaved && (
                    <p className="mt-3 flex items-center gap-2 text-[13.5px] font-medium text-[#15803d]">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                      Preferences saved for {data.date ? formatReadableDate(data.date) : "your visit"}.
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="submit"
                      className="castiel-btn min-h-[44px] flex-1 cursor-pointer px-5 py-2 text-[14.5px] font-medium"
                    >
                      Save preferences
                    </button>
                    <button
                      type="button"
                      onClick={handleStartOver}
                      className="min-h-[44px] cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-4 py-2 text-[14px] font-medium text-[#0f1620] hover:bg-[#eef0f3]"
                    >
                      New request
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Radix Dialog Auth Gate Overlay */}
      <Dialog open={authModalOpen} onOpenChange={setAuthModalOpen}>
        <DialogContent>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2ff]">
            <CastielMark className="h-7 w-7" size={28} />
          </div>

          {matchResult?.status === "still_looking" ? (
            <>
              <DialogTitle className="mt-4">We are still searching nearby.</DialogTitle>
              <DialogDescription>
                Your details are saved and we will reach you on {matchResult.channel}.
              </DialogDescription>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="castiel-btn mt-6 min-h-[46px] w-full cursor-pointer px-5 py-2.5 text-[14.5px] font-medium"
              >
                Close
              </button>
            </>
          ) : (
            <>
              <DialogTitle className="mt-4">We have found you a cleaner.</DialogTitle>
              <DialogDescription>
                Log in or sign up to confirm your booking. All your answers are saved across login.
              </DialogDescription>

              <div className="mt-5 grid grid-cols-2 gap-1 rounded-[10px] bg-[#eef0f3] p-1">
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className={`min-h-[40px] cursor-pointer rounded-[7px] text-[13.5px] font-medium transition-colors ${
                    authMode === "login" ? "bg-white text-[#0f1620] shadow-xs" : "text-[#4a5462]"
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("signup")}
                  className={`min-h-[40px] cursor-pointer rounded-[7px] text-[13.5px] font-medium transition-colors ${
                    authMode === "signup" ? "bg-white text-[#0f1620] shadow-xs" : "text-[#4a5462]"
                  }`}
                >
                  Sign up
                </button>
              </div>

              <form onSubmit={handleAuthConfirm} className="mt-4 space-y-3" noValidate>
                <div>
                  <label htmlFor="auth-email" className="mb-1 block text-[13px] font-medium text-[#0f1620]">
                    Email address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    value={authEmail}
                    onChange={(e) => {
                      setAuthEmail(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="min-h-[44px] w-full rounded-[9px] border border-[#cfd6e2] bg-white px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/25"
                  />
                  {authError && (
                    <p className="mt-1.5 text-[12.5px] font-medium text-[#b42318]">
                      {authError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="castiel-btn min-h-[46px] w-full cursor-pointer px-5 py-2.5 text-[14.5px] font-medium"
                >
                  {authMode === "login" ? "Log in & confirm booking" : "Sign up & confirm booking"}
                </button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
