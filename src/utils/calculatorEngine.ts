import type {
  CalculatorInputs,
  CalculatorResults,
  IrsWarningStatus,
  ScenarioResult,
  WhatIfRow,
  YearScheduleRow,
} from '../types/calculator';

/**
 * 2026 IRS Contribution Limits (indexed annually for inflation — verify current IRS limits at irs.gov)
 */
export const IRS_2026_LIMITS = {
  baseEmployeeDeferral: 24500,
  standardCatchUp50Plus: 8000,
  enhancedCatchUp60To63: 11250,
  overallDefinedContribution: 72000,
} as const;

export const DEFAULT_INPUTS: CalculatorInputs = {
  currentAge: 32,
  retirementAge: 65,
  currentBalance: 45000,
  annualSalary: 85000,
  employeeContribPct: 10,
  employerMatchPct: 100,
  employerMatchCapPct: 4,
  salaryGrowthPct: 3,
  annualReturnPct: 7,
  inflationPct: 2.5,
  annualEscalationPct: 0,
  accountType: 'traditional',
  applyIrsCap: false,
};

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function sanitizeInputs(raw: CalculatorInputs): CalculatorInputs {
  const currentAge = Math.round(clampNumber(raw.currentAge, 18, 79));
  const retirementAge = Math.round(clampNumber(raw.retirementAge, currentAge + 1, 85));

  return {
    currentAge,
    retirementAge,
    currentBalance: clampNumber(raw.currentBalance, 0, 50_000_000),
    annualSalary: clampNumber(raw.annualSalary, 0, 5_000_000),
    employeeContribPct: clampNumber(raw.employeeContribPct, 0, 100),
    employerMatchPct: clampNumber(raw.employerMatchPct, 0, 200),
    employerMatchCapPct: clampNumber(raw.employerMatchCapPct, 0, 25),
    salaryGrowthPct: clampNumber(raw.salaryGrowthPct, 0, 15),
    annualReturnPct: clampNumber(raw.annualReturnPct, 0, 15),
    inflationPct: clampNumber(raw.inflationPct, 0, 10),
    annualEscalationPct: clampNumber(raw.annualEscalationPct, 0, 5),
    accountType: raw.accountType === 'roth' ? 'roth' : 'traditional',
    applyIrsCap: Boolean(raw.applyIrsCap),
  };
}

export function getIrsLimitsForAge(age: number): {
  catchUp: number;
  employeeLimit: number;
  overallLimit: number;
} {
  let catchUp = 0;
  if (age >= 60 && age <= 63) {
    catchUp = IRS_2026_LIMITS.enhancedCatchUp60To63;
  } else if (age >= 50) {
    catchUp = IRS_2026_LIMITS.standardCatchUp50Plus;
  }
  return {
    catchUp,
    employeeLimit: IRS_2026_LIMITS.baseEmployeeDeferral + catchUp,
    overallLimit: IRS_2026_LIMITS.overallDefinedContribution + catchUp,
  };
}

