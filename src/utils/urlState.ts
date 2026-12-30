import type { CalculatorInputs } from '../types/calculator';
import { DEFAULT_INPUTS, sanitizeInputs } from './calculatorEngine';

const PARAM_MAP: Record<keyof CalculatorInputs, string> = {
  currentAge: 'age',
  retirementAge: 'ret',
  currentBalance: 'bal',
  annualSalary: 'sal',
  employeeContribPct: 'ec',
  employerMatchPct: 'em',
  employerMatchCapPct: 'emc',
  salaryGrowthPct: 'sg',
  annualReturnPct: 'ar',
  inflationPct: 'inf',
  annualEscalationPct: 'esc',
  accountType: 'type',
  applyIrsCap: 'cap',
};

export function parseInputsFromUrl(): CalculatorInputs {
  if (typeof window === 'undefined') return DEFAULT_INPUTS;
  const params = new URLSearchParams(window.location.search);
  if (params.toString() === '') return DEFAULT_INPUTS;

  const numOr = (key: string, fallback: number): number => {
    const raw = params.get(key);
    if (raw === null || raw.trim() === '') return fallback;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const rawType = params.get(PARAM_MAP.accountType);
  const rawCap = params.get(PARAM_MAP.applyIrsCap);

  return sanitizeInputs({
    currentAge: numOr(PARAM_MAP.currentAge, DEFAULT_INPUTS.currentAge),
    retirementAge: numOr(PARAM_MAP.retirementAge, DEFAULT_INPUTS.retirementAge),
    currentBalance: numOr(PARAM_MAP.currentBalance, DEFAULT_INPUTS.currentBalance),
    annualSalary: numOr(PARAM_MAP.annualSalary, DEFAULT_INPUTS.annualSalary),
    employeeContribPct: numOr(PARAM_MAP.employeeContribPct, DEFAULT_INPUTS.employeeContribPct),
    employerMatchPct: numOr(PARAM_MAP.employerMatchPct, DEFAULT_INPUTS.employerMatchPct),
    employerMatchCapPct: numOr(PARAM_MAP.employerMatchCapPct, DEFAULT_INPUTS.employerMatchCapPct),
    salaryGrowthPct: numOr(PARAM_MAP.salaryGrowthPct, DEFAULT_INPUTS.salaryGrowthPct),
    annualReturnPct: numOr(PARAM_MAP.annualReturnPct, DEFAULT_INPUTS.annualReturnPct),
    inflationPct: numOr(PARAM_MAP.inflationPct, DEFAULT_INPUTS.inflationPct),
    annualEscalationPct: numOr(PARAM_MAP.annualEscalationPct, DEFAULT_INPUTS.annualEscalationPct),
    accountType: rawType === 'roth' ? 'roth' : 'traditional',
    applyIrsCap: rawCap === '1' || rawCap === 'true',
  });
}

export function buildShareUrl(inputs: CalculatorInputs): string {
  const clean = sanitizeInputs(inputs);
  const params = new URLSearchParams();
  params.set(PARAM_MAP.currentAge, String(clean.currentAge));
  params.set(PARAM_MAP.retirementAge, String(clean.retirementAge));
  params.set(PARAM_MAP.currentBalance, String(Math.round(clean.currentBalance)));
  params.set(PARAM_MAP.annualSalary, String(Math.round(clean.annualSalary)));
  params.set(PARAM_MAP.employeeContribPct, String(clean.employeeContribPct));
  params.set(PARAM_MAP.employerMatchPct, String(clean.employerMatchPct));
  params.set(PARAM_MAP.employerMatchCapPct, String(clean.employerMatchCapPct));
  params.set(PARAM_MAP.salaryGrowthPct, String(clean.salaryGrowthPct));
  params.set(PARAM_MAP.annualReturnPct, String(clean.annualReturnPct));
  params.set(PARAM_MAP.inflationPct, String(clean.inflationPct));
  params.set(PARAM_MAP.annualEscalationPct, String(clean.annualEscalationPct));
  params.set(PARAM_MAP.accountType, clean.accountType);
  if (clean.applyIrsCap) {
    params.set(PARAM_MAP.applyIrsCap, '1');
  }

  const base =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://usa-retirement-401k-calculator.zainwebsites.workers.dev/';
  return `${base}?${params.toString()}`;
}

export function syncInputsToUrl(inputs: CalculatorInputs): void {
  if (typeof window === 'undefined') return;
  const clean = sanitizeInputs(inputs);
  const params = new URLSearchParams();
  params.set(PARAM_MAP.currentAge, String(clean.currentAge));
  params.set(PARAM_MAP.retirementAge, String(clean.retirementAge));
  params.set(PARAM_MAP.currentBalance, String(Math.round(clean.currentBalance)));
  params.set(PARAM_MAP.annualSalary, String(Math.round(clean.annualSalary)));
  params.set(PARAM_MAP.employeeContribPct, String(clean.employeeContribPct));
  params.set(PARAM_MAP.employerMatchPct, String(clean.employerMatchPct));
  params.set(PARAM_MAP.employerMatchCapPct, String(clean.employerMatchCapPct));
  params.set(PARAM_MAP.salaryGrowthPct, String(clean.salaryGrowthPct));
  params.set(PARAM_MAP.annualReturnPct, String(clean.annualReturnPct));
  params.set(PARAM_MAP.inflationPct, String(clean.inflationPct));
  params.set(PARAM_MAP.annualEscalationPct, String(clean.annualEscalationPct));
  params.set(PARAM_MAP.accountType, clean.accountType);
  if (clean.applyIrsCap) {
    params.set(PARAM_MAP.applyIrsCap, '1');
  }
  const hash = window.location.hash || '';
  const nextUrl = `${window.location.pathname}?${params.toString()}${hash}`;
  window.history.replaceState(null, '', nextUrl);
}
