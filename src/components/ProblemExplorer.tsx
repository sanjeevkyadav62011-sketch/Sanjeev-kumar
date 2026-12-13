import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  AGRICULTURAL_PROBLEMS,
  CATEGORY_LABELS,
  METHOD_DOMAINS,
  type AgriculturalProblem,
  type Language,
} from '../data/agromitrrData';
import type { ProblemCategory } from '../lib/firebase';

interface ProblemExplorerProps {
  lang: Language;
  onSelectScheme: (schemeId: string) => void;
  onAskAdvisorForProblem: (problemTitle: string) => void;
}

const CATEGORIES: Array<'all' | ProblemCategory> = [
  'all',
  'natural',
  'economic',
  'infrastructural',
  'technological',
  'marketing',
];

export function ProblemExplorer({
  lang,
  onSelectScheme,
  onAskAdvisorForProblem,
}: ProblemExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProblemCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProblem, setActiveProblem] = useState<AgriculturalProblem>(AGRICULTURAL_PROBLEMS[0]);

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AGRICULTURAL_PROBLEMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.hi.toLowerCase().includes(q) ||
        item.impact.en.toLowerCase().includes(q) ||
        item.impact.hi.toLowerCase().includes(q) ||
        item.solution.en.toLowerCase().includes(q) ||
        item.solution.hi.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeMethodDomain = useMemo(
    () => METHOD_DOMAINS.find((d) => d.category === activeProblem.category),
    [activeProblem.category]
  );

  return (
    <section id="problems" className="border-t border-[#DDD6C5] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi'
                ? 'खगड़िया कृषि सर्वेक्षण · 15 प्रमुख समस्याएं एवं समाधान'
                : 'Khagaria District Field Index · 15 Core Challenges & Remedies'}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
              {lang === 'hi'
                ? 'खेती की समस्या खोजें और प्रमाणित समाधान देखें'
                : 'Explore Field Problems & Practical Remedies'}
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'बाढ़, सिंचाई, कोल्ड स्टोरेज खोजें...'
                  : 'Search flood, maize, KCC, irrigation...'
              }
              aria-label={lang === 'hi' ? 'कृषि समस्या खोजें' : 'Search agricultural problems'}
              className="w-full border border-[#DDD6C5] bg-white py-2.5 pr-9 pl-10 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={lang === 'hi' ? 'खोज साफ़ करें' : 'Clear search'}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#57534E] hover:text-[#1C1917]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          className="mb-8 flex flex-wrap items-center gap-1.5 border border-[#DDD6C5] bg-[#F3EFE5] p-1.5"
          role="tablist"
          aria-label={lang === 'hi' ? 'समस्या श्रेणी' : 'Problem category filter'}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const label =
              cat === 'all'
                ? lang === 'hi'
                  ? 'सभी 15 समस्याएं'
                  : 'All 15 Problems'
                : CATEGORY_LABELS[cat][lang];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#57534E] hover:bg-[#EAE4D7] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Interactive Index + Detail Specification */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Problem List */}
          <div className="lg:col-span-6">
            {filteredProblems.length === 0 ? (
              <div className="border border-[#DDD6C5] bg-[#F3EFE5] p-8 text-center">
                <p className="text-sm font-medium text-[#1C1917]">
                  {lang === 'hi'
                    ? 'आपकी खोज से मेल खाने वाली कोई समस्या नहीं मिली।'
                    : 'No matching agricultural problems found.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-3 text-xs font-medium text-[#14532D] underline underline-offset-4"
                >
                  {lang === 'hi' ? 'सभी 15 समस्याएं दिखाएं' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#DDD6C5] border border-[#DDD6C5] bg-white">
                {filteredProblems.map((problem) => {
                  const isSelected = activeProblem.id === problem.id;
                  return (
                    <button
                      key={problem.id}
                      type="button"
                      onClick={() => setActiveProblem(problem)}
                      className={`flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors ${
                        isSelected ? 'bg-[#F3EFE5]' : 'hover:bg-[#FBF9F5]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[#57534E]">
                          <span className="font-mono tabular-nums font-medium text-[#14532D]">
                            {String(problem.id).padStart(2, '0')}.
                          </span>
                          <span>{CATEGORY_LABELS[problem.category][lang]}</span>
                        </div>
                        <h3 className="font-serif text-lg font-medium text-[#1C1917]">
                          {problem.title[lang]}
                        </h3>
                        <p className="line-clamp-2 text-sm text-[#57534E]">
                          {problem.impact[lang]}
                        </p>
                      </div>
                      <ArrowRight
                        className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-0.5 text-[#14532D]' : 'text-[#78716C]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Active Problem Detail & Methods Dossier */}
          <div className="lg:sticky lg:top-20 lg:col-span-6">
            <div className="border border-[#DDD6C5] bg-[#F3EFE5] p-6 md:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                  {lang === 'hi'
                    ? `समस्या #${String(activeProblem.id).padStart(2, '0')}`
                    : `Problem #${String(activeProblem.id).padStart(2, '0')}`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{CATEGORY_LABELS[activeProblem.category][lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {lang === 'hi'
                    ? `प्रस्तावित आवंटन: ₹${activeProblem.estimatedBudgetInLakhs},00,000`
                    : `Plan Allocation: ₹${activeProblem.estimatedBudgetInLakhs},00,000`}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-medium text-[#1C1917] md:text-3xl">
                {activeProblem.title[lang]}
              </h3>

              <div className="mt-6 space-y-5 border-t border-[#DDD6C5] pt-5">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#57534E]">
                    {lang === 'hi' ? 'किसानों पर प्रभाव' : 'Impact on Khagaria Farmers'}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]">
                    {activeProblem.impact[lang]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#14532D]">
                    {lang === 'hi' ? 'संभावित एवं व्यावहारिक समाधान' : 'Actionable Solution'}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1C1917]">
                    {activeProblem.solution[lang]}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                    {activeProblem.detailedAction[lang]}
                  </p>
                </div>

                {activeMethodDomain && (
                  <div className="border-t border-[#DDD6C5] pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-[#57534E]">
                      {lang === 'hi'
                        ? `${activeMethodDomain.title.hi} — प्रमुख तरीके व उपकरण`
                        : `${activeMethodDomain.title.en} — Tools & Field Processes`}
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {activeMethodDomain.methods.map((method) => (
                        <li
                          key={method.name.en}
                          className="border border-[#DDD6C5] bg-white px-4 py-3 text-sm"
                        >
                          <span className="font-semibold text-[#1C1917]">
                            {method.name[lang]}:{' '}
                          </span>
                          <span className="text-[#57534E]">{method.detail[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD6C5] pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#57534E]">
                      {lang === 'hi' ? 'संबंधित योजनाएं:' : 'Linked Schemes:'}
                    </span>
                    {activeProblem.linkedSchemes.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onSelectScheme(code)}
                        className="border border-[#14532D] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white whitespace-nowrap shrink-0"
                      >
                        {code}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onAskAdvisorForProblem(activeProblem.title[lang])}
                    className="inline-flex min-h-[40px] items-center gap-2 bg-[#14532D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0"
                  >
                    {lang === 'hi' ? 'AI सलाह लें' : 'Ask AI Advisor'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
