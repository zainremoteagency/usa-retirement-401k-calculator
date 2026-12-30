import { formatCurrency, formatPercent } from '../utils/calculatorEngine';

interface DonutBreakdownSvgProps {
  startingBalance: number;
  employeeTotal: number;
  employerTotal: number;
  growthTotal: number;
  totalBalance: number;
}

export function DonutBreakdownSvg({
  startingBalance,
  employeeTotal,
  employerTotal,
  growthTotal,
  totalBalance,
}: DonutBreakdownSvgProps) {
  const safeTotal = Math.max(1, startingBalance + employeeTotal + employerTotal + growthTotal);

  const segments = [
    {
      label: 'Starting Balance',
      value: startingBalance,
      color: '#475569',
    },
    {
      label: 'Your Contributions',
      value: employeeTotal,
      color: '#0F172A',
    },
    {
      label: 'Employer Match',
      value: employerTotal,
      color: '#0D9488',
    },
    {
      label: 'Investment Growth',
      value: growthTotal,
      color: '#10B981',
    },
  ].filter((s) => s.value > 0);

  const radius = 74;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * radius;

  let cumulativeFraction = 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
      <div>
        <h3 className="text-base font-semibold text-slate-900">Balance Breakdown</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          How your final {formatCurrency(totalBalance, true)} balance is built
        </p>
      </div>

      <div className="my-5 flex items-center justify-center">
        <div className="relative w-44 h-44">
          <svg
            viewBox="0 0 200 200"
            role="img"
            aria-label="Donut chart showing contribution and investment growth breakdown"
            className="w-full h-full -rotate-90"
          >
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />
            {segments.map((seg) => {
              const fraction = seg.value / safeTotal;
              const dashLength = fraction * circumference;
              const dashOffset = -cumulativeFraction * circumference;
              cumulativeFraction += fraction;

              return (
                <circle
                  key={seg.label}
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${dashLength} ${circumference}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-3">
            <span className="text-[11px] font-medium text-slate-500">Growth Share</span>
            <span className="text-lg font-bold text-slate-900 tabular-nums">
              {formatPercent((growthTotal / safeTotal) * 100, 0)}
            </span>
          </div>
        </div>
      </div>

      <dl className="space-y-2.5 border-t border-slate-100 pt-4 text-xs">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center justify-between gap-2">
            <dt className="flex items-center gap-2 text-slate-600">
              <span
                className="h-2.5 w-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: seg.color }}
                aria-hidden="true"
              />
              <span>{seg.label}</span>
            </dt>
            <dd className="font-semibold text-slate-900 tabular-nums">
              {formatCurrency(seg.value)}{' '}
              <span className="font-normal text-slate-500">
                ({formatPercent((seg.value / safeTotal) * 100, 1)})
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
