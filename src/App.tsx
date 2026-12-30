import React, { Suspense } from 'react';
import { Check, Share2 } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { CalculatorInputsPanel } from './components/CalculatorInputsPanel';
import { IrsLimitsCard } from './components/IrsLimitsCard';
import type { LegalPageId } from './components/LegalPagesModal';
import { ResultsDashboard } from './components/ResultsDashboard';
import type { CalculatorInputs } from './types/calculator';
import { DEFAULT_INPUTS, calculate401k } from './utils/calculatorEngine';
import { buildShareUrl, parseInputsFromUrl, syncInputsToUrl } from './utils/urlState';

const EducationalGuideSection = React.lazy(
  () => import('./components/EducationalGuideSection')
);
const RelatedCalculatorsSection = React.lazy(
  () => import('./components/RelatedCalculatorsSection')
);
const LegalPagesModal = React.lazy(() => import('./components/LegalPagesModal'));

export default function App() {
  const [inputs, setInputs] = React.useState<CalculatorInputs>(() => parseInputsFromUrl());
  const [activeLegalPage, setActiveLegalPage] = React.useState<LegalPageId | null>(() => {
    if (typeof window === 'undefined') return null;
    const h = window.location.hash.replace('#', '');
    if (h === 'privacy' || h === 'terms' || h === 'disclaimer' || h === 'contact') {
      return h;
    }
    return null;
  });
  const [headerCopied, setHeaderCopied] = React.useState(false);

  const results = React.useMemo(() => calculate401k(inputs), [inputs]);

  React.useEffect(() => {
    syncInputsToUrl(inputs);
  }, [inputs]);

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
  };

  const handleHeaderShare = async () => {
    try {
      await navigator.clipboard.writeText(buildShareUrl(inputs));
      setHeaderCopied(true);
      setTimeout(() => setHeaderCopied(false), 2000);
    } catch {
      const el = document.getElementById('calculator');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openLegal = (page: LegalPageId) => {
    setActiveLegalPage(page);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${page}`);
  };

  const closeLegal = () => {
    setActiveLegalPage(null);
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0A1628] whitespace-nowrap shrink-0"
          ><img src="/favicon.svg" alt="401k Calculator USA logo" className="w-9 h-9 rounded-[10px] shadow-sm shrink-0" width={36} height={36} />401k Calculator USA</a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#calculator"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Calculator
            </a>
            <a
              href="#irs-limits"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              IRS Limits
            </a>
            <a
              href="#guide"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Guide
            </a>
            <a
              href="#methodology"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Methodology
            </a>
            <a
              href="#faq"
              className="hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderShare}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1628] hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {headerCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share Scenario
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Intro Band */}
        <section className="bg-[#0A1628] text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-3">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="#related-calculators" className="hover:text-white transition-colors">
                    Retirement Calculators
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-emerald-300 font-medium">
                  401(k) Retirement Calculator
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                401(k) Retirement Calculator
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Estimate your future U.S. 401(k) retirement balance, employer match, inflation-adjusted purchasing power, and monthly retirement income in real time.
              </p>

              {/* Clean Unboxed Trust Markers (Zero-Pill Rule) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                <span>100% Browser Privacy</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>No Login Required</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>2026 IRS Limits</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Roth &amp; Traditional Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* Ad Slot Below Hero (Generous spacing away from calculator controls) */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
          <AdSlot slotId="leaderboardHero" />
        </div>

        {/* Main Interactive Calculator Workbench */}
        <section
          id="calculator"
          aria-label="Interactive 401(k) Calculator Workbench"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 xl:col-span-4 space-y-6">
              <CalculatorInputsPanel
                inputs={inputs}
                onChange={setInputs}
                onReset={handleReset}
              />
              <IrsLimitsCard
                inputs={inputs}
                irsStatus={results.irsStatus}
                onToggleCap={(applyIrsCap) => setInputs((prev) => ({ ...prev, applyIrsCap }))}
              />
            </div>

            <div className="lg:col-span-7 xl:col-span-8">
              <ResultsDashboard inputs={inputs} results={results} />
            </div>
          </div>
        </section>

        {/* Ad Slot After Results (Separated cleanly from inputs & sliders) */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <AdSlot slotId="inContentResults" />
        </div>

        {/* Lazy-Loaded Below-Fold Editorial Guide, Methodology, FAQ & Related Calculators */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          <Suspense
            fallback={
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                Loading retirement guide and methodology...
              </div>
            }
          >
            <EducationalGuideSection />
            <RelatedCalculatorsSection />
          </Suspense>
        </div>
      </main>

      {/* Quiet Footer with Legal Navigation & Disclaimer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-base font-bold text-[#0A1628]">401k Calculator USA</p>
              <p className="text-xs text-slate-500 mt-1">
                Fast, client-side U.S. retirement planning tools. All calculations execute locally in your browser.
              </p>
            </div>

            <nav aria-label="Footer legal navigation" className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
              <button
                type="button"
                onClick={() => openLegal('privacy')}
                className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => openLegal('terms')}
                className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => openLegal('disclaimer')}
                className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
              >
                Financial Disclaimer
              </button>
              <button
                type="button"
                onClick={() => openLegal('contact')}
                className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="border-t border-slate-100 pt-5 text-xs text-slate-500 leading-relaxed space-y-2">
            <p>
              <strong>Educational &amp; Illustrative Disclaimer:</strong> 401k Calculator USA provides hypothetical retirement savings projections for educational purposes only and does not provide personalized financial, investment, legal, or tax advice. Actual investment returns, inflation, employer plan vesting rules, and future tax brackets may differ significantly. Verify current IRS contribution limits at irs.gov before making contribution changes.
            </p>
            <p className="text-slate-400">
              &copy; {new Date().getFullYear()} 401k Calculator USA. Built for static edge hosting with zero user data collection.
            </p>
          </div>
        </div>
      </footer>

      <Suspense fallback={null}>
        <LegalPagesModal
          activePage={activeLegalPage}
          onClose={closeLegal}
          onSwitch={openLegal}
        />
      </Suspense>
    </div>
  );
}
