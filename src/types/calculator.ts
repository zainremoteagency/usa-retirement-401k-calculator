export type AccountType = 'traditional' | 'roth';

export interface CalculatorInputs {
  currentAge: number;
  retirementAge: number;
  currentBalance: number;
  annualSalary: number;
  employeeContribPct: number;
  employerMatchPct: number;
  employerMatchCapPct: number;
  salaryGrowthPct: number;
  annualReturnPct: number;
  inflationPct: number;
  annualEscalationPct: number;
  accountType: AccountType;
  applyIrsCap: boolean;
}

export interface YearScheduleRow {
  year: number;
  age: number;
  salary: number;
  employeeContribRatePct: number;
  employeeContribution: number;
  employerContribution: number;
  investmentGrowth: number;
  endingBalanceNominal: number;
  endingBalanceReal: number;
  cumulativeEmployee: number;
  cumulativeEmployer: number;
  cumulativeGrowth: number;
  irsEmployeeLimit: number;
  exceededIrsLimit: boolean;
}

export interface ScenarioResult {
  id: 'conservative' | 'base' | 'optimistic';
  label: string;
  annualReturnPct: number;
  projectedBalanceNominal: number;
  projectedBalanceReal: number;
  monthlyIncome4PctNominal: number;
  monthlyIncome4PctReal: number;
}

export interface WhatIfRow {
  ratePct: number;
  firstYearEmployeeDollars: number;
  firstYearEmployerDollars: number;
  projectedBalanceNominal: number;
  projectedBalanceReal: number;
  monthlyIncome4PctReal: number;
  isCurrentRate: boolean;
}

export interface IrsWarningStatus {
  currentAgeEmployeeLimit: number;
  currentAgeCatchUp: number;
  currentAgeOverallLimit: number;
  year1EmployeeContribution: number;
  year1TotalContribution: number;
  exceedsEmployeeLimit: boolean;
  exceedsOverallLimit: boolean;
  employeeOverage: number;
  overallOverage: number;
}

export interface CalculatorResults {
  yearsToRetirement: number;
  projectedBalanceNominal: number;
  projectedBalanceReal: number;
  totalEmployeeContributions: number;
  totalEmployerContributions: number;
  totalInvestmentGrowth: number;
  startingBalance: number;
  finalSalaryNominal: number;
  finalSalaryReal: number;
  monthlyIncome4PctNominal: number;
  monthlyIncome4PctReal: number;
  monthlyIncomeAnnuity25YrNominal: number;
  monthlyIncomeAnnuity25YrReal: number;
  incomeReplacementRatioPct: number;
  schedule: YearScheduleRow[];
  scenarios: ScenarioResult[];
  whatIfRows: WhatIfRow[];
  irsStatus: IrsWarningStatus;
}
