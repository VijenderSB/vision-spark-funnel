import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Minus, Send, X } from "lucide-react";
import { AditiAvatar } from "@/components/aditi/AditiAvatar";
import { askAditi, createAditiEnquiry } from "@/lib/aditi/aditi.functions";
import {
  COPY,
  detectIntent,
  detectLang,
  detectPanel,
  findKnownPlace,
  insuranceKeys,
  insuranceValue,
  isUrgent,
  looksLikeQuestion,
  parseAge,
  parseInsurer,
  parseLocation,
  parseYesNo,
  visionKeys,
  type Intent,
  type InsuranceKey,
  type Lang,
  type VisionKey,
  type YesNo,
} from "@/lib/aditi/engine";
import { findPhoneCandidate, normalizePhone } from "@/lib/aditi/phone";
import { ageGroups, type AgeGroup, type ChatFields, type ChatTopic } from "@/lib/aditi/schema";

// Aditi — AI Cataract Care Assistant.
// Fixed flow: age → location → vision problem → insurance → mobile (+ consent) → thank you.
// The enquiry is saved once, when the mobile number is submitted with consent.
// Capture is deterministic; the AI (if configured) only phrases answers to side questions.

type Step = "age" | "location" | "vision" | "insurance" | "phone" | "consent" | "done";
type Msg = { id: number; from: "bot" | "user"; text: string; tone?: "urgent" | "error" | "success" };
type Values = {
  age?: number | null;
  ageGroup?: AgeGroup | null;
  location?: string | null;
  vision?: string | null;
  visionKey?: VisionKey | null;
  mediclaim?: YesNo | null;
  insurer?: string | null;
};
type ChatState = {
  v: 2;
  lang: Lang;
  msgs: Msg[];
  step: Step;
  paused: boolean; // urgent symptoms: flow paused until the visitor chooses to continue
  values: Values;
  skipped: Step[];
  phone: { value: string; display: string } | null;
  enquiryId: string | null;
  retry: boolean;
  nextId: number;
};
type View = "closed" | "open" | "minimised";

const STORAGE_KEY = "aditi-chat-v2";
const VIEW_KEY = "aditi-chat-view";
const QUESTION_STEPS: Step[] = ["age", "location", "vision", "insurance"];
const INFO_INTENTS: Intent[] = ["cost", "mediclaim", "lens", "diagnosis", "blurred", "cataract", "counsellor"];

function addMsg(s: ChatState, from: Msg["from"], text: string, tone?: Msg["tone"]): ChatState {
  return { ...s, msgs: [...s.msgs, { id: s.nextId, from, text, tone }].slice(-80), nextId: s.nextId + 1 };
}

function stepQuestion(lang: Lang, step: Step): string {
  const c = COPY[lang];
  switch (step) {
    case "age":
      return c.askAge;
    case "location":
      return c.askLocation;
    case "vision":
      return c.askVision;
    case "insurance":
      return c.askMediclaim;
    case "phone":
      return c.askPhone;
    case "consent":
      return c.consentNeedTick;
    default:
      return "";
  }
}

function isDone(s: ChatState, step: Step): boolean {
  if (s.skipped.includes(step)) return true;
  const v = s.values;
  if (step === "age") return v.age != null || v.ageGroup != null;
  if (step === "location") return v.location != null;
  if (step === "vision") return v.vision != null;
  if (step === "insurance") return v.mediclaim != null;
  return false;
}

/** Moves to the next unanswered question, then the mobile number (or consent if a number was already shared). */
function advance(s: ChatState): ChatState {
  const next = QUESTION_STEPS.find((st) => !isDone(s, st));
  if (next) return { ...addMsg(s, "bot", stepQuestion(s.lang, next)), step: next };
  if (s.phone) return { ...addMsg(s, "bot", `${COPY[s.lang].consentPrompt} ${s.phone.display}`), step: "consent" };
  return { ...addMsg(s, "bot", COPY[s.lang].askPhone), step: "phone" };
}

function initialState(): ChatState {
  const base: ChatState = {
    v: 2,
    lang: "en",
    msgs: [{ id: 1, from: "bot", text: COPY.en.welcome }],
    step: "age",
    paused: false,
    values: {},
    skipped: [],
    phone: null,
    enquiryId: null,
    retry: false,
    nextId: 2,
  };
  return advance(base);
}

