import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, FileText } from 'lucide-react';
import {
  COLD_STORAGE_IMAGE_PATH,
  GOVERNMENT_SCHEMES,
  SOLAR_PUMP_IMAGE_PATH,
  type GovernmentScheme,
  type Language,
} from '../data/agromitrrData';

interface SchemeFinderProps {
  lang: Language;
  selectedSchemeId: string | null;
  onClearSelectedScheme: () => void;
}

type NeedFilter = 'all' | GovernmentScheme['goalKey'];

const NEED_FILTERS: Array<{ key: NeedFilter; label: { en: string; hi: string } }> = [
  { key: 'all', label: { en: 'All 6 Schemes', hi: 'सभी 6 योजनाएं' } },
  { key: 'irrigation', label: { en: 'Irrigation & Solar', hi: 'सिंचाई एवं सोलर' } },
  { key: 'machinery', label: { en: 'Farm Machinery', hi: 'कृषि यंत्र' } },
  { key: 'insurance', label: { en: 'Flood & Crop Insurance', hi: 'बाढ़ व फसल बीमा' } },
  { key: 'storage', label: { en: 'Cold Storage & Warehouse', hi: 'कोल्ड स्टोरेज व गोदाम' } },
  { key: 'credit', label: { en: 'Low-Interest Loan (KCC)', hi: 'सस्ता कृषि ऋण (KCC)' } },
];

