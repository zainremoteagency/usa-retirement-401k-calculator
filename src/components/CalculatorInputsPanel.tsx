import React from 'react';
import { RotateCcw } from 'lucide-react';
import type { AccountType, CalculatorInputs } from '../types/calculator';
import { clampNumber, formatCurrency } from '../utils/calculatorEngine';

interface CalculatorInputsPanelProps {
  inputs: CalculatorInputs;
  onChange: (next: CalculatorInputs) => void;
  onReset: () => void;
}

interface NumericFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  helperText?: string;
  onCommit: (val: number) => void;
}

function NumericField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  helperText,
  onCommit,
}: NumericFieldProps) {
  const [draft, setDraft] = React.useState<string>(String(value));
  const [isFocused, setIsFocused] = React.useState(false);

  React.useEffect(() => {
    if (!isFocused) {
      setDraft(String(value));
    }
  }, [value, isFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setDraft(raw);
    const parsed = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      onCommit(clampNumber(parsed, min, max));
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    const parsed = Number(draft);
    const safe = draft.trim() === '' || !Number.isFinite(parsed) ? min : clampNumber(parsed, min, max);
    onCommit(safe);
    setDraft(String(safe));
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
        </label>
        {helperText && <span className="text-xs text-slate-500 tabular-nums">{helperText}</span>}
      </div>
      <div className="relative flex items-center">
        {prefix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-sm font-medium text-slate-500"
          >
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={isFocused ? draft : String(value)}
          onFocus={() => {
            setIsFocused(true);
            setDraft(String(value));
          }}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-900 tabular-nums transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 ${
            prefix ? 'pl-7' : 'pl-3'
          } ${suffix ? 'pr-8' : 'pr-3'}`}
        />
        {suffix && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 text-sm font-medium text-slate-500"
          >
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function CalculatorInputsPanel({
  inputs,
  onChange,
  onReset,
}: CalculatorInputsPanelProps) {
  const update = <K extends keyof CalculatorInputs>(key: K, val: CalculatorInputs[K]) => {
    const next = { ...inputs, [key]: val };
    if (key === 'currentAge') {
      const safeAge = Math.round(clampNumber(Number(val), 18, 79));
      next.currentAge = safeAge;
      if (next.retirementAge <= safeAge) {
        next.retirementAge = Math.min(85, safeAge + 1);
      }
    } else if (key === 'retirementAge') {
      const safeRet = Math.round(clampNumber(Number(val), inputs.currentAge + 1, 85));
      next.retirementAge = safeRet;
    }
    onChange(next);
  };

  const year1EmployeeDollars = inputs.annualSalary * (inputs.employeeContribPct / 100);
  const year1MatchedPct = Math.min(inputs.employeeContribPct, inputs.employerMatchCapPct);
  const year1EmployerDollars =
    inputs.annualSalary * (year1MatchedPct / 100) * (inputs.employerMatchPct / 100);

  return (
    <section
      aria-label="401(k) Calculator Inputs"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Your Retirement Inputs</h2>
          <p className="text-xs text-slate-500 mt-0.5">Results update automatically as you adjust any figure.</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Group 1: Age, Salary & Current Balance */}
      <div className="py-5 space-y-4 border-b border-slate-100">
        <h3 className="text-xs font-semibold tracking-wide text-slate-500">
          Profile &amp; Current Savings
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <NumericField
            id="input-current-age"
            label="Current Age"
            value={inputs.currentAge}
            min={18}
            max={79}
            step={1}
            suffix="yrs"
            onCommit={(v) => update('currentAge', v)}
          />
          <NumericField
            id="input-retirement-age"
            label="Retirement Age"
            value={inputs.retirementAge}
            min={inputs.currentAge + 1}
            max={85}
            step={1}
            suffix="yrs"
            helperText={`>${inputs.currentAge}`}
            onCommit={(v) => update('retirementAge', v)}
          />
        </div>

        <NumericField
          id="input-current-balance"
          label="Current 401(k) Balance"
          value={inputs.currentBalance}
          min={0}
          max={50000000}
          step={1000}
          prefix="$"
          onCommit={(v) => update('currentBalance', v)}
        />

        <NumericField
          id="input-annual-salary"
          label="Annual Gross Salary"
          value={inputs.annualSalary}
          min={0}
          max={5000000}
          step={1000}
          prefix="$"
          onCommit={(v) => update('annualSalary', v)}
        />
      </div>

      {/* Group 2: Contributions & Employer Match */}
      <div className="py-5 space-y-4 border-b border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold tracking-wide text-slate-500">
            Contributions &amp; Employer Match
          </h3>
          <span className="text-xs font-medium text-emerald-700 tabular-nums">
            {formatCurrency(year1EmployeeDollars + year1EmployerDollars)}/yr total
          </span>
        </div>

        {/* Employee contribution % with synced slider + number input */}
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <label htmlFor="input-employee-pct" className="text-sm font-medium text-slate-800">
              Your Contribution
            </label>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {formatCurrency(year1EmployeeDollars)} / yr
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              aria-label="Your contribution percentage slider"
              type="range"
              min={0}
              max={50}
              step={0.5}
              value={Math.min(50, inputs.employeeContribPct)}
              onChange={(e) => update('employeeContribPct', Number(e.target.value))}
              className="fintech-slider flex-1"
            />
            <div className="relative w-24 shrink-0">
              <input
                id="input-employee-pct"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step={0.5}
                value={inputs.employeeContribPct}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (Number.isFinite(val)) {
                    update('employeeContribPct', clampNumber(val, 0, 100));
                  }
                }}
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-2.5 pr-7 text-sm font-semibold text-slate-900 tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500"
              >
                %
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <NumericField
            id="input-employer-match"
            label="Employer Match"
            value={inputs.employerMatchPct}
            min={0}
            max={200}
            step={5}
            suffix="%"
            helperText="of yours"
            onCommit={(v) => update('employerMatchPct', v)}
          />
          <NumericField
            id="input-employer-cap"
            label="Match Cap"
            value={inputs.employerMatchCapPct}
            min={0}
            max={25}
            step={0.5}
            suffix="%"
            helperText="of salary"
            onCommit={(v) => update('employerMatchCapPct', v)}
          />
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          Employer adds <span className="font-semibold text-slate-700 tabular-nums">{formatCurrency(year1EmployerDollars)}</span> in Year 1
          ({inputs.employerMatchPct}% match up to {inputs.employerMatchCapPct}% of salary).
          {inputs.employeeContribPct < inputs.employerMatchCapPct && inputs.employerMatchPct > 0 && (
            <span className="text-amber-700 font-medium">
              {' '}Raise contribution to {inputs.employerMatchCapPct}% to capture the full match.
            </span>
          )}
        </p>

        <NumericField
          id="input-escalation"
          label="Annual Contribution Increase"
          value={inputs.annualEscalationPct}
          min={0}
          max={5}
          step={0.5}
          suffix="%/yr"
          helperText="Auto-escalation"
          onCommit={(v) => update('annualEscalationPct', v)}
        />
      </div>

      {/* Group 3: Growth, Inflation & Tax Type */}
      <div className="pt-5 space-y-4">
        <h3 className="text-xs font-semibold tracking-wide text-slate-500">
          Growth, Inflation &amp; Tax Account
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumericField
            id="input-salary-growth"
            label="Salary Growth"
            value={inputs.salaryGrowthPct}
            min={0}
            max={15}
            step={0.5}
            suffix="%"
            onCommit={(v) => update('salaryGrowthPct', v)}
          />
          <NumericField
            id="input-annual-return"
            label="Annual Return"
            value={inputs.annualReturnPct}
            min={0}
            max={15}
            step={0.25}
            suffix="%"
            onCommit={(v) => update('annualReturnPct', v)}
          />
          <NumericField
            id="input-inflation"
            label="Inflation Rate"
            value={inputs.inflationPct}
            min={0}
            max={10}
            step={0.25}
            suffix="%"
            onCommit={(v) => update('inflationPct', v)}
          />
        </div>

        {/* Roth vs Traditional Segmented Toggle */}
        <div>
          <span className="block text-sm font-medium text-slate-800 mb-2">
            401(k) Tax Treatment
          </span>
          <div
            role="group"
            aria-label="401(k) tax treatment"
            className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
          >
            {(['traditional', 'roth'] as AccountType[]).map((mode) => {
              const active = inputs.accountType === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => update('accountType', mode)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0A1628] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode === 'traditional' ? 'Traditional (Pre-Tax)' : 'Roth (After-Tax)'}
                </button>
              );
            })}
          </div>
          <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 leading-relaxed">
            {inputs.accountType === 'traditional' ? (
              <>
                <strong className="text-slate-900">Traditional 401(k):</strong> Contributions lower your taxable income today (at a 22% marginal rate, {formatCurrency(year1EmployeeDollars)} saves ~<span className="font-semibold text-emerald-700 tabular-nums">{formatCurrency(year1EmployeeDollars * 0.22)}</span> in Year 1 federal tax). Withdrawals in retirement are taxed as ordinary income.
              </>
            ) : (
              <>
                <strong className="text-slate-900">Roth 401(k):</strong> Contributions are made with after-tax pay (no upfront tax deduction today), but your contributions and investment growth can be withdrawn 100% federal tax-free in retirement. Employer matches are typically held in a pre-tax bucket unless your plan offers Roth match.
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
