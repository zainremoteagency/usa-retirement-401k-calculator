import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AdSlot } from './AdSlot';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is the 401(k) contribution limit for 2026?',
    answer:
      'For 2026, the IRS employee elective deferral limit is $24,500. Workers age 50 and older can add an $8,000 catch-up contribution ($32,500 total), while workers aged 60 through 63 qualify for an enhanced $11,250 catch-up instead of the standard catch-up ($35,750 total) under SECURE 2.0. The overall combined employee-plus-employer cap is $72,000 before catch-up contributions. IRS limits are indexed annually for inflation—always verify current limits at irs.gov.',
  },
  {
    question: 'How does a 401(k) employer match work?',
    answer:
      'An employer match is extra money your company contributes to your retirement account based on how much of your salary you defer. A 100% match up to 4% of pay means your employer adds $1 for every $1 you contribute up to 4% of gross salary. A 50% match up to 6% means you need to contribute 6% to unlock the full 3% company match.',
  },
  {
    question: 'Should I choose a Traditional or Roth 401(k)?',
    answer:
      'Traditional 401(k) deferrals reduce your taxable income in the year you contribute and grow tax-deferred until withdrawal, when distributions are taxed as ordinary income. Roth 401(k) deferrals use after-tax dollars today so qualified withdrawals in retirement—including all investment growth—are federal tax-free. Traditional often fits high-bracket peak earning years, while Roth is attractive earlier in a career or if you expect higher future tax rates.',
  },
  {
    question: 'What expected annual return should I use for a long-term 401(k) projection?',
    answer:
      'Most U.S. retirement planners model a diversified equity-and-bond 401(k) portfolio between 6% and 8% nominal annual return before inflation, which corresponds to roughly 3.5% to 5.5% real return after 2.5% inflation. Reviewing the Conservative (-2%), Base, and Optimistic (+2%) scenario cards above helps test whether your plan holds up during slower market decades.',
  },
  {
    question: 'What is the 4% rule and how does it estimate monthly retirement income?',
    answer:
      'The 4% rule is a widely used retirement withdrawal benchmark. It estimates that withdrawing 4% of your starting retirement portfolio in Year 1—and adjusting that dollar amount for inflation annually—has historically sustained a balanced portfolio over a 30-year retirement. Dividing 4% of your projected balance by 12 produces your estimated starting monthly income.',
  },
  {
    question: 'Does my employer match count toward the $24,500 employee limit?',
    answer:
      'No. Employer matching and profit-sharing contributions do not reduce your personal $24,500 elective deferral room. Instead, your deferrals plus all employer contributions combined must stay within the higher overall defined-contribution limit ($72,000 for 2026, plus eligible age 50+ catch-up contributions, indexed annually by the IRS).',
  },
  {
    question: 'What happens to my 401(k) match if I change jobs?',
    answer:
      'Every dollar you contribute from your own paycheck—and the market gains on your contributions—is 100% yours immediately. Employer matching funds may be subject to a vesting schedule (for example, 3-year cliff vesting or 2-to-6-year graded vesting). Any unvested employer funds are forfeited if you leave before meeting the service milestone, while vested funds remain yours to keep or roll over.',
  },
  {
    question: 'Is any of the salary or balance data I enter sent to a server?',
    answer:
      'No. 401k Calculator USA performs every calculation 100% inside your web browser using JavaScript. Your age, salary, current 401(k) balance, and contribution rates are never transmitted to or stored on a backend database.',
  },
];