export function SchemeFinder({
  lang,
  selectedSchemeId,
  onClearSelectedScheme,
}: SchemeFinderProps) {
  const [goalFilter, setGoalFilter] = useState<NeedFilter>('all');
  const [landAcres, setLandAcres] = useState<number>(2);
  const [cropChoice, setCropChoice] = useState<'maize' | 'paddy' | 'vegetables'>('maize');

  const visibleSchemes = useMemo(() => {
    if (selectedSchemeId) {
      return GOVERNMENT_SCHEMES.filter((s) => s.id === selectedSchemeId);
    }
    if (goalFilter === 'all') return GOVERNMENT_SCHEMES;
    return GOVERNMENT_SCHEMES.filter((s) => s.goalKey === goalFilter);
  }, [goalFilter, selectedSchemeId]);

  const estimate = useMemo(() => {
    const scaleFactor =
      cropChoice === 'vegetables' ? 28000 : cropChoice === 'maize' ? 22000 : 19000;
    const estimatedKccLimit = Math.round(landAcres * scaleFactor);
    const pmfbyPremiumFarmerShare =
      cropChoice === 'vegetables'
        ? Math.round(landAcres * 1400)
        : Math.round(landAcres * 650);
    return {
      estimatedKccLimit,
      pmfbyPremiumFarmerShare,
    };
  }, [cropChoice, landAcres]);

  return (
    <section id="schemes" className="border-t border-[#DDD6C5] bg-[#F3EFE5] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi'
                ? 'सरकारी वित्तीय सहायता · PMKSY, SMAM, PMFBY, AIF, MIDH, KCC'
                : 'Financial & Institutional Support · 6 Priority Schemes'}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
              {lang === 'hi'
                ? 'अपनी आवश्यकता के अनुसार सरकारी योजना खोजें'
                : 'Government Scheme Finder & Farmer Eligibility Guide'}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#57534E]">
              {lang === 'hi'
                ? 'सिंचाई पंप, कृषि यंत्र, फसल बीमा, कोल्ड स्टोरेज और KCC ऋण के लिए पात्रता और आवश्यक दस्तावेज एक स्थान पर देखें।'
                : 'Match your farm requirement—solar irrigation, shared machinery, flood insurance, cold storage, or Kisan Credit Card loans—to official financial support.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <figure className="overflow-hidden border border-[#DDD6C5] bg-white">
              <div className="aspect-[4/3] w-full bg-[#EAE4D7]">
                <img
                  src={SOLAR_PUMP_IMAGE_PATH}
                  alt={
                    lang === 'hi'
                      ? 'सौर ऊर्जा सिंचाई पंप और मक्का की फसल'
                      : 'Solar-powered water pump irrigating maize and vegetable crops in Bihar'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-3 py-2 font-serif text-xs italic text-[#57534E]">
                {lang === 'hi'
                  ? 'चित्र 1 — सोलर पंप सिंचाई (PMKSY)'
                  : 'Fig. 1 — Solar micro-irrigation (PMKSY)'}
              </figcaption>
            </figure>

            <figure className="overflow-hidden border border-[#DDD6C5] bg-white">
              <div className="aspect-[4/3] w-full bg-[#EAE4D7]">
                <img
                  src={COLD_STORAGE_IMAGE_PATH}
                  alt={
                    lang === 'hi'
                      ? 'ग्रामीण गोदाम और कोल्ड स्टोरेज में मक्का व सब्जियां'
                      : 'Harvested maize and vegetables organized in a rural warehouse and FPO hub'
                  }
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-3 py-2 font-serif text-xs italic text-[#57534E]">
                {lang === 'hi'
                  ? 'चित्र 2 — ग्रामीण भंडारण एवं FPO केंद्र (AIF/MIDH)'
                  : 'Fig. 2 — FPO warehouse & storage (AIF/MIDH)'}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Need Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 border border-[#DDD6C5] bg-white p-1.5">
            {NEED_FILTERS.map((f) => {
              const isActive = !selectedSchemeId && goalFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    onClearSelectedScheme();
                    setGoalFilter(f.key);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:bg-[#F3EFE5] hover:text-[#1C1917]'
                  }`}
                >
                  {f.label[lang]}
                </button>
              );
            })}
          </div>

          {selectedSchemeId && (
            <button
              type="button"
              onClick={onClearSelectedScheme}
              className="text-xs font-medium text-[#14532D] underline underline-offset-4"
            >
              {lang === 'hi' ? 'सभी 6 योजनाएं देखें' : 'Show all 6 schemes'}
            </button>
          )}
        </div>

        {/* Scheme Cards + Interactive Estimator */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:col-span-8">
            {visibleSchemes.map((scheme) => (
              <article
                key={scheme.id}
                className="flex flex-col justify-between border border-[#DDD6C5] bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-mono font-semibold text-[#14532D]">{scheme.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'hi'
                        ? `समस्याएं #${scheme.linkedProblems.join(', #')}`
                        : `Addresses #${scheme.linkedProblems.join(', #')}`}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
                    {scheme.name[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                    {scheme.summary[lang]}
                  </p>
                </div>

                <dl className="mt-5 space-y-3 border-t border-[#DDD6C5] pt-4 text-xs">
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold text-[#1C1917]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#14532D]" />
                      {lang === 'hi' ? 'पात्रता' : 'Eligibility'}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#57534E]">
                      {scheme.eligibility[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-semibold text-[#1C1917]">
                      <FileText className="h-3.5 w-3.5 text-[#B45309]" />
                      {lang === 'hi' ? 'आवश्यक दस्तावेज' : 'Key Documents'}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#57534E]">
                      {scheme.documents[lang]}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          {/* Interactive KCC & Crop Insurance Guide Estimator */}
          <aside className="border border-[#DDD6C5] bg-white p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#14532D]">
              <Calculator className="h-4 w-4" />
              <span>
                {lang === 'hi'
                  ? 'KCC व बीमा त्वरित अनुमानक'
                  : 'KCC & PMFBY Quick Estimator'}
              </span>
            </div>

            <h3 className="mt-2 font-serif text-xl font-medium text-[#1C1917]">
              {lang === 'hi'
                ? 'अनुमानित ऋण व बीमा प्रीमियम जांचें'
                : 'Estimate Credit & Insurance Need'}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
              {lang === 'hi'
                ? 'खगड़िया में औसत स्केल-ऑफ-फाइनेंस के आधार पर सांकेतिक योजना मार्गदर्शन।'
                : 'Indicative planning figures for Khagaria crops; confirm exact District Scale of Finance with your bank.'}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-[#1C1917]">
                  <label htmlFor="acre-range">
                    {lang === 'hi' ? 'कृषि भूमि (एकड़ में)' : 'Cultivated Land (Acres)'}
                  </label>
                  <span className="font-mono tabular-nums text-[#14532D]">
                    {landAcres} {lang === 'hi' ? 'एकड़' : 'acres'}
                  </span>
                </div>
                <input
                  id="acre-range"
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={landAcres}
                  onChange={(e) => setLandAcres(Number(e.target.value))}
                  className="mt-2 w-full accent-[#14532D]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1C1917]">
                  {lang === 'hi' ? 'प्रमुख फसल' : 'Primary Crop'}
                </span>
                <div className="mt-2 grid grid-cols-3 gap-1.5 border border-[#DDD6C5] bg-[#FBF9F5] p-1">
                  {(['maize', 'paddy', 'vegetables'] as const).map((crop) => {
                    const labels = {
                      maize: lang === 'hi' ? 'मक्का' : 'Maize',
                      paddy: lang === 'hi' ? 'धान' : 'Paddy',
                      vegetables: lang === 'hi' ? 'सब्जी' : 'Vegetables',
                    };
                    return (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => setCropChoice(crop)}
                        className={`min-h-[36px] px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          cropChoice === crop
                            ? 'bg-[#14532D] text-white'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {labels[crop]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 border-t border-[#DDD6C5] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#57534E]">
                    {lang === 'hi' ? 'अनुमानित KCC सीमा' : 'Indicative KCC Limit'}
                  </span>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#14532D]">
                    ₹{estimate.estimatedKccLimit.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#57534E]">
                    {lang === 'hi' ? 'अनुमानित PMFBY किसान हिस्सा' : 'Est. PMFBY Farmer Share'}
                  </span>
                  <span className="font-mono tabular-nums text-base font-medium text-[#B45309]">
                    ₹{estimate.pmfbyPremiumFarmerShare.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