/** Details volunteered in free text ("my father is 68, we live in Noida, CGHS") so those questions are skipped. */
function extractVolunteered(s: ChatState, text: string): ChatState {
  const v: Values = { ...s.values };
  if (v.age == null && v.ageGroup == null) {
    const a = parseAge(text, true);
    if (a?.age) v.age = a.age;
    else if (a?.ageGroup) v.ageGroup = a.ageGroup;
  }
  if (v.location == null) {
    const place = findKnownPlace(text);
    if (place) v.location = place;
  }
  if (v.mediclaim == null) {
    const panel = detectPanel(text);
    if (panel && panel !== "Personal") {
      v.mediclaim = "yes";
      v.insurer = panel;
    } else if (/\b(no|without|nahi|nahin)\b.*\b(insurance|mediclaim)\b|\b(insurance|mediclaim)\b.*\b(nahi|nahin|nhi)\b|बीमा नहीं/i.test(text)) {
      v.mediclaim = "no";
    }
  }
  return { ...s, values: v };
}

function topicFor(v: Values): ChatTopic {
  if (v.visionKey === "diagnosed") return "Cataract problem";
  if (v.vision && v.visionKey !== "none") return "Blurred vision";
  return "Counsellor callback";
}

function payloadFields(s: ChatState): ChatFields {
  const v = s.values;
  const out: ChatFields = { topic: topicFor(v) };
  if (v.age != null) out.age = v.age;
  else if (v.ageGroup != null) out.ageGroup = v.ageGroup;
  if (v.location != null) out.location = v.location;
  if (v.vision != null) out.vision = v.vision;
  if (v.visionKey === "diagnosed") out.cataract = "yes";
  if (v.mediclaim != null) out.mediclaim = v.mediclaim;
  if (v.insurer != null) out.insurer = v.insurer;
  return out;
}

