import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Send } from 'lucide-react';
import { KHAGARIA_BLOCKS, type Language } from '../data/agromitrrData';

interface AdvisoryResponse {
  summary: string;
  immediateSteps: string[];
  recommendedSchemes: string[];
  precautionNote: string;
}

interface AiAdvisorProps {
  lang: Language;
  prefilledQuestion: string;
  onClearPrefill: () => void;
}

const SAMPLE_PROMPTS: Array<{ en: string; hi: string }> = [
  {
    en: 'How can I protect my maize crop from waterlogging and Kosi river flooding?',
    hi: 'कोसी नदी की बाढ़ और जलजमाव से अपनी मक्का की फसल को कैसे बचाऊं?',
  },
  {
    en: 'What documents are needed for a Kisan Credit Card (KCC) and PMFBY crop insurance?',
    hi: 'किसान क्रेडिट कार्ड (KCC) और PMFBY फसल बीमा के लिए कौन से दस्तावेज चाहिए?',
  },
  {
    en: 'How do small farmers in Khagaria apply for a solar pump subsidy or shared machinery?',
    hi: 'खगड़िया के छोटे किसान सोलर पंप सब्सिडी या साझा कृषि यंत्र कैसे प्राप्त करें?',
  },
  {
    en: 'My vegetables spoil before reaching the mandi. What cold storage or FPO options exist?',
    hi: 'मंडी पहुंचने से पहले सब्जियां खराब हो जाती हैं। कोल्ड स्टोरेज या FPO के क्या विकल्प हैं?',
  },
];