function calculateMonthlyAnnuityPayment(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0) return 0;
  const totalMonths = years * 12;
  const monthlyRate = annualRatePct / 100 / 12;
  if (monthlyRate <= 0) {
    return principal / totalMonths;
  }
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function runCoreProjection(inputs: CalculatorInputs): {
  schedule: YearScheduleRow[];
  projectedBalanceNominal: number;
  projectedBalanceReal: number;
  totalEmployeeContributions: number;
  totalEmployerContributions: number;
  totalInvestmentGrowth: number;
  finalSalaryNominal: number;
  finalSalaryReal: number;
} {
  const years = Math.max(1, inputs.retirementAge - inputs.currentAge);
  const annualRate = inputs.annualReturnPct / 100;
  const monthlyRate = Math.pow(1 + annualRate, 1 / 12) - 1;
  const inflationRate = inputs.inflationPct / 100;

  let balance = inputs.currentBalance;
  let cumulativeEmployee = 0;
  let cumulativeEmployer = 0;
  let cumulativeGrowth = 0;

  const schedule: YearScheduleRow[] = [];

  for (let y = 1; y <= years; y++) {
    const ageAtStart = inputs.currentAge + (y - 1);
    const ageAtEnd = inputs.currentAge + y;
    const salary = inputs.annualSalary * Math.pow(1 + inputs.salaryGrowthPct / 100, y - 1);
    const contribRatePct = Math.min(100, inputs.employeeContribPct + (y - 1) * inputs.annualEscalationPct);

    const limits = getIrsLimitsForAge(ageAtStart);
    const rawEmployeeContrib = salary * (contribRatePct / 100);
    const exceededIrsLimit = rawEmployeeContrib > limits.employeeLimit;

    const employeeContribution = inputs.applyIrsCap
      ? Math.min(rawEmployeeContrib, limits.employeeLimit)
      : rawEmployeeContrib;

    const effectiveEmpPct = salary > 0 ? (employeeContribution / salary) * 100 : 0;
    const matchedSalaryPct = Math.min(effectiveEmpPct, inputs.employerMatchCapPct);
    const rawEmployerContrib = salary * (matchedSalaryPct / 100) * (inputs.employerMatchPct / 100);

    const employerContribution = inputs.applyIrsCap
      ? Math.min(rawEmployerContrib, Math.max(0, limits.overallLimit - employeeContribution))
      : rawEmployerContrib;

    const monthlyDeposit = (employeeContribution + employerContribution) / 12;
    const startOfYearBalance = balance;

    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + monthlyRate) + monthlyDeposit;
    }

    const yearGrowth = balance - startOfYearBalance - employeeContribution - employerContribution;

    cumulativeEmployee += employeeContribution;
    cumulativeEmployer += employerContribution;
    cumulativeGrowth += yearGrowth;

    const inflationDiscount = Math.pow(1 + inflationRate, y);
    const endingBalanceReal = balance / inflationDiscount;

    schedule.push({
      year: y,
      age: ageAtEnd,
      salary,
      employeeContribRatePct: effectiveEmpPct,
      employeeContribution,
      employerContribution,
      investmentGrowth: yearGrowth,
      endingBalanceNominal: balance,
      endingBalanceReal,
      cumulativeEmployee,
      cumulativeEmployer,
      cumulativeGrowth,
      irsEmployeeLimit: limits.employeeLimit,
      exceededIrsLimit,
    });
  }

  const lastRow = schedule[schedule.length - 1];
  const totalDiscount = Math.pow(1 + inflationRate, years);
  const finalSalaryNominal =
    inputs.annualSalary * Math.pow(1 + inputs.salaryGrowthPct / 100, Math.max(0, years - 1));

  return {
    schedule,
    projectedBalanceNominal: lastRow.endingBalanceNominal,
    projectedBalanceReal: lastRow.endingBalanceReal,
    totalEmployeeContributions: cumulativeEmployee,
    totalEmployerContributions: cumulativeEmployer,
    totalInvestmentGrowth: cumulativeGrowth,
    finalSalaryNominal,
    finalSalaryReal: finalSalaryNominal / totalDiscount,
  };
}

