"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plane, GraduationCap, Users, Home, Flag,
  ArrowRight, ArrowLeft, X, CheckCircle, AlertCircle
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

type VisaType = "visit" | "student" | "family" | "ilr" | "citizenship";

const visaOptions = [
  { id: "visit"       as VisaType, label: "Visit Visa",          icon: Plane },
  { id: "student"     as VisaType, label: "Student Visa",        icon: GraduationCap },
  { id: "family"      as VisaType, label: "Family Visa",         icon: Users },
  { id: "ilr"         as VisaType, label: "Indefinite Leave",    icon: Home },
  { id: "citizenship" as VisaType, label: "British Citizenship", icon: Flag },
];

const questionsByVisa: Record<VisaType, { id: string; text: string; options: { label: string; value: string }[] }[]> = {
  visit: [
    { id: "purpose",  text: "What is the main purpose of your visit?",                       options: [{ label: "Tourism / holiday", value: "tourism" }, { label: "Visiting family or friends", value: "family" }, { label: "Business meetings", value: "business" }, { label: "Medical treatment", value: "medical" }] },
    { id: "duration", text: "How long do you intend to stay?",                               options: [{ label: "Up to 1 month", value: "short" }, { label: "1–3 months", value: "medium" }, { label: "3–6 months", value: "long" }, { label: "More than 6 months", value: "extended" }] },
    { id: "ties",     text: "Do you have strong ties to your home country?",                 options: [{ label: "Yes, strong ties", value: "yes" }, { label: "Some ties", value: "some" }, { label: "Limited ties", value: "limited" }] },
  ],
  student: [
    { id: "offer",    text: "Do you have a confirmed offer from a UK institution?",          options: [{ label: "Yes", value: "yes" }, { label: "No, still applying", value: "no" }, { label: "Not sure", value: "unsure" }] },
    { id: "english",  text: "Do you meet the English language requirement?",                 options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }, { label: "Not sure", value: "unsure" }] },
    { id: "funds",    text: "Do you have sufficient funds to support yourself?",             options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }, { label: "Not sure", value: "unsure" }] },
  ],
  family: [
    { id: "relationship",   text: "What is your relationship to your UK sponsor?",          options: [{ label: "Spouse / partner", value: "spouse" }, { label: "Child", value: "child" }, { label: "Parent", value: "parent" }, { label: "Other relative", value: "other" }] },
    { id: "sponsor_status", text: "What is your UK sponsor's immigration status?",          options: [{ label: "British citizen", value: "citizen" }, { label: "Settled / ILR", value: "settled" }, { label: "On a visa", value: "visa" }, { label: "Not sure", value: "unsure" }] },
    { id: "income",         text: "Does your sponsor meet the minimum income requirement?", options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }, { label: "Not sure", value: "unsure" }] },
  ],
  ilr: [
    { id: "visa_type", text: "What visa are you currently on?",                              options: [{ label: "Skilled Worker / Work visa", value: "work" }, { label: "Spouse / Family visa", value: "family" }, { label: "Student visa", value: "student" }, { label: "Other", value: "other" }] },
    { id: "time",      text: "How long have you lived in the UK continuously?",              options: [{ label: "Less than 3 years", value: "under3" }, { label: "3–5 years", value: "three_five" }, { label: "5+ years", value: "five_plus" }] },
    { id: "absences",  text: "How long were you outside the UK in the qualifying period?",  options: [{ label: "Under 180 days", value: "compliant" }, { label: "More than 180 days", value: "over" }, { label: "Not sure", value: "unsure" }] },
  ],
  citizenship: [
    { id: "ilr_held", text: "Do you currently hold Indefinite Leave to Remain (ILR)?",      options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }] },
    { id: "time_ilr", text: "How long have you held ILR?",                                  options: [{ label: "Less than 1 year", value: "under1" }, { label: "1 year or more", value: "one_plus" }, { label: "Not applicable", value: "na" }] },
    { id: "life_uk",  text: "Have you passed the Life in the UK test?",                     options: [{ label: "Yes", value: "yes" }, { label: "No", value: "no" }, { label: "Not required (exempt)", value: "exempt" }] },
  ],
};

