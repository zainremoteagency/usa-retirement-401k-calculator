import React from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import type { CalculatorInputs, IrsWarningStatus } from '../types/calculator';
import { IRS_2026_LIMITS, formatCurrency } from '../utils/calculatorEngine';

interface IrsLimitsCardProps {
  inputs: CalculatorInputs;
  irsStatus: IrsWarningStatus;
  onToggleCap: (applyCap: boolean) => void;
}

export function IrsLimitsCard({ inputs, irsStatus, onToggleCap }: IrsLimitsCardProps) {
  const hasWarning = irsStatus.exceedsEmployeeLimit || irsStatus.exceedsOverallLimit;

  return (
    <section
      id="irs-limits"
      aria-label="IRS 401(k) Contribution Limits"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Info className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>2026 IRS Contribution Limits</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            IRS limits are indexed annually for inflation.{' '}
            <a
              href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contributions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
            >
              Verify current IRS limits at irs.gov
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      {/* Soft warning or confirmation banner (never color alone) */}
      {hasWarning ? (
        <div
          role="status"
          className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2.5"
        >
          <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 leading-relaxed">
            <p className="font-semibold">
              Warning: Projected Year 1 Contribution Exceeds 2026 IRS Limit
            </p>
            {irsStatus.exceedsEmployeeLimit && (
              <p>
                Your planned Year 1 employee deferral of{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.year1EmployeeContribution)}
                </span>{' '}
                exceeds the 2026 age-{inputs.currentAge} employee limit of{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.currentAgeEmployeeLimit)}
                </span>{' '}
                by{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.employeeOverage)}
                </span>
                . Most payroll providers stop elective deferrals once you reach the annual cap.
              </p>
            )}
            {irsStatus.exceedsOverallLimit && (
              <p>
                Combined employee + employer contributions of{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.year1TotalContribution)}
                </span>{' '}
                exceed the 2026 overall defined-contribution cap of{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.currentAgeOverallLimit)}
                </span>{' '}
                by{' '}
                <span className="font-semibold tabular-nums">
                  {formatCurrency(irsStatus.overallOverage)}
                </span>
                .
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold">Within 2026 IRS limits:</span> Your Year 1 employee deferral (
            <span className="font-semibold tabular-nums">
              {formatCurrency(irsStatus.year1EmployeeContribution)}
            </span>
            ) is within the{' '}
            <span className="font-semibold tabular-nums">
              {formatCurrency(irsStatus.currentAgeEmployeeLimit)}
            </span>{' '}
            limit for age {inputs.currentAge}.
          </p>
        </div>
      )}

      {/* Reference grid */}
      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        <div className="rounded-lg bg-slate-50 px-3 py-2.5 border border-slate-100">
          <dt className="text-[11px] font-medium text-slate-500">Under Age 50</dt>
          <dd className="text-sm font-bold text-slate-900 tabular-nums mt-0.5">
            {formatCurrency(IRS_2026_LIMITS.baseEmployeeDeferral)}
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2.5 border border-slate-100">
          <dt className="text-[11px] font-medium text-slate-500">Catch-Up (Age 50+)</dt>
          <dd className="text-sm font-bold text-slate-900 tabular-nums mt-0.5">
            +{formatCurrency(IRS_2026_LIMITS.standardCatchUp50Plus)}
            <span className="block text-[11px] font-normal text-slate-500">
              {formatCurrency(IRS_2026_LIMITS.baseEmployeeDeferral + IRS_2026_LIMITS.standardCatchUp50Plus)} total
            </span>
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2.5 border border-slate-100">
          <dt className="text-[11px] font-medium text-slate-500">Ages 60–63 Catch-Up</dt>
          <dd className="text-sm font-bold text-slate-900 tabular-nums mt-0.5">
            +{formatCurrency(IRS_2026_LIMITS.enhancedCatchUp60To63)}
            <span className="block text-[11px] font-normal text-slate-500">
              {formatCurrency(IRS_2026_LIMITS.baseEmployeeDeferral + IRS_2026_LIMITS.enhancedCatchUp60To63)} total
            </span>
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2.5 border border-slate-100">
          <dt className="text-[11px] font-medium text-slate-500">Overall DC Cap</dt>
          <dd className="text-sm font-bold text-slate-900 tabular-nums mt-0.5">
            {formatCurrency(IRS_2026_LIMITS.overallDefinedContribution)}
          </dd>
        </div>
      </dl>

      {/* Optional cap enforcement toggle */}
      <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={inputs.applyIrsCap}
          onChange={(e) => onToggleCap(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 cursor-pointer"
        />
        <span className="text-xs text-slate-600 leading-relaxed">
          Cap projected annual deferrals at 2026 IRS limits (automatically unlocks age 50+ and ages 60–63 catch-up limits as you age).
        </span>
      </label>
    </section>
  );
}
