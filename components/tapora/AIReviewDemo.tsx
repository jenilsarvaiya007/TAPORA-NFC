"use client";

import React, { useState } from "react";
import { FadeIn, SectionHeader } from "./MotionWrapper";
import { IconSparkles, IconCheckCircle } from "./Icons";

type Language = "English" | "Gujarati" | "Hindi";
type Tone = "Natural" | "Concise" | "Warm";

type SampleCase = {
  id: string;
  label: string;
  original: string;
  outputs: Record<Language, Record<Tone, string>>;
};

const SAMPLES: SampleCase[] = [
  {
    id: "salon",
    label: "Haircut & Styling",
    original:
      "came for haircut today. stylist listened to what i wanted and didnt rush. place was clean. bit crowded on saturday morning tho.",
    outputs: {
      English: {
        Natural:
          "Visited today for a haircut. The stylist listened carefully to what I wanted and didn't rush the session. The studio was clean, though it was a bit busy on Saturday morning.",
        Concise:
          "Had a haircut today—attentive stylist, unhurried service, and a clean studio. Saturday morning was a little crowded.",
        Warm:
          "Stopped by today for a haircut and appreciated how attentively the stylist listened without rushing. The space felt very clean, even with a busy Saturday morning crowd.",
      },
      Gujarati: {
        Natural:
          "આજે હેરકટ માટે આવ્યો હતો. સ્ટાઇલિસ્ટે મારી જરૂરિયાત ધ્યાનથી સાંભળી અને ઉતાવળ વગર કામ કર્યું. જગ્યા સ્વચ્છ હતી, જોકે શનિવારે સવારે થોડી ભીડ હતી.",
        Concise:
          "આજે હેરકટ કરાવ્યો—ધ્યાનથી સાંભળતો સ્ટાફ, શાંતિથી કામ અને સ્વચ્છ જગ્યા. શનિવારે સવારે થોડી ભીડ હતી.",
        Warm:
          "આજે હેરકટ માટે મુલાકાત લીધી. સ્ટાઇલિસ્ટે ખૂબ ધીરજથી સાંભળ્યું અને સારી રીતે સમય આપ્યો. સલૂન સ્વચ્છ હતું, બસ શનિવારની સવારે થોડી ભીડ જોવા મળી.",
      },
      Hindi: {
        Natural:
          "आज हेयरकट के लिए आया था। स्टाइलिस्ट ने मेरी बात ध्यान से सुनी और बिना जल्दबाजी के काम किया। जगह साफ-सुथरी थी, हालांकि शनिवार सुबह थोड़ी भीड़ थी।",
        Concise:
          "आज हेयरकट करवाया—ध्यान देने वाले स्टाइलिस्ट, आराम से सेवा और साफ जगह। शनिवार सुबह थोड़ी भीड़ थी।",
        Warm:
          "आज हेयरकट के लिए विज़िट किया। स्टाइलिस्ट ने बहुत ध्यान से मेरी पसंद समझी और पूरा समय दिया। सैलून काफी साफ था, बस शनिवार सुबह थोड़ी भीड़ थी।",
      },
    },
  },
  {
    id: "cafe",
    label: "Coffee & Service",
    original:
      "coffee was fresh and good temperature. pastry took 10 mins to arrive but staff apologized politely.",
    outputs: {
      English: {
        Natural:
          "The coffee was fresh and served at a great temperature. My pastry took about 10 minutes to arrive, though the staff apologized politely.",
        Concise:
          "Fresh coffee at the right temperature. Pastry took 10 minutes, and the staff handled it politely.",
        Warm:
          "Enjoyed a fresh cup of coffee served at just the right temperature. The pastry took around 10 minutes, and the staff were very polite in apologizing for the wait.",
      },
      Gujarati: {
        Natural:
          "કોફી તાજી અને યોગ્ય તાપમાને હતી. પેસ્ટ્રી આવવામાં લગભગ 10 મિનિટ લાગી, પરંતુ સ્ટાફે નમ્રતાથી માફી માંગી.",
        Concise:
          "તાજી અને સરસ કોફી. પેસ્ટ્રીમાં 10 મિનિટ લાગી, પણ સ્ટાફનો વ્યવહાર નમ્ર હતો.",
        Warm:
          "તાજી અને યોગ્ય ગરમ કોફીનો આનંદ લીધો. પેસ્ટ્રી આવવામાં 10 મિનિટ લાગી, અને સ્ટાફે ખૂબ નમ્રતાથી તેનો ઉલ્લેખ કર્યો.",
      },
      Hindi: {
        Natural:
          "कॉफी ताज़ा और सही तापमान पर थी। पेस्ट्री आने में लगभग 10 मिनट लगे, हालांकि स्टाफ ने विनम्रता से माफी मांगी।",
        Concise:
          "ताज़ा और बढ़िया कॉफी। पेस्ट्री में 10 मिनट लगे, लेकिन स्टाफ का व्यवहार विनम्र था।",
        Warm:
          "ताज़ा और बिल्कुल सही तापमान पर बनी कॉफी मिली। पेस्ट्री आने में करीब 10 मिनट लगे, और स्टाफ ने बहुत विनम्रता से इसके लिए खेद जताया।",
      },
    },
  },
];