const resultByVisa: Record<VisaType, { title: string; summary: string; href: string }> = {
  visit:       { title: "Visit Visa",                 summary: "A UK Standard Visitor Visa may be the right route for you. Our solicitors can assess your full eligibility and prepare a strong application.",        href: "/immigration/visit-visa" },
  student:     { title: "Student Visa",               summary: "A UK Student Visa may suit your situation. We can review your CAS details, funding evidence and application to maximise your chances.",               href: "/immigration/student-visa" },
  family:      { title: "Family Visa",                summary: "A UK Family Visa may help you join your loved ones. Our team can advise on financial requirements, documentation and the application process.",         href: "/immigration/family-visa" },
  ilr:         { title: "Indefinite Leave to Remain", summary: "You may be on the path to ILR. Our solicitors can verify your qualifying period, calculate absences and prepare a comprehensive application.",         href: "/immigration/indefinite-leave-to-remain" },
  citizenship: { title: "British Citizenship",        summary: "You may be eligible to apply for British citizenship. We can confirm your route, advise on the good character requirement and prepare your application.", href: "/immigration/british-citizenship" },
};

export default function EligibilityTool() {
  const [open, setOpen]               = useState(false);
  const [selectedVisa, setSelectedVisa] = useState<VisaType | null>(null);
  const [step, setStep]               = useState<"select" | "questions" | "result">("select");
  const [currentQ, setCurrentQ]       = useState(0);
  const [answers, setAnswers]         = useState<Record<string, string>>({});
  const [imgErr, setImgErr]           = useState(false);

  const questions = selectedVisa ? questionsByVisa[selectedVisa] : [];
  const result    = selectedVisa ? resultByVisa[selectedVisa] : null;
  const progress  = step === "questions" ? Math.round((currentQ / questions.length) * 100) : step === "result" ? 100 : 0;

  const handleOpen = (visa?: VisaType) => {
    setOpen(true);
    setStep(visa ? "questions" : "select");
    setSelectedVisa(visa ?? null);
    setCurrentQ(0);
    setAnswers({});
  };

  const handleAnswer = (questionId: string, value: string) => {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    if (currentQ < questions.length - 1) setCurrentQ(currentQ + 1);
    else setStep("result");
  };

  const reset = () => { setStep("select"); setSelectedVisa(null); setCurrentQ(0); setAnswers({}); };

  return (
    <section
      className="relative bg-[#0B1F3F] py-12 md:py-16 overflow-hidden"
      aria-label="Check your immigration eligibility"
    >
      <div className="relative z-10 container-msd">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* ══ LEFT ══ */}
          <div>
            <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">
              ELIGIBILITY CHECKER
            </p>
            <h2 className="font-serif font-bold text-white text-[1.7rem] md:text-[2.1rem] leading-tight mb-3">
              Check Your Immigration Eligibility
            </h2>
            <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mb-4" />
            <p className="text-white/60 text-[13px] leading-relaxed mb-2 max-w-sm">
              Find out which visa options may be right for you. Answer a few simple
              questions and get personalised guidance in minutes.
            </p>
            <p className="text-white/30 text-[11px] italic leading-relaxed mb-6 max-w-sm">
              This tool is for general guidance only and is not legal advice.
            </p>

            {/* 5 visa tiles — single row */}
            <div className="grid grid-cols-5 gap-2 mb-6">
              {visaOptions.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => handleOpen(id)}
                  className="group flex flex-col items-center gap-1.5 py-3 px-1 rounded-xl border border-white/15 bg-white/5 hover:bg-[#C9A24B]/15 hover:border-[#C9A24B]/50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
                  aria-label={`Check eligibility for ${label}`}
                >
                  <div className="w-9 h-9 rounded-lg bg-white/10 group-hover:bg-[#C9A24B]/20 flex items-center justify-center transition-colors duration-200">
                    <Icon className="w-4 h-4 text-[#C9A24B]" aria-hidden="true" />
                  </div>
                  <span className="text-[9.5px] font-medium text-white/65 group-hover:text-white text-center leading-tight transition-colors duration-200">
                    {label}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => handleOpen()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_16px_rgba(201,162,75,0.35)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              Start Now
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* ══ RIGHT — UK flag image ══ */}
          <div className="hidden lg:block relative h-[340px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#102A56] to-[#0B1F3F]">
            {!imgErr && (
              <Image
                src="/images/eligibility-uk.png"
                alt="UK flag — immigration eligibility checker"
                fill
                sizes="50vw"
                className="object-cover object-center"
                onError={() => setImgErr(true)}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0B1F3F]/30" />
            <div className="absolute bottom-4 left-4 right-4 bg-[#0B1F3F]/75 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <p className="text-white/55 text-[10.5px] leading-relaxed">
                <span className="text-[#C9A24B] font-semibold">Disclaimer: </span>
                General guidance only — not legal advice. Results depend on your individual circumstances.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ══ MODAL ══ */}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <Dialog.Content
            className={cn(
              "fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
              "w-full max-w-lg max-h-[90vh] overflow-y-auto",
              "bg-white rounded-2xl shadow-[0_32px_80px_rgba(11,31,63,0.35)] p-6 md:p-8 outline-none"
            )}
            aria-label="Immigration eligibility checker"
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <Dialog.Title className="font-serif font-bold text-[#0B1F3F] text-xl">Immigration Eligibility Checker</Dialog.Title>
                <Dialog.Description className="text-xs text-[#6B7280] mt-0.5">General guidance only — not legal advice.</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button aria-label="Close" className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#0B1F3F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            {step !== "select" && (
              <div className="mb-6">
                <div className="flex justify-between text-xs text-[#6B7280] mb-1.5">
                  <span>{step === "questions" ? `Question ${currentQ + 1} of ${questions.length}` : "Complete"}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] rounded-full transition-all duration-300" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} />
                </div>
              </div>
            )}

            {step === "select" && (
              <div>
                <p className="text-sm font-medium text-[#1F2937] mb-4">Which route are you interested in?</p>
                <div className="grid grid-cols-2 gap-3">
                  {visaOptions.map(({ id, label, icon: Icon }) => (
                    <button key={id} onClick={() => { setSelectedVisa(id); setStep("questions"); setCurrentQ(0); }} className="flex items-center gap-3 p-4 rounded-xl border-2 border-gray-100 hover:border-[#C9A24B] hover:bg-[#C9A24B]/5 transition-all duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
                      <div className="w-9 h-9 rounded-lg bg-[#C9A24B]/10 flex items-center justify-center shrink-0"><Icon className="w-4 h-4 text-[#C9A24B]" aria-hidden="true" /></div>
                      <span className="text-sm font-medium text-[#0B1F3F] leading-tight">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === "questions" && questions[currentQ] && (
              <div>
                <p className="font-serif font-semibold text-[#0B1F3F] text-base mb-5">{questions[currentQ].text}</p>
                <div className="space-y-2.5">
                  {questions[currentQ].options.map((opt) => (
                    <button key={opt.value} onClick={() => handleAnswer(questions[currentQ].id, opt.value)} className="w-full text-left px-4 py-3.5 rounded-xl border-2 border-gray-100 hover:border-[#C9A24B] hover:bg-[#C9A24B]/5 text-sm text-[#1F2937] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button onClick={() => { if (currentQ > 0) setCurrentQ(currentQ - 1); else { setStep("select"); setSelectedVisa(null); } }} className="mt-5 flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#0B1F3F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
                </button>
              </div>
            )}

            {step === "result" && result && (
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#C9A24B]/15 flex items-center justify-center"><CheckCircle className="w-6 h-6 text-[#C9A24B]" aria-hidden="true" /></div>
                  <div><p className="text-[10px] text-[#6B7280] uppercase tracking-widest font-sans">Your Result</p><h3 className="font-serif font-bold text-[#0B1F3F] text-lg">{result.title}</h3></div>
                </div>
                <p className="text-sm text-[#1F2937] leading-relaxed mb-5">{result.summary}</p>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-xs text-amber-700 leading-relaxed">General guidance only, not legal advice. Please consult a solicitor for advice specific to your circumstances.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Link href={result.href} onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
                    Learn About {result.title} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link href="/book-a-consultation" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold border-2 border-[#0B1F3F] text-[#0B1F3F] hover:bg-[#0B1F3F] hover:text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3F]">
                    Book a Consultation
                  </Link>
                  <button onClick={reset} className="text-sm text-[#6B7280] hover:text-[#0B1F3F] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">Start again</button>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