export function calculate401k(rawInputs: CalculatorInputs): CalculatorResults {
  const inputs = sanitizeInputs(rawInputs);
  const yearsToRetirement = inputs.retirementAge - inputs.currentAge;
  const base = runCoreProjection(inputs);

  // 4% rule monthly income
  const monthlyIncome4PctNominal = (base.projectedBalanceNominal * 0.04) / 12;
  const monthlyIncome4PctReal = (base.projectedBalanceReal * 0.04) / 12;

  // 25-year annuity monthly income (assuming conservative 5.0% nominal / 2.5% real drawdown yield)
  const monthlyIncomeAnnuity25YrNominal = calculateMonthlyAnnuityPayment(
    base.projectedBalanceNominal,
    5.0,
    25
  );
  const monthlyIncomeAnnuity25YrReal = calculateMonthlyAnnuityPayment(
    base.projectedBalanceReal,
    2.5,
    25
  );

  // Income replacement ratio vs final salary (using 4% rule annual income vs final salary)
  const incomeReplacementRatioPct =
    base.finalSalaryNominal > 0
      ? ((monthlyIncome4PctNominal * 12) / base.finalSalaryNominal) * 100
      : 0;

  // Scenario Comparison: Conservative (-2%), Base, Optimistic (+2%)
  const scenarioConfigs: Array<{ id: ScenarioResult['id']; label: string; delta: number }> = [
    { id: 'conservative', label: 'Conservative', delta: -2 },
    { id: 'base', label: 'Base Case', delta: 0 },
    { id: 'optimistic', label: 'Optimistic', delta: 2 },
  ];

  const scenarios: ScenarioResult[] = scenarioConfigs.map((cfg) => {
    const rate = clampNumber(inputs.annualReturnPct + cfg.delta, 0, 15);
    const proj =
      cfg.delta === 0
        ? base
        : runCoreProjection({
            ...inputs,
            annualReturnPct: rate,
          });
    return {
      id: cfg.id,
      label: cfg.label,
      annualReturnPct: rate,
      projectedBalanceNominal: proj.projectedBalanceNominal,
      projectedBalanceReal: proj.projectedBalanceReal,
      monthlyIncome4PctNominal: (proj.projectedBalanceNominal * 0.04) / 12,
      monthlyIncome4PctReal: (proj.projectedBalanceReal * 0.04) / 12,
    };
  });

  // What-If Table for contribution rates: 3%, 6%, 10%, 15%, 20%
  const whatIfRates = [3, 6, 10, 15, 20];
  const currentLimits = getIrsLimitsForAge(inputs.currentAge);

  const whatIfRows: WhatIfRow[] = whatIfRates.map((ratePct) => {
    const proj = runCoreProjection({
      ...inputs,
      employeeContribPct: ratePct,
    });
    const rawYear1Emp = inputs.annualSalary * (ratePct / 100);
    const year1Emp = inputs.applyIrsCap
      ? Math.min(rawYear1Emp, currentLimits.employeeLimit)
      : rawYear1Emp;
    const effPct = inputs.annualSalary > 0 ? (year1Emp / inputs.annualSalary) * 100 : 0;
    const matchedPct = Math.min(effPct, inputs.employerMatchCapPct);
    const rawYear1Empr =
      inputs.annualSalary * (matchedPct / 100) * (inputs.employerMatchPct / 100);
    const year1Empr = inputs.applyIrsCap
      ? Math.min(rawYear1Empr, Math.max(0, currentLimits.overallLimit - year1Emp))
      : rawYear1Empr;

    return {
      ratePct,
      firstYearEmployeeDollars: year1Emp,
      firstYearEmployerDollars: year1Empr,
      projectedBalanceNominal: proj.projectedBalanceNominal,
      projectedBalanceReal: proj.projectedBalanceReal,
      monthlyIncome4PctReal: (proj.projectedBalanceReal * 0.04) / 12,
      isCurrentRate: Math.abs(inputs.employeeContribPct - ratePct) < 0.05,
    };
  });

  // Year 1 IRS status check
  const year1RawEmp = inputs.annualSalary * (inputs.employeeContribPct / 100);
  const year1MatchedPct = Math.min(inputs.employeeContribPct, inputs.employerMatchCapPct);
  const year1RawEmpr =
    inputs.annualSalary * (year1MatchedPct / 100) * (inputs.employerMatchPct / 100);
  const year1Total = year1RawEmp + year1RawEmpr;

  const irsStatus: IrsWarningStatus = {
    currentAgeEmployeeLimit: currentLimits.employeeLimit,
    currentAgeCatchUp: currentLimits.catchUp,
    currentAgeOverallLimit: currentLimits.overallLimit,
    year1EmployeeContribution: year1RawEmp,
    year1TotalContribution: year1Total,
    exceedsEmployeeLimit: year1RawEmp > currentLimits.employeeLimit,
    exceedsOverallLimit: year1Total > currentLimits.overallLimit,
    employeeOverage: Math.max(0, year1RawEmp - currentLimits.employeeLimit),
    overallOverage: Math.max(0, year1Total - currentLimits.overallLimit),
  };

  return {
    yearsToRetirement,
    projectedBalanceNominal: base.projectedBalanceNominal,
    projectedBalanceReal: base.projectedBalanceReal,
    totalEmployeeContributions: base.totalEmployeeContributions,
    totalEmployerContributions: base.totalEmployerContributions,
    totalInvestmentGrowth: base.totalInvestmentGrowth,
    startingBalance: inputs.currentBalance,
    finalSalaryNominal: base.finalSalaryNominal,
    finalSalaryReal: base.finalSalaryReal,
    monthlyIncome4PctNominal,
    monthlyIncome4PctReal,
    monthlyIncomeAnnuity25YrNominal,
    monthlyIncomeAnnuity25YrReal,
    incomeReplacementRatioPct,
    schedule: base.schedule,
    scenarios,
    whatIfRows,
    irsStatus,
  };
}

export function formatCurrency(amount: number, compact = false): string {
  if (!Number.isFinite(amount)) return '$0';
  if (compact && Math.abs(amount) >= 1_000_000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '0%';
  return `${value.toFixed(decimals)}%`;
}