export function AiAdvisor({ lang, prefilledQuestion, onClearPrefill }: AiAdvisorProps) {
  const [question, setQuestion] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<string>('Khagaria Sadar');
  const [crop, setCrop] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [advisory, setAdvisory] = useState<AdvisoryResponse | null>(null);

  useEffect(() => {
    if (prefilledQuestion) {
      setQuestion(
        lang === 'hi'
          ? `खगड़िया में "${prefilledQuestion}" की समस्या के लिए व्यावहारिक समाधान और उपयुक्त सरकारी योजनाएं बताएं।`
          : `What are the practical steps and government schemes for "${prefilledQuestion}" in Khagaria?`
      );
      onClearPrefill();
    }
  }, [prefilledQuestion, lang, onClearPrefill]);

  async function requestAdvisory(queryText: string) {
    const trimmed = queryText.trim();
    if (trimmed.length < 3) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया कम से कम 3 अक्षरों का प्रश्न लिखें।'
          : 'Please enter a question of at least 3 characters.'
      );
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          language: lang,
          block: selectedBlock,
          crop: crop.trim() || undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Advisory request failed.');
      }
      setAdvisory(data as AdvisoryResponse);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'सलाहकार से जुड़ने में समस्या हुई।'
            : 'Unable to reach the advisory service.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void requestAdvisory(question);
  }

  return (
    <section id="advisor" className="border-t border-[#DDD6C5] bg-[#F3EFE5] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-medium tracking-wider text-[#57534E]">
            {lang === 'hi'
              ? 'द्विभाषी कृषि एवं बाढ़ सलाहकार · खगड़िया संदर्भ'
              : 'Bilingual Crop & Flood Advisory Assistant · Grounded in Khagaria'}
          </p>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
            {lang === 'hi'
              ? 'फसल, जलजमाव, बीज या योजना से जुड़ा प्रश्न पूछें'
              : 'Ask the Khagaria Crop, Flood & Scheme Advisor'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Prompt Form + Sample Questions */}
          <div className="border border-[#DDD6C5] bg-white p-6 md:p-8 lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="advisor-block"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'आपका प्रखंड' : 'Your Khagaria Block'}
                  </label>
                  <select
                    id="advisor-block"
                    value={selectedBlock}
                    onChange={(e) => setSelectedBlock(e.target.value)}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                  >
                    {KHAGARIA_BLOCKS.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="advisor-crop"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'फसल (वैकल्पिक)' : 'Crop / Produce (Optional)'}
                  </label>
                  <input
                    id="advisor-crop"
                    type="text"
                    value={crop}
                    onChange={(e) => setCrop(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: मक्का, धान, सब्जी' : 'e.g. Maize, Paddy, Vegetables'}
                    maxLength={60}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="advisor-question"
                  className="block text-xs font-medium text-[#1C1917]"
                >
                  {lang === 'hi' ? 'आपका प्रश्न' : 'Your Farming Question'}
                </label>
                <textarea
                  id="advisor-question"
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  maxLength={1000}
                  placeholder={
                    lang === 'hi'
                      ? 'अपनी फसल, मिट्टी, बाढ़ या किसी सरकारी योजना के बारे में विस्तार से लिखें...'
                      : 'Describe your crop issue, drainage/flood concern, or scheme question...'
                  }
                  className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] p-3.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#B45309] bg-[#FEF3C7]/40 p-3.5 text-xs text-[#78350F]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {lang === 'hi' ? 'सलाह तैयार हो रही है...' : 'Generating Field Advice...'}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {lang === 'hi' ? 'सलाह प्राप्त करें' : 'Get Advisory Guidance'}
                  </>
                )}
              </button>
            </form>

            {/* Quick Sample Prompts */}
            <div className="mt-6 border-t border-[#DDD6C5] pt-5">
              <p className="text-xs font-medium text-[#57534E]">
                {lang === 'hi' ? 'त्वरित प्रश्न उदाहरण:' : 'Common Khagaria Farmer Questions:'}
              </p>
              <div className="mt-3 space-y-2">
                {SAMPLE_PROMPTS.map((sample) => (
                  <button
                    key={sample.en}
                    type="button"
                    onClick={() => {
                      setQuestion(sample[lang]);
                      void requestAdvisory(sample[lang]);
                    }}
                    className="block w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[#1C1917] transition-colors hover:border-[#14532D] hover:bg-[#F3EFE5]"
                  >
                    {sample[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Structured Advisory Output */}
          <div className="border border-[#DDD6C5] bg-white p-6 md:p-8 lg:col-span-6">
            {loading ? (
              <div className="space-y-4 py-8">
                <div className="h-4 w-1/3 animate-pulse bg-[#EAE4D7]" />
                <div className="h-20 w-full animate-pulse bg-[#F3EFE5]" />
                <div className="h-4 w-1/2 animate-pulse bg-[#EAE4D7]" />
                <div className="h-28 w-full animate-pulse bg-[#F3EFE5]" />
              </div>
            ) : advisory ? (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-medium text-[#14532D]">
                    {lang === 'hi' ? 'कृषि सलाह सारांश' : 'Field Advisory Summary'}
                  </div>
                  <p className="mt-2 font-serif text-lg leading-relaxed text-[#1C1917]">
                    {advisory.summary}
                  </p>
                </div>

                <div className="border-t border-[#DDD6C5] pt-5">
                  <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
                    {lang === 'hi' ? 'तत्काल करने योग्य कदम' : 'Immediate Action Steps'}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {advisory.immediateSteps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 border border-[#DDD6C5] bg-[#FBF9F5] px-4 py-3 text-sm leading-relaxed text-[#1C1917]"
                      >
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#14532D] pt-0.5">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {advisory.recommendedSchemes.length > 0 && (
                  <div className="border-t border-[#DDD6C5] pt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
                      {lang === 'hi' ? 'उपयुक्त सरकारी योजनाएं' : 'Relevant Support Schemes'}
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#1C1917]">
                      {advisory.recommendedSchemes.map((item, idx) => (
                        <li key={idx} className="border-b border-[#F3EFE5] pb-2 last:border-b-0">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border border-[#DDD6C5] bg-[#F3EFE5] p-4 text-xs leading-relaxed text-[#57534E]">
                  <span className="font-semibold text-[#B45309]">
                    {lang === 'hi' ? 'महत्वपूर्ण सुझाव: ' : 'Field Reminder: '}
                  </span>
                  {advisory.precautionNote}
                </div>
              </div>
            ) : (
              <div className="space-y-4 py-6">
                <div className="text-xs font-medium text-[#57534E]">
                  {lang === 'hi' ? 'सलाहकार तैयार है' : 'Ready for Your Question'}
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#1C1917]">
                  {lang === 'hi'
                    ? 'खगड़िया की परिस्थितियों के अनुसार तुरंत मार्गदर्शन पाएं'
                    : 'Tailored Agronomy & Scheme Guidance'}
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {lang === 'hi'
                    ? 'बाढ़ प्रबंधन, जल निकासी, सौर सिंचाई, मक्का/धान बीज किस्में, KCC ऋण या PMFBY फसल बीमा के बारे में पूछें। उत्तर आपकी चुनी हुई भाषा में मिलेंगे।'
                    : 'Ask about riverine flood preparedness, field drainage, solar pump subsidies, maize or paddy varieties, KCC credit, or cold-storage options. Advice adapts to your selected Khagaria block and language.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
