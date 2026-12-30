import React from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Printer,
  Share2,
} from 'lucide-react';
import type { CalculatorInputs, CalculatorResults } from '../types/calculator';
import { formatCurrency, formatPercent } from '../utils/calculatorEngine';
import { buildShareUrl } from '../utils/urlState';
import { DonutBreakdownSvg } from './DonutBreakdownSvg';
import { GrowthChartSvg } from './GrowthChartSvg';

interface ResultsDashboardProps {
  inputs: CalculatorInputs;
  results: CalculatorResults;
}

export function ResultsDashboard({ inputs, results }: ResultsDashboardProps) {
  const [copiedSummary, setCopiedSummary] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [showSchedule, setShowSchedule] = React.useState(false);

  const handleCopySummary = async () => {
    const summaryText = [
      '401(k) Retirement Projection Summary (401k Calculator USA)',
      `Age: ${inputs.currentAge} -> ${inputs.retirementAge} (${results.yearsToRetirement} years)`,
      `Account Type: ${inputs.accountType === 'roth' ? 'Roth 401(k)' : 'Traditional 401(k)'}`,
      `Projected Balance (Nominal): ${formatCurrency(results.projectedBalanceNominal)}`,
      `Projected Balance (Today's Dollars): ${formatCurrency(results.projectedBalanceReal)}`,
      `Total Employee Contributions: ${formatCurrency(results.totalEmployeeContributions)}`,
      `Total Employer Match: ${formatCurrency(results.totalEmployerContributions)}`,
      `Total Investment Growth: ${formatCurrency(results.totalInvestmentGrowth)}`,
      `Estimated Monthly Income (4% Rule, Today's $): ${formatCurrency(results.monthlyIncome4PctReal)}/mo`,
      `Estimated Monthly Income (25-Yr Annuity, Today's $): ${formatCurrency(results.monthlyIncomeAnnuity25YrReal)}/mo`,
      `Income Replacement Ratio vs Final Salary: ${formatPercent(results.incomeReplacementRatioPct)}`,
      `Share Link: ${buildShareUrl(inputs)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(buildShareUrl(inputs));
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <div className="space-y-6">
      {/* Primary Hero Projection Card */}
      <section
        aria-label="Projected Retirement Results"
        className="rounded-xl bg-[#0A1628] text-white p-6 sm:p-7 shadow-sm print-break-inside-avoid"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-emerald-300">
              Projected Balance at Age {inputs.retirementAge} ({results.yearsToRetirement} Years)
            </p>
            <p className="mt-1.5 text-3xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
              {formatCurrency(results.projectedBalanceNominal)}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Worth{' '}
              <strong className="text-emerald-300 font-semibold tabular-nums">
                {formatCurrency(results.projectedBalanceReal)}
              </strong>{' '}
              in today&apos;s purchasing power (assuming {inputs.inflationPct}% annual inflation)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  Copied Summary
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Summary
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share URL
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* 4 Key Metrics Grid */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
          <div>
            <dt className="text-xs text-slate-400">Your Contributions</dt>
            <dd className="mt-1 text-lg font-bold text-white tabular-nums">
              {formatCurrency(results.totalEmployeeContributions)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Employer Match</dt>
            <dd className="mt-1 text-lg font-bold text-teal-300 tabular-nums">
              {formatCurrency(results.totalEmployerContributions)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Investment Growth</dt>
            <dd className="mt-1 text-lg font-bold text-emerald-400 tabular-nums">
              {formatCurrency(results.totalInvestmentGrowth)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400">Final Salary at {inputs.retirementAge}</dt>
            <dd className="mt-1 text-lg font-bold text-white tabular-nums">
              {formatCurrency(results.finalSalaryNominal)}
            </dd>
          </div>
        </dl>
      </section>

      {/* Estimated Monthly Income & Replacement Ratio */}
      <section
        aria-label="Estimated Retirement Monthly Income"
        className="grid grid-cols-1 md:grid-cols-3 gap-4 print-break-inside-avoid"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Monthly Income · 4% Rule</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {formatCurrency(results.monthlyIncome4PctReal)}
            <span className="text-sm font-normal text-slate-500">/mo</span>
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            In today&apos;s dollars ({formatCurrency(results.monthlyIncome4PctNominal)}/mo nominal)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Monthly Income · 25-Year Annuity</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {formatCurrency(results.monthlyIncomeAnnuity25YrReal)}
            <span className="text-sm font-normal text-slate-500">/mo</span>
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            In today&apos;s dollars ({formatCurrency(results.monthlyIncomeAnnuity25YrNominal)}/mo nominal)
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Income Replacement Ratio</p>
          <p className="mt-1.5 text-2xl font-bold text-emerald-700 tabular-nums">
            {formatPercent(results.incomeReplacementRatioPct, 1)}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Of final pre-retirement salary via 4% rule
          </p>
        </div>
      </section>

      {/* Visuals: Growth Chart + Donut Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 print-break-inside-avoid">
        <div className="xl:col-span-2">
          <GrowthChartSvg
            schedule={results.schedule}
            startingBalance={results.startingBalance}
          />
        </div>
        <div>
          <DonutBreakdownSvg
            startingBalance={results.startingBalance}
            employeeTotal={results.totalEmployeeContributions}
            employerTotal={results.totalEmployerContributions}
            growthTotal={results.totalInvestmentGrowth}
            totalBalance={results.projectedBalanceNominal}
          />
        </div>
      </div>

      {/* Scenario Comparison Cards */}
      <section aria-label="Return Scenario Comparison" className="print-break-inside-avoid">
        <div className="mb-3">
          <h3 className="text-base font-semibold text-slate-900">
            Market Return Scenarios
          </h3>
          <p className="text-xs text-slate-500">
            Compare Conservative ({Math.max(0, inputs.annualReturnPct - 2).toFixed(2)}%), Base ({inputs.annualReturnPct.toFixed(2)}%), and Optimistic ({Math.min(15, inputs.annualReturnPct + 2).toFixed(2)}%) annual returns
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {results.scenarios.map((scen) => {
            const isBase = scen.id === 'base';
            return (
              <div
                key={scen.id}
                className={`rounded-xl border p-5 shadow-xs ${
                  isBase
                    ? 'border-emerald-600 bg-emerald-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700">{scen.label}</span>
                  <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                    {scen.annualReturnPct.toFixed(2)}% / yr
                  </span>
                </div>
                <p className="mt-2 text-xl font-bold text-slate-900 tabular-nums">
                  {formatCurrency(scen.projectedBalanceNominal)}
                </p>
                <p className="mt-1 text-xs text-slate-600 tabular-nums">
                  Today&apos;s $: <strong>{formatCurrency(scen.projectedBalanceReal)}</strong>
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  4% Rule: {formatCurrency(scen.monthlyIncome4PctReal)}/mo (real)
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What-If Contribution Rate Table */}
      <section
        aria-label="Contribution Rate What-If Comparison"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs print-break-inside-avoid"
      >
        <div className="mb-4">
          <h3 className="text-base font-semibold text-slate-900">
            What-If Contribution Rate Comparison
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            See how raising your contribution rate from 3% to 20% impacts your retirement balance and monthly income
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Rate</th>
                <th className="py-2.5 px-3 text-right">Yr 1 Employee</th>
                <th className="py-2.5 px-3 text-right">Yr 1 Match</th>
                <th className="py-2.5 px-3 text-right">Balance (Nominal)</th>
                <th className="py-2.5 px-3 text-right">Today&apos;s $</th>
                <th className="py-2.5 pl-3 text-right">4% Monthly (Real)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {results.whatIfRows.map((row) => (
                <tr
                  key={row.ratePct}
                  className={
                    row.isCurrentRate
                      ? 'bg-emerald-50/70 font-semibold text-slate-950'
                      : 'hover:bg-slate-50 text-slate-700'
                  }
                >
                  <td className="py-2.5 pr-4 whitespace-nowrap">
                    {row.ratePct}%
                    {row.isCurrentRate && (
                      <span className="ml-2 text-[11px] font-medium text-emerald-700">
                        (Current)
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-right">{formatCurrency(row.firstYearEmployeeDollars)}</td>
                  <td className="py-2.5 px-3 text-right text-teal-700">
                    {formatCurrency(row.firstYearEmployerDollars)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-semibold text-slate-900">
                    {formatCurrency(row.projectedBalanceNominal)}
                  </td>
                  <td className="py-2.5 px-3 text-right">{formatCurrency(row.projectedBalanceReal)}</td>
                  <td className="py-2.5 pl-3 text-right text-emerald-700 font-semibold">
                    {formatCurrency(row.monthlyIncome4PctReal)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Collapsible Year-by-Year Schedule Table */}
      <section
        aria-label="Year-by-Year 401(k) Growth Schedule"
        className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden"
      >
        <button
          type="button"
          onClick={() => setShowSchedule((prev) => !prev)}
          aria-expanded={showSchedule}
          className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Year-by-Year Growth Schedule ({results.schedule.length} Years)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Inspect annual salary, contributions, employer match, investment growth, and ending balance by age
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
            {showSchedule ? (
              <>
                Hide Table <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Show Table <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </span>
        </button>

        {showSchedule && (
          <div className="border-t border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-2.5 pl-5 pr-3">Age</th>
                  <th className="py-2.5 px-3 text-right">Salary</th>
                  <th className="py-2.5 px-3 text-right">Employee</th>
                  <th className="py-2.5 px-3 text-right">Employer</th>
                  <th className="py-2.5 px-3 text-right">Growth</th>
                  <th className="py-2.5 px-3 text-right">Balance (Nominal)</th>
                  <th className="py-2.5 pl-3 pr-5 text-right">Today&apos;s $</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {results.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50 text-slate-700">
                    <td className="py-2 pl-5 pr-3 font-medium text-slate-900 whitespace-nowrap">
                      {row.age}{' '}
                      <span className="text-[11px] font-normal text-slate-400">
                        (Yr {row.year})
                      </span>
                    </td>
                    <td className="py-2 px-3 text-right">{formatCurrency(row.salary)}</td>
                    <td className="py-2 px-3 text-right">
                      {formatCurrency(row.employeeContribution)}
                    </td>
                    <td className="py-2 px-3 text-right text-teal-700">
                      {formatCurrency(row.employerContribution)}
                    </td>
                    <td className="py-2 px-3 text-right text-emerald-700">
                      {formatCurrency(row.investmentGrowth)}
                    </td>
                    <td className="py-2 px-3 text-right font-semibold text-slate-900">
                      {formatCurrency(row.endingBalanceNominal)}
                    </td>
                    <td className="py-2 pl-3 pr-5 text-right text-slate-600">
                      {formatCurrency(row.endingBalanceReal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
