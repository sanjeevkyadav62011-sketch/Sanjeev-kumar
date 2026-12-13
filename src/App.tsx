import { useCallback, useState } from 'react';
import { ArrowDownRight, Download, Menu, X } from 'lucide-react';
import { AiAdvisor } from './components/AiAdvisor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FarmerHelpDesk } from './components/FarmerHelpDesk';
import { ProblemExplorer } from './components/ProblemExplorer';
import { RoadmapBudgetSection } from './components/RoadmapBudgetSection';
import { SchemeFinder } from './components/SchemeFinder';
import {
  EMBANKMENT_IMAGE_PATH,
  HERO_IMAGE_PATH,
  PROJECT_PDF_PATH,
  type Language,
} from './data/agromitrrData';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);
  const [advisorPrefill, setAdvisorPrefill] = useState('');

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang === 'hi' ? 'hi' : 'en';
  };

  const handleJumpToScheme = useCallback((schemeId: string) => {
    setSelectedSchemeId(schemeId);
    document.getElementById('schemes')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAskAdvisorForProblem = useCallback((problemTitle: string) => {
    setAdvisorPrefill(problemTitle);
    document.getElementById('advisor')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const clearPrefill = useCallback(() => {
    setAdvisorPrefill('');
  }, []);

  const navLinks = [
    { href: '#problems', label: lang === 'hi' ? 'समस्याएं' : 'Problems' },
    { href: '#schemes', label: lang === 'hi' ? 'योजनाएं' : 'Schemes' },
    { href: '#roadmap', label: lang === 'hi' ? 'कार्ययोजना व बजट' : 'Roadmap & Budget' },
    { href: '#advisor', label: lang === 'hi' ? 'AI सलाहकार' : 'AI Advisor' },
    { href: '#help-desk', label: lang === 'hi' ? 'सहायता केंद्र' : 'Help Desk' },
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="sticky top-0 z-30 border-b border-[#DDD6C5] bg-[#FBF9F5]/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              className="font-serif text-xl font-semibold tracking-tight text-[#14532D] whitespace-nowrap shrink-0"
            >
              AgroMitrr
            </a>

            {/* Zone 2: 5 concise single-line text nav links */}
            <nav
              aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
              className="hidden items-center gap-7 text-sm font-medium text-[#57534E] md:flex"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#14532D] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: 1 primary CTA button (+ mobile toggle only on small screens) */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#help-desk"
                className="hidden min-h-[40px] items-center bg-[#14532D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0 sm:inline-flex"
              >
                {lang === 'hi' ? 'सहायता मांगें' : 'Request Help'}
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={lang === 'hi' ? 'मेनू खोलें' : 'Toggle menu'}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD6C5] text-[#1C1917] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="border-t border-[#DDD6C5] bg-[#FBF9F5] px-6 py-4 md:hidden">
              <div className="flex flex-col space-y-3 text-sm font-medium text-[#1C1917]">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 hover:text-[#14532D]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </header>

        <main id="top">
          {/* Operational Utility Ribbon (Language Toggle + Khagaria Regional Marker + Project PDF) */}
          <div className="border-b border-[#DDD6C5] bg-[#F3EFE5]">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1917]">
                  {lang === 'hi' ? 'खगड़िया जिला, बिहार' : 'Khagaria District, Bihar'}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'hi'
                    ? 'कोसी, गंडक, बागमती एवं गंगा कृषि क्षेत्र'
                    : 'Kosi, Gandak, Bagmati & Ganga Basin'}
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={PROJECT_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline"
                >
                  <Download className="h-3 w-3" />
                  {lang === 'hi' ? 'प्रोजेक्ट रिपोर्ट (PDF)' : 'Project Dossier (PDF)'}
                </a>
              </div>

              {/* Bilingual Switcher */}
              <div
                className="flex items-center border border-[#DDD6C5] bg-white p-0.5"
                role="group"
                aria-label="Language toggle"
              >
                <button
                  type="button"
                  onClick={() => handleLanguageChange('en')}
                  className={`min-h-[32px] px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    lang === 'en'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange('hi')}
                  className={`min-h-[32px] px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    lang === 'hi'
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Hero Section */}
          <section className="mx-auto max-w-[1200px] px-6 py-12 md:py-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
                <div className="space-y-5">
                  <p className="text-xs font-medium tracking-wider text-[#B45309]">
                    {lang === 'hi'
                      ? 'किसान सहायता एवं जिला कृषि विकास पोर्टल'
                      : 'Farmer Help Portal & District Agricultural Plan'}
                  </p>
                  <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.1] font-medium tracking-tight text-[#1C1917] text-balance">
                    {lang === 'hi'
                      ? 'खगड़िया के किसानों के लिए बाढ़-रोधी खेती और सीधा समाधान'
                      : 'Resilient Farming & Direct Support for Khagaria Farmers'}
                  </h1>
                  <p className="max-w-xl text-base leading-relaxed text-[#57534E]">
                    {lang === 'hi'
                      ? 'AgroMitrr खगड़िया जिले की 15 प्रमुख कृषि समस्याओं, 6 सरकारी योजनाओं (KCC, PMFBY, PMKSY, SMAM, AIF, MIDH), ₹85,00,000 के 5-चरणीय विकास रोडमैप और AI फसल सलाह को एक मंच पर लाता है।'
                      : 'AgroMitrr brings together field-tested solutions for 15 agricultural challenges in Khagaria District, financial guidance across 6 government schemes, an ₹85,00,000 five-phase roadmap, and bilingual AI crop advisory.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#advisor"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#14532D] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0"
                  >
                    {lang === 'hi' ? 'AI फसल सलाहकार से पूछें' : 'Ask Crop & Flood Advisor'}
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#problems"
                    className="inline-flex min-h-[44px] items-center border border-[#DDD6C5] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#14532D] hover:text-[#14532D] whitespace-nowrap shrink-0"
                  >
                    {lang === 'hi' ? '15 समस्याएं देखें' : 'Browse 15 Field Solutions'}
                  </a>
                </div>
              </div>

              {/* Hero 16:9 Editorial Photograph */}
              <div className="lg:col-span-6">
                <figure className="flex h-full flex-col overflow-hidden border border-[#DDD6C5] bg-white">
                  <div className="aspect-[16/9] w-full flex-1 bg-[#EAE4D7] lg:aspect-auto">
                    <img
                      src={HERO_IMAGE_PATH}
                      alt={
                        lang === 'hi'
                          ? 'खगड़िया जिले में नदी तटबंध के किनारे हरे मक्का और धान के खेत'
                          : 'Lush maize and paddy fields beside a rural river embankment in Khagaria District, Bihar'
                      }
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[#DDD6C5] px-4 py-2.5 font-serif text-xs italic text-[#57534E]">
                    {lang === 'hi'
                      ? 'खगड़िया नदी बेसिन — तटबंध संरक्षण, जल निकासी और मक्का-धान खेती का समन्वित मॉडल'
                      : 'Khagaria River Basin — Integrating embankment protection, drainage, and resilient maize-paddy cultivation'}
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 4-Column District Metrics Strip Directly Below Hero Split */}
            <div className="mt-10 grid grid-cols-2 divide-y divide-[#DDD6C5] border border-[#DDD6C5] bg-white md:grid-cols-4 md:divide-x md:divide-y-0">
              <div className="p-5">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#14532D]">
                  15
                </div>
                <div className="mt-1 text-xs text-[#57534E]">
                  {lang === 'hi' ? 'प्रमुख कृषि समस्याएं व समाधान' : 'Agricultural Problems Mapped'}
                </div>
              </div>
              <div className="p-5">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#14532D]">
                  ₹85,00,000
                </div>
                <div className="mt-1 text-xs text-[#57534E]">
                  {lang === 'hi' ? 'प्रस्तावित जिला विकास बजट' : 'Estimated Implementation Outlay'}
                </div>
              </div>
              <div className="p-5">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#14532D]">
                  6
                </div>
                <div className="mt-1 text-xs text-[#57534E]">
                  {lang === 'hi' ? 'केंद्रीय व राज्य वित्तीय योजनाएं' : 'Financial Support Schemes'}
                </div>
              </div>
              <div className="p-5">
                <div className="font-mono tabular-nums text-2xl font-semibold text-[#14532D]">
                  5
                </div>
                <div className="mt-1 text-xs text-[#57534E]">
                  {lang === 'hi' ? 'कार्यान्वयन चरण (24 माह)' : 'Execution Phases (24 Months)'}
                </div>
              </div>
            </div>

            {/* Editorial Riverbank Protection Context Strip */}
            <div className="mt-10 grid grid-cols-1 gap-8 border border-[#DDD6C5] bg-[#F3EFE5] p-6 md:grid-cols-12 md:items-center md:p-8">
              <div className="md:col-span-5">
                <figure className="overflow-hidden border border-[#DDD6C5] bg-white">
                  <div className="aspect-[4/3] w-full bg-[#EAE4D7]">
                    <img
                      src={EMBANKMENT_IMAGE_PATH}
                      alt={
                        lang === 'hi'
                          ? 'स्टोन पिचिंग और बांस संरचनाओं से सुरक्षित नदी तटबंध'
                          : 'Reinforced riverbank with stone pitching and bamboo structures protecting farmland'
                      }
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3 py-2 font-serif text-xs italic text-[#57534E]">
                    {lang === 'hi'
                      ? 'तटबंध संरक्षण — स्टोन पिचिंग, बांस संरचना और वृक्षारोपण'
                      : 'Riverbank Protection — Stone pitching, bamboo structures, and plantation'}
                  </figcaption>
                </figure>
              </div>
              <div className="space-y-4 md:col-span-7">
                <p className="text-xs font-medium text-[#B45309]">
                  {lang === 'hi'
                    ? 'खगड़िया की भौगोलिक प्राथमिकता'
                    : 'Core Riverine Priority · Khagaria'}
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#1C1917] md:text-3xl">
                  {lang === 'hi'
                    ? 'बाढ़ और मिट्टी कटाव से सुरक्षा ही टिकाऊ खेती की पहली सीढ़ी है'
                    : 'Embankment Integrity & Drainage Unlock Year-Round Cultivation'}
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">
                  {lang === 'hi'
                    ? 'कोसी, गंडक, बागमती और गंगा नदियों से घिरा खगड़िया हर साल बाढ़ और जलजमाव का सामना करता है। मजबूत तटबंध, सामुदायिक जल निकासी नालियां, बाढ़-सहिष्णु बीज और त्वरित फसल बीमा मिलकर किसानों की फसल और आय दोनों की रक्षा करते हैं।'
                    : 'Surrounded by the Kosi, Gandak, Bagmati, and Ganga, Khagaria’s fertile plains face seasonal flooding and prolonged waterlogging. Pairing stone-pitched embankments and community drainage with flood-tolerant seeds and PMFBY insurance protects harvests before sowing begins.'}
                </p>
              </div>
            </div>
          </section>

          {/* Section 1: Interactive 15-Problem & Solution Explorer */}
          <ProblemExplorer
            lang={lang}
            onSelectScheme={handleJumpToScheme}
            onAskAdvisorForProblem={handleAskAdvisorForProblem}
          />

          {/* Section 2: 6-Scheme Finder & KCC/PMFBY Estimator */}
          <SchemeFinder
            lang={lang}
            selectedSchemeId={selectedSchemeId}
            onClearSelectedScheme={() => setSelectedSchemeId(null)}
          />

          {/* Section 3: 5-Phase Roadmap, ₹85,00,000 Budget, Impact & Scalability */}
          <RoadmapBudgetSection lang={lang} />

          {/* Section 4: Bilingual AI Crop & Flood Advisory Assistant */}
          <AiAdvisor
            lang={lang}
            prefilledQuestion={advisorPrefill}
            onClearPrefill={clearPrefill}
          />

          {/* Section 5: Persistent Farmer Help Desk */}
          <FarmerHelpDesk lang={lang} />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#DDD6C5] bg-[#F3EFE5] py-10">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="font-serif text-lg font-semibold text-[#14532D]">AgroMitrr</div>
              <p className="text-xs text-[#57534E]">
                {lang === 'hi'
                  ? 'खगड़िया जिला, बिहार कृषि विकास एवं किसान सहायता पहल · टीम: CoderX'
                  : 'Agricultural Development & Farmer Help Initiative for Khagaria District, Bihar · By Team: CoderX'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-[#14532D]">
                  {link.label}
                </a>
              ))}
              <a
                href={PROJECT_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#14532D] hover:underline"
              >
                {lang === 'hi' ? 'दस्तावेज PDF' : 'Dossier PDF'}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