const LANGUAGES: Language[] = ["English", "Gujarati", "Hindi"];
const TONES: Tone[] = ["Natural", "Concise", "Warm"];

export function AIReviewDemo() {
  const [sampleId, setSampleId] = useState<string>(SAMPLES[0].id);
  const [language, setLanguage] = useState<Language>("English");
  const [tone, setTone] = useState<Tone>("Natural");

  const activeSample = SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0];
  const improvedText = activeSample.outputs[language][tone];

  return (
    <section id="ai-demo" className="border-t border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="05 — AI Review Assistant"
            title="Clearer words. Same genuine experience."
            description="Customers type a few rough notes in their own words. TAPORA improves grammar and clarity while strictly preserving their real feedback — never inventing praise or ratings."
          />

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E5CFA0]">
            <IconSparkles className="h-3.5 w-3.5" />
            Demonstration Content
          </span>
        </div>

        {/* Controls */}
        <FadeIn className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#232730] bg-[#0D0F13] p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A9FA8]">
              Sample:
            </span>
            {SAMPLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSampleId(s.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  sampleId === s.id
                    ? "bg-[#C9A96E] text-[#090A0C]"
                    : "border border-[#232730] bg-[#14171D] text-[#D2D4D9] hover:border-[#C9A96E]/45"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5" role="group" aria-label="Select language">
              <span className="mr-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A9FA8]">
                Lang:
              </span>
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    language === lang
                      ? "border border-[#C9A96E]/60 bg-[#C9A96E]/15 text-[#E5CFA0]"
                      : "text-[#9A9FA8] hover:text-[#F7F6F2]"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Select tone">
              <span className="mr-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A9FA8]">
                Tone:
              </span>
              {TONES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTone(t)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    tone === t
                      ? "border border-[#C9A96E]/60 bg-[#C9A96E]/15 text-[#E5CFA0]"
                      : "text-[#9A9FA8] hover:text-[#F7F6F2]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Before / After Comparison */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9A9FA8]">
                    Customer&apos;s Original Notes
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-[#9A9FA8]">
                    Unedited Input
                  </span>
                </div>
                <p className="mt-5 rounded-xl border border-white/[0.05] bg-[#08090C] p-5 text-base leading-relaxed text-[#D2D4D9]">
                  &ldquo;{activeSample.original}&rdquo;
                </p>
              </div>
              <p className="mt-5 text-xs text-[#9A9FA8]">
                Notice that genuine details — including crowding or wait time — are kept intact.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl border-[#C9A96E]/35 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#E5CFA0]">
                    <IconSparkles className="h-3.5 w-3.5" />
                    AI-Improved Draft ({language} · {tone})
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-2.5 py-0.5 text-[10px] text-[#E5CFA0]">
                    <IconCheckCircle className="h-3 w-3" />
                    Facts Preserved
                  </span>
                </div>
                <p className="mt-5 rounded-xl border border-[#C9A96E]/25 bg-[#08090C] p-5 text-base leading-relaxed text-[#F7F6F2] transition-all duration-300">
                  &ldquo;{improvedText}&rdquo;
                </p>
              </div>
              <p className="mt-5 text-xs text-[#9A9FA8]">
                Demo preview only. On live profiles, customers review, edit, and post directly on Google themselves.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
