import { useState } from 'react';
import {
  BUDGET_LINE_ITEMS,
  CATEGORY_LABELS,
  EXPECTED_IMPACT_PILLARS,
  ROADMAP_PHASES,
  SCALABILITY_TIERS,
  TOTAL_BUDGET_RUPEES,
  type Language,
} from '../data/agromitrrData';

interface RoadmapBudgetSectionProps {
  lang: Language;
}

export function RoadmapBudgetSection({ lang }: RoadmapBudgetSectionProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [selectedBudgetId, setSelectedBudgetId] = useState<number>(BUDGET_LINE_ITEMS[0].id);
  const [activeTierStep, setActiveTierStep] = useState<number>(1);

  const activePhase = ROADMAP_PHASES[activePhaseIndex];
  const selectedBudgetItem =
    BUDGET_LINE_ITEMS.find((b) => b.id === selectedBudgetId) ?? BUDGET_LINE_ITEMS[0];
  const activeTier =
    SCALABILITY_TIERS.find((t) => t.step === activeTierStep) ?? SCALABILITY_TIERS[0];

  return (
    <section id="roadmap" className="border-t border-[#DDD6C5] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        {/* Part A: 5-Phase Implementation Roadmap */}
        <div>
          <div className="mb-8 max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi'
                ? 'कार्यान्वयन कार्ययोजना · 5 प्रमुख चरण (24 माह)'
                : 'District Execution Blueprint · 5-Phase Implementation Roadmap'}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
              {lang === 'hi'
                ? 'गांव स्तर से जिला बाजार तक 5-चरणीय विकास योजना'
                : 'From Village Surveys to District-Wide Market Resilience'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Phase Stepper */}
            <div className="divide-y divide-[#DDD6C5] border border-[#DDD6C5] bg-white lg:col-span-5">
              {ROADMAP_PHASES.map((phase, idx) => {
                const isSelected = idx === activePhaseIndex;
                return (
                  <button
                    key={phase.phaseNumber}
                    type="button"
                    onClick={() => setActivePhaseIndex(idx)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                      isSelected ? 'bg-[#14532D] text-white' : 'hover:bg-[#F3EFE5]'
                    }`}
                  >
                    <div>
                      <div
                        className={`font-mono text-xs ${
                          isSelected ? 'text-[#E7E5E4]' : 'text-[#57534E]'
                        }`}
                      >
                        {lang === 'hi'
                          ? `चरण 0${phase.phaseNumber} · ${phase.timeline.hi}`
                          : `Phase 0${phase.phaseNumber} · ${phase.timeline.en}`}
                      </div>
                      <div className="mt-1 font-serif text-lg font-medium">
                        {phase.title[lang]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Detail */}
            <div className="border border-[#DDD6C5] bg-[#F3EFE5] p-6 md:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                <span className="font-mono font-semibold text-[#14532D]">
                  {lang === 'hi'
                    ? `चरण 0${activePhase.phaseNumber}`
                    : `Phase 0${activePhase.phaseNumber}`}
                </span>
                <span className="font-mono">{activePhase.timeline[lang]}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">
                {activePhase.title[lang]}
              </h3>

              <ul className="mt-6 space-y-3">
                {activePhase.actions.map((action, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 border border-[#DDD6C5] bg-white px-4 py-3 text-sm leading-relaxed text-[#1C1917]"
                  >
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#14532D] pt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{action[lang]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#DDD6C5] pt-4 text-xs">
                <span className="font-semibold text-[#1C1917]">
                  {lang === 'hi' ? 'जिम्मेदार विभाग व संस्थाएं: ' : 'Responsible Institutions: '}
                </span>
                <span className="text-[#57534E]">{activePhase.responsible[lang]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: ₹85,00,000 Estimated Cost Breakdown */}
        <div className="border-t border-[#DDD6C5] pt-16">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wider text-[#57534E]">
                {lang === 'hi'
                  ? 'अनुमानित बजट आवंटन · 12 कार्य क्षेत्र'
                  : 'Financial Plan · 12-Area Cost Allocation'}
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
                {lang === 'hi'
                  ? 'कुल अनुमानित निवेश: ₹85,00,000 (पचासी लाख रुपये)'
                  : 'Total Estimated Investment: ₹85,00,000'}
              </h2>
            </div>

            <div className="border border-[#DDD6C5] bg-[#F3EFE5] px-5 py-3">
              <div className="text-xs text-[#57534E]">
                {lang === 'hi' ? 'कुल बजट योग' : 'Total District Budget'}
              </div>
              <div className="font-mono tabular-nums text-2xl font-semibold text-[#14532D]">
                ₹{TOTAL_BUDGET_RUPEES.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Interactive Horizontal Proportional Bar Chart */}
            <div className="space-y-2.5 border border-[#DDD6C5] bg-white p-6 lg:col-span-8">
              {BUDGET_LINE_ITEMS.map((item) => {
                const sharePct = Math.round((item.amountInRupees / TOTAL_BUDGET_RUPEES) * 1000) / 10;
                const widthPct = Math.max(8, Math.round((item.amountInRupees / 1500000) * 100));
                const isSelected = item.id === selectedBudgetItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBudgetId(item.id)}
                    className={`w-full border p-3 text-left transition-colors ${
                      isSelected
                        ? 'border-[#14532D] bg-[#F3EFE5]'
                        : 'border-transparent hover:border-[#DDD6C5] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-medium text-[#1C1917]">{item.title[lang]}</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#14532D] whitespace-nowrap shrink-0">
                        {item.amountLabel[lang]} ({sharePct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full bg-[#EAE4D7]">
                      <div
                        className={`h-full transition-opacity ${
                          isSelected ? 'bg-[#14532D]' : 'bg-[#2F6F47]'
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Budget Line Detail + Summary */}
            <aside className="border border-[#DDD6C5] bg-[#F3EFE5] p-6 lg:sticky lg:top-20 lg:col-span-4">
              <div className="text-xs text-[#57534E]">
                {CATEGORY_LABELS[selectedBudgetItem.category][lang]}
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#1C1917]">
                {selectedBudgetItem.title[lang]}
              </h3>
              <div className="mt-4 font-mono tabular-nums text-3xl font-semibold text-[#14532D]">
                {selectedBudgetItem.amountLabel[lang]}
              </div>
              <div className="mt-1 font-mono tabular-nums text-xs text-[#57534E]">
                {lang === 'hi'
                  ? `कुल बजट का ${((selectedBudgetItem.amountInRupees / TOTAL_BUDGET_RUPEES) * 100).toFixed(1)}% हिस्सा`
                  : `${((selectedBudgetItem.amountInRupees / TOTAL_BUDGET_RUPEES) * 100).toFixed(1)}% of ₹85,00,000 plan`}
              </div>

              <p className="mt-5 border-t border-[#DDD6C5] pt-4 text-sm leading-relaxed text-[#1C1917]">
                {selectedBudgetItem.purpose[lang]}
              </p>

              <div className="mt-6 border-t border-[#DDD6C5] pt-4 text-xs leading-relaxed text-[#57534E]">
                {lang === 'hi'
                  ? 'प्रमुख प्राथमिकताएं: बाढ़ एवं नदी तटबंध सुरक्षा (₹15 लाख), कोल्ड स्टोरेज व गोदाम (₹15 लाख), और सौर/ट्यूबवेल सिंचाई (₹12 लाख) कुल बजट का लगभग 49.4% हैं।'
                  : 'Top capital priorities: Embankments & flood protection (₹15L), Cold storage & warehouses (₹15L), and Tube wells & solar irrigation (₹12L) account for 49.4% of total outlay.'}
              </div>
            </aside>
          </div>
        </div>

        {/* Part C: Expected Impact & 5-Tier Scalability */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#DDD6C5] pt-16 lg:grid-cols-12">
          {/* Expected Impact */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi' ? 'अपेक्षित परिणाम' : 'Expected District Impact'}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">
              {lang === 'hi'
                ? 'खगड़िया के किसानों और ग्रामीण अर्थव्यवस्था पर प्रभाव'
                : 'Measurable Outcomes for Khagaria Farmers'}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EXPECTED_IMPACT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title.en}
                  className="border border-[#DDD6C5] bg-white p-5"
                >
                  <h4 className="font-serif text-base font-medium text-[#14532D]">
                    {pillar.title[lang]}
                  </h4>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#57534E]">
                    {pillar.points.map((pt) => (
                      <li key={pt.en}>· {pt[lang]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Tier Scalability */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi' ? 'विस्तार क्षमता (Scalability)' : '5-Level Scalability Strategy'}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">
              {lang === 'hi'
                ? 'गांव से पूरे जिले तक विस्तार मॉडल'
                : 'Scaling from Pilot Villages to All Blocks'}
            </h3>

            <div className="mt-6 flex flex-wrap gap-1.5 border border-[#DDD6C5] bg-[#F3EFE5] p-1.5">
              {SCALABILITY_TIERS.map((tier) => {
                const isActive = tier.step === activeTier.step;
                return (
                  <button
                    key={tier.step}
                    type="button"
                    onClick={() => setActiveTierStep(tier.step)}
                    className={`min-h-[38px] px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:bg-[#EAE4D7] hover:text-[#1C1917]'
                    }`}
                  >
                    {lang === 'hi' ? `स्तर ${tier.step}` : `Tier ${tier.step}`}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border border-[#DDD6C5] bg-white p-6">
              <div className="font-mono text-xs text-[#14532D]">
                {lang === 'hi' ? `विस्तार चरण 0${activeTier.step}` : `Expansion Stage 0${activeTier.step}`}
              </div>
              <h4 className="mt-1 font-serif text-xl font-medium text-[#1C1917]">
                {activeTier.title[lang]}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#57534E]">
                {activeTier.points.map((pt) => (
                  <li key={pt.en} className="border-b border-[#F3EFE5] pb-2 last:border-b-0 last:pb-0">
                    {pt[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
