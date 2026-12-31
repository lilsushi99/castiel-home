import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  Pencil,
  X,
  RotateCcw,
} from "lucide-react";
import { CastielMark } from "./BrandMark";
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

type StepId =
  | "location"
  | "homeType"
  | "bedrooms"
  | "service"
  | "frequency"
  | "schedule"
  | "contactMethod"
  | "phone";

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
const FREQUENCIES: FrequencyOption[] = ["Weekly", "Every two weeks", "Monthly"];
const TIMES_OF_DAY: TimeOfDayOption[] = [
  "Morning (8am–12pm)",
  "Afternoon (12pm–4pm)",
  "Late afternoon (4pm–6pm)",
];
const CONTACT_METHODS: ContactMethodOption[] = ["WhatsApp", "Phone call"];

const MATCH_STEPS = [
  "Reviewing your request",
  "Looking for a cleaner",
  "Pairing",
];

function getActiveSteps(data: CleaningRequestData): StepId[] {
  const steps: StepId[] = ["location", "homeType", "bedrooms", "service"];
  if (data.service === "Recurring home cleaning") {
    steps.push("frequency");
  }
  steps.push("schedule", "contactMethod", "phone");
  return steps;
}

function getQuestionText(step: StepId): string {
  switch (step) {
    case "location":
      return "Where is your apartment?";
    case "homeType":
      return "What type of home is it?";
    case "bedrooms":
      return "How many bedrooms?";
    case "service":
      return "What kind of cleaning?";
    case "frequency":
      return "How often?";
    case "schedule":
      return "When should we come?";
    case "contactMethod":
      return "How should we reach you?";
    case "phone":
      return "What is your number?";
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
    case "schedule":
      return Boolean(data.date && data.timeOfDay);
    case "contactMethod":
      return Boolean(data.contactMethod);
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
    case "schedule":
      return `${formatReadableDate(data.date)} · ${data.timeOfDay}`;
    case "contactMethod":
      return data.contactMethod;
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

export function RequestChatStage() {
  const [data, setData] = useState<CleaningRequestData>(() => loadSavedRequest());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStep, setCurrentStep] = useState<StepId>("location");
  const [editingStep, setEditingStep] = useState<StepId | null>(null);
  const [typing, setTyping] = useState(false);
  const [stagePhase, setStagePhase] = useState<"chat" | "matching" | "done">("chat");
  const [matchStepIdx, setMatchStepIdx] = useState(0);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [authPlaceholderNotice, setAuthPlaceholderNotice] = useState<string | null>(null);
  const [mobileTilesOpen, setMobileTilesOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Field inputs
  const [locationDraft, setLocationDraft] = useState("");
  const [locationError, setLocationError] = useState<string | null>(null);
  const [dateDraft, setDateDraft] = useState(() => data.date || getTodayIso());
  const [timeDraft, setTimeDraft] = useState<TimeOfDayOption | "">(() => data.timeOfDay);
  const [scheduleError, setScheduleError] = useState<string | null>(null);
  const [phoneDraft, setPhoneDraft] = useState(() => data.phone);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const initializedRef = useRef(false);

  const activeSteps = useMemo(() => getActiveSteps(data), [data]);
  const completedCount = activeSteps.filter((s) => isStepComplete(s, data)).length;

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
    };
  }, []);

  // Scroll chat gently when messages or typing state changes
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, typing, currentStep, reducedMotion]);

  // Escape key closes result modal
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const scheduleTimer = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const askQuestion = (step: StepId, isEdit = false) => {
    const delay = reducedMotion ? 0 : 480;
    setCurrentStep(step);
    if (isEdit) {
      setEditingStep(step);
    }

    if (step === "location") {
      setLocationDraft(data.location);
      setLocationError(null);
    } else if (step === "schedule") {
      setDateDraft(data.date || getTodayIso());
      setTimeDraft(data.timeOfDay);
      setScheduleError(null);
    } else if (step === "phone") {
      setPhoneDraft(data.phone);
      setPhoneError(null);
    }

    if (delay === 0) {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `q-${step}-${Date.now()}`,
          sender: "castiel",
          text: isEdit ? `Update: ${getQuestionText(step)}` : getQuestionText(step),
        },
      ]);
      return;
    }

    setTyping(true);
    scheduleTimer(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `q-${step}-${Date.now()}`,
          sender: "castiel",
          text: isEdit ? `Update: ${getQuestionText(step)}` : getQuestionText(step),
        },
      ]);
    }, delay);
  };

  // Boot conversation once — restore saved answers if the user returns
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const savedSteps = getActiveSteps(data);
    const firstIncomplete = savedSteps.find((s) => !isStepComplete(s, data));

    const seeded: ChatMessage[] = [];
    for (const s of savedSteps) {
      if (isStepComplete(s, data)) {
        seeded.push({
          id: `init-q-${s}`,
          sender: "castiel",
          text: getQuestionText(s),
        });
        seeded.push({
          id: `init-a-${s}`,
          sender: "user",
          text: formatAnswerLabel(s, data),
        });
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
          text: "Your saved request is ready. Click any tile to edit, or confirm below.",
        },
      ]);
      setCurrentStep("phone");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const beginMatching = (finalData: CleaningRequestData) => {
    setTyping(false);
    setEditingStep(null);
    setAuthPlaceholderNotice(null);
    setMessages((prev) => [
      ...prev,
      {
        id: `thanks-${Date.now()}`,
        sender: "castiel",
        text: "Thank you. Give us a moment.",
      },
    ]);

    scheduleTimer(
      () => {
        setStagePhase("matching");
        setMatchStepIdx(0);

        scheduleTimer(() => setMatchStepIdx(1), reducedMotion ? 100 : 1050);
        scheduleTimer(() => setMatchStepIdx(2), reducedMotion ? 200 : 2100);
        scheduleTimer(async () => {
          const result = await requestMatch(finalData);
          setMatchResult(result);
          setStagePhase("done");
          setModalOpen(true);
        }, reducedMotion ? 320 : 3200);
      },
      reducedMotion ? 80 : 650
    );
  };

  const commitAnswer = (
    step: StepId,
    nextData: CleaningRequestData,
    displayLabel: string
  ) => {
    setData(nextData);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${step}-${Date.now()}`,
        sender: "user",
        text: displayLabel,
      },
    ]);

    const nextActive = getActiveSteps(nextData);

    // If user was editing an earlier tile, jump to first incomplete or back to review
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
            text: "Updated. Everything is filled in — click Find my cleaner when you are ready.",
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

  const handleLocationSubmit = (e: React.FormEvent) => {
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

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateDraft) {
      setScheduleError("Choose a date for the visit.");
      return;
    }
    if (!timeDraft) {
      setScheduleError("Choose a time of day.");
      return;
    }
    setScheduleError(null);
    const label = `${formatReadableDate(dateDraft)} · ${timeDraft}`;
    commitAnswer(
      "schedule",
      { ...data, date: dateDraft, timeOfDay: timeDraft },
      label
    );
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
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

  const handleStartOver = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    clearSavedRequest();
    const blank: CleaningRequestData = {
      location: "",
      homeType: "",
      bedrooms: "",
      service: "",
      frequency: "",
      date: "",
      timeOfDay: "",
      contactMethod: "",
      phone: "",
    };
    setData(blank);
    setMessages([]);
    setStagePhase("chat");
    setMatchResult(null);
    setModalOpen(false);
    setEditingStep(null);
    setAuthPlaceholderNotice(null);
    setLocationDraft("");
    setDateDraft(getTodayIso());
    setTimeDraft("");
    setPhoneDraft("");
    setLocationError(null);
    setScheduleError(null);
    setPhoneError(null);
    askQuestion("location", false);
  };

  // Summary tiles (always show Frequency tile cleanly, greyed as One-off if not recurring)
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
      value: data.location || "Street and area",
      filled: isStepComplete("location", data),
      editable: isStepComplete("location", data),
    },
    {
      step: "homeType",
      label: "Home type",
      value: data.homeType || "Flat, bungalow or duplex",
      filled: isStepComplete("homeType", data),
      editable: isStepComplete("homeType", data),
    },
    {
      step: "bedrooms",
      label: "Bedrooms",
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
      label: "Service",
      value: data.service || "Type of cleaning",
      filled: isStepComplete("service", data),
      editable: isStepComplete("service", data),
    },
    {
      step: "frequency",
      label: "Frequency",
      value:
        data.service === "Recurring home cleaning"
          ? data.frequency || "Choose schedule"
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
      step: "schedule",
      label: "Date",
      value:
        data.date && data.timeOfDay
          ? `${formatReadableDate(data.date)} · ${data.timeOfDay}`
          : "Day and time",
      filled: isStepComplete("schedule", data),
      editable: isStepComplete("schedule", data),
    },
    {
      step: "phone",
      label: "Contact",
      value:
        data.contactMethod && data.phone
          ? `${data.contactMethod} · ${data.phone}`
          : data.contactMethod || "WhatsApp or phone",
      filled: isStepComplete("contactMethod", data) && isStepComplete("phone", data),
      editable: isStepComplete("phone", data),
    },
  ];

  const allComplete = activeSteps.every((s) => isStepComplete(s, data));
  const progressPct = Math.round((completedCount / activeSteps.length) * 100);

  return (
    <>
      <div className="relative overflow-hidden rounded-[24px] border border-[#dfe4ec] bg-[#e9eef4] shadow-[0_24px_60px_-28px_rgba(15,22,32,0.24)] lg:h-[620px]">
        {/* Soft apartment room behind the panels */}
        <img
          src={ROOM_BG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#f7f8fa]/52"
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
                className="flex flex-1 flex-col gap-3 overflow-hidden lg:grid lg:grid-cols-[45%_55%] lg:gap-4"
              >
                {/* Mobile compact collapsible tile strip above chat */}
                <div className="rounded-[18px] border border-white/80 bg-white/88 backdrop-blur-xl lg:hidden">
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
                      <span className="tabular-nums rounded-md bg-[#eef2ff] px-2 py-0.5 text-[12px] font-semibold text-[#2c46d1]">
                        {completedCount}/{activeSteps.length}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-[12.5px] font-medium text-[#4a5462]">
                      {mobileTilesOpen ? "Hide" : "Show"}
                      {mobileTilesOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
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
                          <p className="text-[10.5px] font-medium text-[#646e7d]">
                            {tile.label}
                          </p>
                          <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[#0f1620]">
                            {tile.value}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* LEFT PANEL (45%): Messaging app chat from "Castiel" */}
                <section
                  aria-label="Booking chat with Castiel"
                  className="flex min-h-[470px] flex-1 flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/92 shadow-[0_18px_44px_-22px_rgba(15,22,32,0.22)] backdrop-blur-xl lg:min-h-0"
                >
                  {/* Chat header */}
                  <div className="flex items-center justify-between border-b border-[#e8ecf2] px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-2.5">
                      <CastielMark className="h-6 w-6" />
                      <div>
                        <p className="font-display text-[15px] font-semibold leading-none text-[#0f1620]">
                          Castiel
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#646e7d]">
                          Cleaning request
                        </p>
                      </div>
                    </div>

                    {completedCount > 0 && (
                      <button
                        type="button"
                        onClick={handleStartOver}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-medium text-[#4a5462] transition-colors hover:bg-[#f2f4f8] hover:text-[#0f1620]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Start over
                      </button>
                    )}
                  </div>

                  {/* Message thread */}
                  <div
                    ref={chatScrollRef}
                    className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5"
                    aria-live="polite"
                  >
                    {messages.map((msg) =>
                      msg.sender === "castiel" ? (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22 }}
                          className="flex justify-start"
                        >
                          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#eef0f4] px-3.5 py-2.5 text-[14.5px] leading-snug text-[#0f1620]">
                            {msg.text}
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22 }}
                          className="flex justify-end"
                        >
                          <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#2c46d1] px-3.5 py-2.5 text-[14.5px] leading-snug text-white">
                            {msg.text}
                          </div>
                        </motion.div>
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

                  {/* Reply composer — strictly constrained to the active question */}
                  <div className="border-t border-[#e8ecf2] bg-white/95 px-4 py-3.5 sm:px-5">
                    {!typing && currentStep === "location" && (
                      <form onSubmit={handleLocationSubmit} className="space-y-1.5" noValidate>
                        <label
                          htmlFor="chat-location-input"
                          className="block text-[12px] font-medium text-[#4a5462]"
                        >
                          {editingStep === "location"
                            ? "Edit street and area"
                            : "Street and area"}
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
                            placeholder="e.g. 14 Herbert Macaulay Way, Yaba"
                            autoComplete="street-address"
                            className="h-11 flex-1 rounded-[10px] border border-[#cfd6e2] bg-[#f7f8fa] px-3.5 text-[14.5px] text-[#0f1620] placeholder:text-[#646e7d] focus:border-[#2c46d1] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c46d1]/25"
                          />
                          <button
                            type="submit"
                            aria-label="Send address"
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
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Home type options">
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
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Bedroom count options">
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
                      <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Cleaning service options">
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
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Cleaning frequency options">
                        {FREQUENCIES.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              commitAnswer("frequency", { ...data, frequency: opt }, opt)
                            }
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-4 py-2 text-[14px] font-medium transition-colors ${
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

                    {!typing && currentStep === "schedule" && (
                      <form onSubmit={handleScheduleSubmit} className="space-y-2.5" noValidate>
                        <div className="grid gap-2 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="chat-date-input"
                              className="mb-1 block text-[11.5px] font-medium text-[#4a5462]"
                            >
                              Preferred date
                            </label>
                            <input
                              id="chat-date-input"
                              type="date"
                              min={getTodayIso()}
                              value={dateDraft}
                              onChange={(e) => {
                                setDateDraft(e.target.value);
                                if (scheduleError) setScheduleError(null);
                              }}
                              className="h-11 w-full rounded-[10px] border border-[#cfd6e2] bg-[#f7f8fa] px-3 text-[14px] text-[#0f1620] focus:border-[#2c46d1] focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div>
                            <span className="mb-1 block text-[11.5px] font-medium text-[#4a5462]">
                              Time of day
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {TIMES_OF_DAY.map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => {
                                    setTimeDraft(t);
                                    if (scheduleError) setScheduleError(null);
                                  }}
                                  className={`min-h-[38px] flex-1 cursor-pointer rounded-[8px] border px-2.5 py-1 text-[12px] font-medium whitespace-nowrap transition-colors ${
                                    timeDraft === t
                                      ? "border-[#2c46d1] bg-[#eef2ff] text-[#2c46d1]"
                                      : "border-[#dfe4ec] bg-white text-[#0f1620] hover:bg-[#f4f7ff]"
                                  }`}
                                >
                                  {t.split(" ")[0]}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        {scheduleError && (
                          <p className="text-[12.5px] font-medium text-[#b42318]">
                            {scheduleError}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="castiel-btn min-h-[44px] w-full cursor-pointer px-4 py-2 text-[14px] font-medium"
                        >
                          Continue
                        </button>
                      </form>
                    )}

                    {!typing && currentStep === "contactMethod" && (
                      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Contact method options">
                        {CONTACT_METHODS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              commitAnswer(
                                "contactMethod",
                                { ...data, contactMethod: opt },
                                opt
                              )
                            }
                            className={`min-h-[44px] cursor-pointer rounded-[10px] border px-4 py-2 text-[14px] font-medium transition-colors ${
                              data.contactMethod === opt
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
                            Phone number
                          </label>
                          <span className="text-[11.5px] text-[#4a5462]">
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

                {/* RIGHT PANEL (55%): Live "Your request" dashboard (desktop) */}
                <section
                  aria-label="Your request summary"
                  className="hidden flex-col overflow-hidden rounded-[20px] border border-white/85 bg-white/86 p-6 shadow-[0_18px_44px_-22px_rgba(15,22,32,0.18)] backdrop-blur-xl lg:flex"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0f1620]">
                        Your request
                      </h2>
                      <p className="mt-1 text-[13.5px] text-[#4a5462]">
                        Click any filled tile to edit your answer.
                      </p>
                    </div>
                    <span className="tabular-nums rounded-lg bg-[#eef2ff] px-3 py-1 text-[13px] font-semibold text-[#2c46d1]">
                      {completedCount} of {activeSteps.length}
                    </span>
                  </div>

                  {/* Slim progress bar */}
                  <div
                    className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e3e7ee]"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progressPct}
                    aria-label="Request completion"
                  >
                    <motion.div
                      className="h-full rounded-full bg-[#2c46d1]"
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>

                  {/* Dashboard of live request tiles */}
                  <div className="mt-5 grid flex-1 grid-cols-2 content-start gap-3">
                    {tiles.map((tile, idx) => {
                      const isWide = tile.step === "location" || tile.step === "phone";
                      return (
                        <button
                          key={tile.step}
                          type="button"
                          disabled={!tile.editable}
                          onClick={() => handleTileClick(tile.step)}
                          className={`group relative rounded-[16px] border p-4 text-left transition-all duration-200 ${
                            isWide ? "col-span-2" : ""
                          } ${
                            tile.filled
                              ? "cursor-pointer border-[#d5defc] bg-white shadow-[0_8px_22px_-16px_rgba(44,70,209,0.28)] hover:border-[#2c46d1]/55"
                              : "cursor-default border-[#e3e7ee] bg-[#f7f8fa]/70 opacity-60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[12px] font-medium text-[#646e7d]">
                              {tile.label}
                            </span>
                            {tile.editable ? (
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#646e7d] transition-colors group-hover:bg-[#eef2ff] group-hover:text-[#2c46d1]">
                                <Pencil className="h-3.5 w-3.5" />
                              </span>
                            ) : tile.filled ? (
                              <Check className="h-3.5 w-3.5 text-[#2c46d1]" />
                            ) : null}
                          </div>

                          <motion.p
                            key={`${tile.step}-${tile.value}`}
                            initial={
                              tile.filled && !reducedMotion
                                ? { opacity: 0, x: -10, y: 4 }
                                : false
                            }
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{
                              duration: reducedMotion ? 0 : 0.28,
                              ease: [0.16, 1, 0.3, 1],
                              delay: idx * 0.01,
                            }}
                            className={`mt-1.5 truncate text-[15px] leading-snug ${
                              tile.filled
                                ? "font-semibold text-[#0f1620]"
                                : "font-normal text-[#646e7d]"
                            }`}
                          >
                            {tile.value}
                          </motion.p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </motion.div>
            ) : (
              /* Collapsed single centred matching card */
              <motion.div
                key="matching-card"
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, y: reducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 items-center justify-center p-2"
              >
                <div className="w-full max-w-[460px] rounded-[24px] border border-white/90 bg-white/95 p-7 shadow-[0_24px_60px_-20px_rgba(15,22,32,0.28)] backdrop-blur-xl sm:p-8">
                  <div className="flex items-center gap-3">
                    <CastielMark className="h-7 w-7" />
                    <div>
                      <h2 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#0f1620]">
                        {stagePhase === "done"
                          ? matchResult?.status === "matched"
                            ? "Cleaner found"
                            : "Still searching"
                          : "Matching your home"}
                      </h2>
                      <p className="mt-0.5 text-[13.5px] text-[#4a5462]">
                        {stagePhase === "done"
                          ? "Your request details are saved."
                          : "Thank you. Give us a moment."}
                      </p>
                    </div>
                  </div>

                  <ol className="mt-6 space-y-3">
                    {MATCH_STEPS.map((label, idx) => {
                      const finished =
                        stagePhase === "done" || idx < matchStepIdx;
                      const active =
                        stagePhase === "matching" && idx === matchStepIdx;

                      return (
                        <li
                          key={label}
                          className={`flex items-center gap-3.5 rounded-xl border px-4 py-3 text-[14.5px] transition-colors ${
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
                        onClick={() => setModalOpen(true)}
                        className="castiel-btn min-h-[44px] flex-1 cursor-pointer px-4 py-2 text-[14px] font-medium"
                      >
                        View update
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
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Match result pop-up dialog */}
      {modalOpen && matchResult && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="match-modal-title"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f1620]/50 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] rounded-[24px] border border-[#e6e9ef] bg-white p-7 shadow-[0_28px_72px_-20px_rgba(15,22,32,0.42)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#4a5462] hover:bg-[#f2f4f8] hover:text-[#0f1620]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef2ff] text-[#2c46d1]">
              <CastielMark className="h-6 w-6" />
            </div>

            {matchResult.status === "matched" ? (
              <>
                <h2
                  id="match-modal-title"
                  className="font-display mt-5 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[#0f1620]"
                >
                  We have found you a cleaner.
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4a5462]">
                  Log in to confirm your booking. Your request details are saved
                  so nothing gets lost.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      setAuthPlaceholderNotice(
                        "Login pages are coming next. Your answers are saved locally."
                      )
                    }
                    className="castiel-btn min-h-[46px] flex-1 cursor-pointer px-5 py-2.5 text-[14.5px] font-medium"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAuthPlaceholderNotice(
                        "Account creation is coming next. Your answers are saved locally."
                      )
                    }
                    className="min-h-[46px] flex-1 cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-5 py-2.5 text-[14.5px] font-medium text-[#0f1620] transition-colors hover:bg-[#eef0f3]"
                  >
                    Create account
                  </button>
                </div>

                {authPlaceholderNotice && (
                  <p className="mt-4 rounded-xl bg-[#f4f6fa] px-3.5 py-2.5 text-[13px] leading-snug text-[#4a5462]">
                    {authPlaceholderNotice}
                  </p>
                )}
              </>
            ) : (
              <>
                <h2
                  id="match-modal-title"
                  className="font-display mt-5 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[#0f1620]"
                >
                  We are still looking.
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4a5462]">
                  {matchResult.channel === "WhatsApp"
                    ? "We will reach you on WhatsApp."
                    : "We will reach you by phone."}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      setStagePhase("chat");
                    }}
                    className="castiel-btn min-h-[46px] flex-1 cursor-pointer px-5 py-2.5 text-[14.5px] font-medium"
                  >
                    Edit request
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-[46px] flex-1 cursor-pointer rounded-[9px] border border-[#dfe4ec] bg-white px-5 py-2.5 text-[14.5px] font-medium text-[#0f1620] transition-colors hover:bg-[#eef0f3]"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
