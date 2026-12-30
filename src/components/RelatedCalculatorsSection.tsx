import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { formatCurrency } from '../utils/calculatorEngine';

type RelatedToolId = 'roth-ira' | 'compound-interest' | 'social-security' | 'mortgage' | 'salary';

interface RelatedToolInfo {
  id: RelatedToolId;
  title: string;
  description: string;
}

const RELATED_TOOLS: RelatedToolInfo[] = [
  {
    id: 'roth-ira',
    title: 'Roth IRA Calculator',
    description: 'Estimate tax-free retirement growth from annual Roth IRA contributions.',
  },
  {
    id: 'compound-interest',
    title: 'Compound Interest Calculator',
    description: 'Project how principal and monthly deposits compound over any horizon.',
  },
  {
    id: 'social-security',
    title: 'Social Security Estimator',
    description: 'Compare claiming at age 62, 67 (FRA), or 70 alongside your 401(k).',
  },
  {
    id: 'mortgage',
    title: 'Mortgage Payment Calculator',
    description: 'Estimate monthly principal and interest to plan housing into retirement.',
  },
  {
    id: 'salary',
    title: 'Salary & Paycheck Converter',
    description: 'Convert annual salary into hourly, biweekly, and semi-monthly pay.',
  },
];

export default function RelatedCalculatorsSection() {
  const [activeTool, setActiveTool] = React.useState<RelatedToolId | null>(null);

  // Quick interactive mini-calculator states
  const [rothAnnual, setRothAnnual] = React.useState(7000);
  const [rothYears, setRothYears] = React.useState(30);
  const [rothRate, setRothRate] = React.useState(7);

  const [ciPrincipal, setCiPrincipal] = React.useState(25000);
  const [ciMonthly, setCiMonthly] = React.useState(500);
  const [ciYears, setCiYears] = React.useState(20);
  const [ciRate, setCiRate] = React.useState(7);

  const [ssFraBenefit, setSsFraBenefit] = React.useState(2400);

  const [mortAmount, setMortAmount] = React.useState(350000);
  const [mortRate, setMortRate] = React.useState(6.25);
  const [mortYears, setMortYears] = React.useState(30);

  const [salaryAnnual, setSalaryAnnual] = React.useState(85000);

  React.useEffect(() => {
    if (!activeTool) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTool(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTool]);

  const computeRothTotal = () => {
    const r = rothRate / 100;
    if (r === 0) return rothAnnual * rothYears;
    return rothAnnual * ((Math.pow(1 + r, rothYears) - 1) / r);
  };

  const computeCompoundTotal = () => {
    const rm = ciRate / 100 / 12;
    const n = ciYears * 12;
    if (rm === 0) return ciPrincipal + ciMonthly * n;
    return (
      ciPrincipal * Math.pow(1 + rm, n) +
      ciMonthly * ((Math.pow(1 + rm, n) - 1) / rm)
    );
  };

  const computeMortgageMonthly = () => {
    const rm = mortRate / 100 / 12;
    const n = mortYears * 12;
    if (rm === 0) return mortAmount / Math.max(1, n);
    const f = Math.pow(1 + rm, n);
    return (mortAmount * (rm * f)) / (f - 1);
  };

  return (
    <section
      id="related-calculators"
      aria-label="Related Financial Calculators"
      className="pt-8 border-t border-slate-200"
    >
      <div className="mb-5">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Related USA Financial Calculators
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Open a quick companion estimator to model Roth IRAs, Social Security claiming ages, compound interest, housing costs, or paycheck cadence.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {RELATED_TOOLS.map((tool) => (
          <button
            key={tool.id}
            type="button"
            onClick={() => setActiveTool(tool.id)}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-emerald-600 hover:shadow-xs transition-all flex flex-col justify-between cursor-pointer"
          >
            <div>
              <h3 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {tool.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {tool.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap">
              Open Estimator
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        ))}
      </div>

      {/* Interactive Companion Estimator Modal */}
      {activeTool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Companion Financial Estimator"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setActiveTool(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {RELATED_TOOLS.find((t) => t.id === activeTool)?.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Interactive quick estimator · Runs 100% in your browser
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveTool(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeTool === 'roth-ira' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <label className="text-xs font-medium text-slate-700">
                    Annual ($)
                    <input
                      type="number"
                      min={0}
                      max={10000}
                      value={rothAnnual}
                      onChange={(e) => setRothAnnual(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Years
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={rothYears}
                      onChange={(e) =>
                        setRothYears(Math.min(50, Math.max(1, Number(e.target.value) || 1)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Return (%)
                    <input
                      type="number"
                      min={0}
                      max={15}
                      step={0.5}
                      value={rothRate}
                      onChange={(e) =>
                        setRothRate(Math.min(15, Math.max(0, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                </div>
                <div className="rounded-lg bg-[#0A1628] text-white p-4">
                  <p className="text-xs text-emerald-300">Projected Tax-Free Roth IRA Balance</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {formatCurrency(computeRothTotal())}
                  </p>
                  <p className="mt-1 text-xs text-slate-300 tabular-nums">
                    Total contributions: {formatCurrency(rothAnnual * rothYears)}
                  </p>
                </div>
              </div>
            )}

            {activeTool === 'compound-interest' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-slate-700">
                    Initial Deposit ($)
                    <input
                      type="number"
                      min={0}
                      value={ciPrincipal}
                      onChange={(e) => setCiPrincipal(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Monthly Addition ($)
                    <input
                      type="number"
                      min={0}
                      value={ciMonthly}
                      onChange={(e) => setCiMonthly(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Years
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={ciYears}
                      onChange={(e) =>
                        setCiYears(Math.min(60, Math.max(1, Number(e.target.value) || 1)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Annual Yield (%)
                    <input
                      type="number"
                      min={0}
                      max={15}
                      step={0.5}
                      value={ciRate}
                      onChange={(e) =>
                        setCiRate(Math.min(15, Math.max(0, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                </div>
                <div className="rounded-lg bg-[#0A1628] text-white p-4">
                  <p className="text-xs text-emerald-300">Future Value</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {formatCurrency(computeCompoundTotal())}
                  </p>
                  <p className="mt-1 text-xs text-slate-300 tabular-nums">
                    Total deposits: {formatCurrency(ciPrincipal + ciMonthly * ciYears * 12)}
                  </p>
                </div>
              </div>
            )}

            {activeTool === 'social-security' && (
              <div className="space-y-4">
                <label className="block text-xs font-medium text-slate-700">
                  Estimated Benefit at Full Retirement Age 67 ($/month)
                  <input
                    type="number"
                    min={0}
                    max={6000}
                    step={50}
                    value={ssFraBenefit}
                    onChange={(e) =>
                      setSsFraBenefit(Math.min(6000, Math.max(0, Number(e.target.value) || 0)))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                  />
                </label>
                <dl className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Claim Age 62 (-30%)</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {formatCurrency(ssFraBenefit * 0.7)}/mo
                    </dd>
                  </div>
                  <div className="rounded-lg border border-emerald-600 bg-emerald-50/50 p-3">
                    <dt className="text-[11px] text-emerald-800">FRA Age 67 (100%)</dt>
                    <dd className="mt-1 text-base font-bold text-emerald-900 tabular-nums">
                      {formatCurrency(ssFraBenefit)}/mo
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Delay Age 70 (+24%)</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {formatCurrency(ssFraBenefit * 1.24)}/mo
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {activeTool === 'mortgage' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <label className="text-xs font-medium text-slate-700">
                    Loan Amount ($)
                    <input
                      type="number"
                      min={0}
                      step={5000}
                      value={mortAmount}
                      onChange={(e) => setMortAmount(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Interest (%)
                    <input
                      type="number"
                      min={0}
                      max={15}
                      step={0.125}
                      value={mortRate}
                      onChange={(e) =>
                        setMortRate(Math.min(15, Math.max(0, Number(e.target.value) || 0)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                  <label className="text-xs font-medium text-slate-700">
                    Term (Years)
                    <input
                      type="number"
                      min={5}
                      max={40}
                      value={mortYears}
                      onChange={(e) =>
                        setMortYears(Math.min(40, Math.max(5, Number(e.target.value) || 30)))
                      }
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                    />
                  </label>
                </div>
                <div className="rounded-lg bg-[#0A1628] text-white p-4">
                  <p className="text-xs text-emerald-300">Estimated Principal &amp; Interest</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {formatCurrency(computeMortgageMonthly())}/mo
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Excludes property taxes, homeowners insurance, and HOA dues
                  </p>
                </div>
              </div>
            )}

            {activeTool === 'salary' && (
              <div className="space-y-4">
                <label className="block text-xs font-medium text-slate-700">
                  Annual Gross Salary ($)
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={salaryAnnual}
                    onChange={(e) => setSalaryAnnual(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 tabular-nums"
                  />
                </label>
                <dl className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Monthly Gross</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {formatCurrency(salaryAnnual / 12)}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Biweekly (26 pay periods)</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {formatCurrency(salaryAnnual / 26)}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Weekly (52 weeks)</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      {formatCurrency(salaryAnnual / 52)}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <dt className="text-[11px] text-slate-500">Hourly (2,080 hrs/yr)</dt>
                    <dd className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                      ${(salaryAnnual / 2080).toFixed(2)}/hr
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