function cleanVision(text: string): string | null {
  const t = text.replace(/[^\p{L}\p{M}\p{N} .,'()&/-]/gu, " ").replace(/\s+/g, " ").trim();
  if (t.length < 2 || !/\p{L}/u.test(t)) return null;
  return t.slice(0, 200);
}

function errorText(err: unknown, lang: Lang): string {
  const msg = err instanceof Error ? err.message : "";
  if (/too many/i.test(msg)) return msg;
  const code = msg.match(/\((A\d)\)/)?.[1];
  return code ? `${COPY[lang].saveFailed} (${code})` : COPY[lang].saveFailed;
}

export function AditiChat() {
  const [state, setState] = useState<ChatState>(initialState);
  const stateRef = useRef(state);
  const [view, setView] = useState<View>("closed");
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState<null | "saving" | "typing">(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [formFocused, setFormFocused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const createFn = useServerFn(createAditiEnquiry);
  const askFn = useServerFn(askAditi);

  const commit = (fn: (s: ChatState) => ChatState) => {
    const next = fn(stateRef.current);
    stateRef.current = next;
    setState(next);
    return next;
  };

  // Restore this tab's conversation (sessionStorage = current session only).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatState;
        if (parsed?.v === 2 && Array.isArray(parsed.msgs)) {
          stateRef.current = parsed;
          setState(parsed);
        }
      }
      const savedView = sessionStorage.getItem(VIEW_KEY) as View | null;
      if (savedView === "open" || savedView === "minimised") setView(savedView);
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      sessionStorage.setItem(VIEW_KEY, view);
    } catch {
      /* storage full or blocked */
    }
  }, [state, view, hydrated]);

  useEffect(() => {
    if (view !== "open") return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [state.msgs.length, view, busy, state.step]);

  // Keep the launcher out of the way while a visitor fills in a website form on mobile.
  useEffect(() => {
    const onIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || rootRef.current?.contains(t)) return;
      setFormFocused(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    };
    const onOut = () => setFormFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  useEffect(() => {
    if (view !== "open") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setView("minimised");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  const c = COPY[state.lang];

  // ------------------------------------------------------------ actions

  const saveEnquiry = async () => {
    const s = stateRef.current;
    if (!s.phone || busy) return;
    setBusy("saving");
    commit((x) => ({ ...x, retry: false }));
    try {
      const res = await createFn({
        data: { phone: s.phone.value, consent: true, topic: topicFor(s.values), sourcePath: window.location.pathname, fields: payloadFields(s) },
      });
      commit((x) => ({ ...addMsg(x, "bot", COPY[x.lang].done, "success"), enquiryId: res.id, phone: null, step: "done" }));
      setConsentChecked(false);
    } catch (err) {
      commit((x) => ({ ...addMsg(x, "bot", errorText(err, x.lang), "error"), retry: true }));
    } finally {
      setBusy(null);
    }
  };

  const infoAnswer = async (intent: Intent, text: string, lang: Lang): Promise<string> => {
    const a = COPY[lang].answers;
    if (intent === "counsellor") return COPY[lang].askPhone;
    if (intent in a && intent !== "unknown") return a[intent as keyof typeof a];
    setBusy("typing");
    try {
      const res = await askFn({ data: { message: text.slice(0, 500), lang } });
      return res.reply || a.unknown;
    } catch {
      return a.unknown;
    } finally {
      setBusy(null);
    }
  };

  /** Answers a side question, then repeats the current step's question. */
  const answerThenReask = async (intent: Intent, text: string) => {
    const answer = await infoAnswer(intent, text, stateRef.current.lang);
    commit((s) => {
      let next = addMsg(s, "bot", answer);
      if (s.step !== "done" && !s.paused && !(intent === "counsellor" && s.step === "phone")) {
        next = addMsg(next, "bot", stepQuestion(next.lang, next.step));
      }
      return next;
    });
  };

  const setAnswer = (patch: Values, step: Step, userText?: string, extraText?: string) => {
    commit((s) => {
      let next: ChatState = userText ? addMsg(s, "user", userText) : s;
      next = { ...next, values: { ...next.values, ...patch } };
      if (extraText) next = extractVolunteered(next, extraText);
      if (step === "insurance" && patch.mediclaim === "no") next = addMsg(next, "bot", COPY[next.lang].noMediclaim);
      return advance(next);
    });
  };

  const handlePhone = (candidate: string) => {
    const r = normalizePhone(candidate);
    if (!r.ok) {
      commit((x) => addMsg(x, "bot", r.reason === "invalid" ? COPY[x.lang].phoneInvalidIntl : COPY[x.lang].phoneInvalid, "error"));
      return;
    }
    setConsentChecked(false);
    commit((x) => {
      const withPhone = { ...x, phone: { value: r.value, display: r.display }, paused: false };
      // Mobile shared before the questions were finished: keep it and carry on with the questions.
      if (x.step !== "phone" && x.step !== "consent") return advance(withPhone);
      return { ...addMsg(withPhone, "bot", `${COPY[x.lang].consentPrompt} ${r.display}`), step: "consent" };
    });
  };

  const handleText = async (raw: string) => {
    const text = raw.replace(/\s+/g, " ").trim().slice(0, 500);
    if (!text || busy) return;
    const s = commit((x) => ({ ...addMsg(x, "user", text), lang: detectLang(text, x.lang) }));

    // Urgent symptoms: advise immediate care and pause the questions.
    if (isUrgent(text)) {
      commit((x) => ({ ...addMsg(x, "bot", COPY[x.lang].urgent, "urgent"), paused: x.step !== "done", retry: false }));
      return;
    }

    if (s.step === "done") {
      const intent = detectIntent(text);
      const answer = await infoAnswer(intent === "counsellor" ? "thanks" : intent, text, s.lang);
      commit((x) => addMsg(x, "bot", intent === "counsellor" ? COPY[x.lang].alreadySaved : answer));
      return;
    }

    const candidate = findPhoneCandidate(text);
    if (candidate) {
      handlePhone(candidate);
      return;
    }

    const intent = detectIntent(text);
    const step = s.step;

    if (step === "phone" || step === "consent") {
      if (intent === "decline") {
        commit((x) => addMsg(addMsg(x, "bot", COPY[x.lang].phoneRequired), "bot", stepQuestion(x.lang, x.step)));
      } else if (step === "phone" && /\d{3,}/.test(text) && !/[a-zऀ-ॿ]{3,}/i.test(text)) {
        commit((x) => addMsg(x, "bot", COPY[x.lang].phoneInvalid, "error"));
      } else {
        await answerThenReask(intent === "greeting" ? "unknown" : intent, text);
      }
      return;
    }

    // Question steps. A side question gets a short answer and the step is asked again.
    const sideQuestion =
      looksLikeQuestion(text) &&
      INFO_INTENTS.includes(intent) &&
      !(step === "vision" && ["blurred", "cataract", "diagnosis"].includes(intent)) &&
      !(step === "insurance" && intent === "mediclaim" && (parseYesNo(text) || detectPanel(text)));
    if (sideQuestion || (s.paused && intent !== "unknown")) {
      await answerThenReask(intent, text);
      return;
    }
    if (s.paused) commit((x) => ({ ...x, paused: false }));

    switch (step) {
      case "age": {
        const a = parseAge(text, false);
        if (a) return setAnswer(a.age ? { age: a.age } : { ageGroup: a.ageGroup }, "age", undefined, text);
        commit((x) => addMsg(x, "bot", COPY[x.lang].ageInvalid));
        return;
      }
      case "location": {
        const loc = parseLocation(text);
        if (loc) return setAnswer({ location: loc }, "location", undefined, text);
        commit((x) => addMsg(x, "bot", COPY[x.lang].locationInvalid));
        return;
      }
      case "vision": {
        const none = parseYesNo(text) === "no" || /\b(no problem|nothing|none|koi problem nahi)\b|कोई समस्या नहीं/i.test(text);
        const vision = none ? "No problem" : cleanVision(text);
        if (vision) {
          const diagnosed = /\b(cataract|motiyabind\w*)\b|मोतियाबिंद/i.test(text) && !/\b(not|nahi)\b/i.test(text);
          return setAnswer({ vision, visionKey: none ? "none" : diagnosed ? "diagnosed" : null }, "vision", undefined, text);
        }
        commit((x) => addMsg(x, "bot", COPY[x.lang].visionInvalid));
        return;
      }
      case "insurance": {
        const panel = detectPanel(text);
        if (panel) return setAnswer({ mediclaim: "yes", insurer: panel }, "insurance");
        const yn = parseYesNo(text);
        if (yn === "no") return setAnswer({ mediclaim: "no", insurer: null }, "insurance");
        if (yn === "not_sure") return setAnswer({ mediclaim: "not_sure", insurer: null }, "insurance");
        if (yn === "yes") return setAnswer({ mediclaim: "yes" }, "insurance");
        const ins = parseInsurer(text);
        if (ins) return setAnswer({ mediclaim: "yes", insurer: ins }, "insurance");
        commit((x) => addMsg(x, "bot", stepQuestion(x.lang, "insurance")));
        return;
      }
    }
  };

  const skipStep = () => {
    if (busy) return;
    commit((x) => advance({ ...addMsg(x, "user", COPY[x.lang].skip), skipped: [...x.skipped, x.step] }));
  };

  const resume = () => commit((x) => ({ ...addMsg(addMsg(x, "user", COPY[x.lang].resume), "bot", stepQuestion(x.lang, x.step)), paused: false }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input;
    setInput("");
    void handleText(text);
  };

  const restart = () => {
    const fresh = initialState();
    stateRef.current = fresh;
    setState(fresh);
    setConsentChecked(false);
    setInput("");
  };

  // ------------------------------------------------------------ render

  const quickReplies: Array<{ label: string; onClick: () => void }> = [];
  if (state.retry) {
    quickReplies.push({ label: c.retry, onClick: () => void saveEnquiry() });
  } else if (state.paused) {
    quickReplies.push({ label: c.resume, onClick: resume });
  } else if (state.step === "age") {
    ageGroups.forEach((g) => quickReplies.push({ label: g, onClick: () => setAnswer({ ageGroup: g }, "age", g) }));
    quickReplies.push({ label: c.skip, onClick: skipStep });
  } else if (state.step === "location") {
    quickReplies.push({ label: c.skip, onClick: skipStep });
  } else if (state.step === "vision") {
    visionKeys.forEach((k) =>
      quickReplies.push({ label: c.vision[k], onClick: () => setAnswer({ vision: COPY.en.vision[k], visionKey: k }, "vision", c.vision[k]) }),
    );
    quickReplies.push({ label: c.skip, onClick: skipStep });
  } else if (state.step === "insurance") {
    insuranceKeys.forEach((k: InsuranceKey) =>
      quickReplies.push({ label: c.insurance[k], onClick: () => setAnswer({ ...insuranceValue[k] }, "insurance", c.insurance[k]) }),
    );
    quickReplies.push({ label: c.skip, onClick: skipStep });
  }

  const panelOpen = view === "open";
  const phoneMode = state.step === "phone";

  return (
    <div ref={rootRef} className="aditi-chat" data-nosnippet data-aditi-open={panelOpen ? "true" : "false"}>
      {!panelOpen && (
        <button
          type="button"
          onClick={() => {
            setView("open");
            setTimeout(() => inputRef.current?.focus(), 150);
          }}
          aria-label={view === "minimised" ? c.continueChat : `${c.launcher} – ${c.label}`}
          className={`fixed bottom-4 left-4 z-[60] flex items-center gap-2 rounded-full bg-primary py-1.5 pl-1.5 pr-4 text-primary-foreground shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:bottom-6 sm:left-6 ${formFocused ? "max-sm:hidden" : ""}`}
        >
          <span className="relative">
            <AditiAvatar className="h-10 w-10" />
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-primary bg-emerald-400" aria-hidden />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[15px] font-semibold">{view === "minimised" ? "Aditi" : c.launcher}</span>
            <span className="block text-[11px] opacity-90">{c.label}</span>
          </span>
        </button>
      )}

      {panelOpen && (
        <section
          role="dialog"
          aria-label={`Aditi – ${c.label}`}
          className="fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-white text-foreground shadow-2xl sm:inset-auto sm:bottom-6 sm:left-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[390px] sm:overflow-hidden sm:rounded-2xl sm:border sm:border-border"
        >
          <header className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
            <AditiAvatar className="h-11 w-11 shrink-0" />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="text-base font-semibold">Aditi</p>
              <p className="flex items-center gap-1.5 text-xs opacity-95">
                <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
                {c.label}
              </p>
            </div>
            <button type="button" onClick={() => setView("minimised")} aria-label={c.minimise} className="rounded-full p-2 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <Minus className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => setView("closed")} aria-label={c.close} className="rounded-full p-2 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              <X className="h-5 w-5" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f3f8f6] px-3 py-4" aria-live="polite">
            {state.msgs.map((m) =>
              m.from === "bot" ? (
                <div key={m.id} className="flex items-end gap-2">
                  <AditiAvatar className="h-7 w-7 shrink-0" />
                  <p
                    className={`max-w-[82%] whitespace-pre-line rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[15px] leading-snug shadow-sm ${
                      m.tone === "urgent"
                        ? "border border-red-300 bg-red-50 text-red-900"
                        : m.tone === "error"
                          ? "border border-amber-300 bg-amber-50 text-amber-950"
                          : "bg-white text-foreground"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[82%] whitespace-pre-line rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-[15px] leading-snug text-primary-foreground">{m.text}</p>
                </div>
              ),
            )}

            {state.step === "consent" && state.phone && (
              <div className="ml-9 rounded-2xl border border-primary/30 bg-white p-3.5 shadow-sm">
                <p className="text-sm font-semibold text-foreground">{state.phone.display}</p>
                <label className="mt-2 flex cursor-pointer items-start gap-2.5 text-[14px] leading-snug">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--primary)]"
                  />
                  <span>
                    {c.consentText}{" "}
                    <a href="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-2">
                      {c.privacy}
                    </a>
                  </span>
                </label>
                <button
                  type="button"
                  disabled={!consentChecked || busy !== null}
                  onClick={() => void saveEnquiry()}
                  className="mt-3 w-full rounded-full bg-primary px-4 py-2.5 text-[15px] font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {busy === "saving" ? c.saving : c.consentSubmit}
                </button>
              </div>
            )}

            {busy && (
              <p className="ml-9 text-sm italic text-muted-foreground" role="status">
                {busy === "saving" ? c.saving : c.typing}
              </p>
            )}
          </div>

          {quickReplies.length > 0 && !busy && (
            <div className="flex max-h-40 flex-wrap gap-2 overflow-y-auto border-t border-border bg-white px-3 py-2.5">
              {quickReplies.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={q.onClick}
                  className="rounded-full border border-primary/40 bg-white px-3.5 py-1.5 text-[14px] font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  {q.label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border bg-white px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={phoneMode ? c.phoneHint : c.placeholder}
              inputMode={phoneMode ? "tel" : "text"}
              autoComplete={phoneMode ? "tel" : "off"}
              maxLength={500}
              aria-label={c.placeholder}
              className="min-w-0 flex-1 rounded-full border border-border bg-[#f7faf9] px-4 py-2.5 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
            <button type="submit" disabled={!input.trim() || busy !== null} aria-label={c.send} className="rounded-full bg-primary p-3 text-primary-foreground disabled:opacity-40">
              <Send className="h-5 w-5" />
            </button>
          </form>
          {state.step === "done" && (
            <button type="button" onClick={restart} className="bg-white pb-2 text-xs text-muted-foreground underline">
              {c.restart}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