const AGE_BENCHMARKS = [
  { age: 'Age 30', multiple: '1× Annual Salary', milestone: 'Establish full employer match & automated savings habit' },
  { age: 'Age 35', multiple: '2× Annual Salary', milestone: 'Increase deferral rate by 1% per year with raises' },
  { age: 'Age 40', multiple: '3× Annual Salary', milestone: 'Balance Traditional vs. Roth tax diversification' },
  { age: 'Age 45', multiple: '4× Annual Salary', milestone: 'Avoid lifestyle creep during peak career growth' },
  { age: 'Age 50', multiple: '6× Annual Salary', milestone: 'Unlock IRS age 50+ catch-up contributions' },
  { age: 'Age 55', multiple: '7× Annual Salary', milestone: 'Review portfolio risk and sequence-of-returns exposure' },
  { age: 'Age 60', multiple: '8× Annual Salary', milestone: 'Evaluate ages 60–63 enhanced catch-up window' },
  { age: 'Age 67', multiple: '10× Annual Salary', milestone: 'Coordinate 401(k) drawdown with Social Security claiming' },
];

export default function EducationalGuideSection() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <div className="space-y-12">
      {/* Main Long-Form Guide + Desktop Sidebar Ad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed">
          {/* Section 1: How a 401(k) Works */}
          <section id="guide" className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              How a 401(k) Retirement Plan Works in the United States
            </h2>
            <p className="text-base text-slate-600">
              A 401(k) is an employer-sponsored defined-contribution retirement plan authorized under Section 401(k) of the U.S. Internal Revenue Code. Instead of relying solely on a traditional corporate pension or Social Security, workers elect to contribute a percentage of each paycheck directly into tax-advantaged investment funds—such as target-date retirement funds, low-cost S&amp;P 500 index funds, and bond funds.
            </p>
            <p className="text-base text-slate-600">
              Three forces drive long-term 401(k) wealth accumulation: consistent payroll deferrals, tax-advantaged compounding where dividends and capital gains reinvest without annual tax drag, and employer matching contributions. Because contributions occur automatically before money hits your checking account, even modest increases—such as raising your deferral by 1% each year via auto-escalation—can expand your final retirement nest egg by hundreds of thousands of dollars over a 25- to 35-year career.
            </p>
          </section>

          {/* Section 2: Employer Match Explained */}
          <section className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Employer Match Explained: Never Leave Free Compensation Behind
            </h2>
            <p className="text-base text-slate-600">
              Many U.S. employers incentivize participation by matching part or all of what you contribute up to a stated percentage of your gross salary. Understanding the two parts of your plan&apos;s match formula—the <strong>match rate</strong> and the <strong>match cap</strong>—ensures you capture every dollar available:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  100% Match Up to 4% of Salary
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  On an $85,000 salary, contributing 4% ($3,400/yr) earns a full $3,400 employer match—an immediate 100% return on those dollars before market growth even begins.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  50% Match Up to 6% of Salary
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  On an $85,000 salary, you must contribute 6% ($5,100/yr) to receive the maximum 3% employer match ($2,550/yr). Stopping at 3% only captures half the available match.
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Remember to check your company&apos;s <strong>vesting schedule</strong>. While your own payroll contributions are always 100% yours from day one, employer matching contributions may vest immediately, after a 2- or 3-year cliff, or gradually over up to 6 years of service.
            </p>
          </section>

          {/* Section 3: Roth vs Traditional */}
          <section className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Roth vs. Traditional 401(k): Comparing Upfront Tax Savings vs. Tax-Free Retirement
            </h2>
            <p className="text-base text-slate-600">
              Most modern workplace plans let you split contributions between pre-tax Traditional and after-tax Roth buckets. Both share the same annual IRS employee deferral limit, and neither requires a separate income cap like a Roth IRA does.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Feature</th>
                    <th className="py-3 px-4">Traditional 401(k)</th>
                    <th className="py-3 px-4">Roth 401(k)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Tax Timing</td>
                    <td className="py-3 px-4">Pre-tax payroll deduction today</td>
                    <td className="py-3 px-4">After-tax payroll contribution today</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Retirement Withdrawals</td>
                    <td className="py-3 px-4">Taxed as ordinary income</td>
                    <td className="py-3 px-4">100% federal tax-free (qualified)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Best Suited When</td>
                    <td className="py-3 px-4">Current tax rate is higher than expected retirement rate</td>
                    <td className="py-3 px-4">Early career or expecting equal/higher future tax bracket</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Required Minimum Distributions</td>
                    <td className="py-3 px-4">Subject to RMD rules starting at age 73+</td>
                    <td className="py-3 px-4">Exempt from lifetime RMDs under SECURE 2.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: How Much to Save by Age */}
          <section className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              How Much Should You Have Saved in Your 401(k) by Age?
            </h2>
            <p className="text-base text-slate-600">
              While your target nest egg depends on your desired lifestyle, healthcare costs, and Social Security benefits, institutional retirement benchmarks commonly measure progress as multiples of your current annual salary. Aiming to save <strong>15% of gross pay</strong> (combining your contribution plus employer match) keeps most households on pace for a 65-to-67 retirement target.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Age Checkpoint</th>
                    <th className="py-3 px-4">Suggested Savings Target</th>
                    <th className="py-3 px-4">Planning Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {AGE_BENCHMARKS.map((row) => (
                    <tr key={row.age} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                        {row.age}
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-emerald-700 whitespace-nowrap tabular-nums">
                        {row.multiple}
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">{row.milestone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 5: Methodology & Formulas */}
          <section id="methodology" className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Calculation Methodology &amp; Financial Formulas
            </h2>
            <p className="text-sm text-slate-600">
              Every figure produced by 401k Calculator USA is deterministic and reproducible. Below are the exact formulas applied across your projection horizon:
            </p>
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 text-xs sm:text-sm text-slate-700">
              <div>
                <strong className="text-slate-900">1. Monthly Compounding Rate:</strong>{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900">
                  r_m = (1 + R_annual)^(1/12) - 1
                </code>{' '}
                applied each month to the running balance plus 1/12th of that year&apos;s combined employee and employer contributions.
              </div>
              <div>
                <strong className="text-slate-900">2. Employer Match Formula:</strong>{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900">
                  Employer_y = Salary_y × min(EmpRate_y, MatchCap) × MatchRate
                </code>
                , reflecting both dollar-for-dollar (100%) and partial (e.g., 50%) match structures.
              </div>
              <div>
                <strong className="text-slate-900">3. Inflation-Adjusted Purchasing Power (Today&apos;s Dollars):</strong>{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900">
                  Balance_real = Balance_nominal / (1 + Inflation)^Years
                </code>
              </div>
              <div>
                <strong className="text-slate-900">4. Retirement Income Estimates:</strong>{' '}
                The <strong>4% Rule</strong> calculates{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-900">
                  (Balance × 0.04) / 12
                </code>
                . The <strong>25-Year Annuity</strong> computes a 300-month level drawdown payout using a conservative 5.0% nominal yield (2.5% real yield for today&apos;s-dollar payouts).
              </div>
            </div>
          </section>

          {/* Section 6: FAQ Accordion */}
          <section id="faq" className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Frequently Asked Questions About 401(k) Calculators &amp; IRS Rules
            </h2>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {item.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </article>

        {/* Desktop Sidebar Ad Placement (Editorial Guide Only, away from calculator inputs) */}
        <div className="lg:col-span-4 lg:sticky lg:top-6 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Quick Planning Checklist</h3>
            <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <li>
                <strong className="text-slate-800">1. Capture 100% of employer match:</strong> Contribute at least up to your plan&apos;s match cap before investing elsewhere.
              </li>
              <li>
                <strong className="text-slate-800">2. Enable auto-escalation:</strong> Raising deferrals by 1% per year aligns savings with annual raises.
              </li>
              <li>
                <strong className="text-slate-800">3. Watch fund expense ratios:</strong> Broad index funds under 0.10% leave more compounding in your account.
              </li>
              <li>
                <strong className="text-slate-800">4. Plan around IRS milestones:</strong> Review catch-up eligibility when turning age 50 and ages 60–63.
              </li>
            </ul>
          </div>

          <div className="hidden lg:block">
            <AdSlot slotId="sidebarGuide" />
          </div>
        </div>
      </div>

      {/* Leaderboard Ad After FAQ */}
      <AdSlot slotId="leaderboardFaq" className="pt-2" />
    </div>
  );
}
