import React from 'react';
import type { YearScheduleRow } from '../types/calculator';
import { formatCurrency } from '../utils/calculatorEngine';

interface GrowthChartSvgProps {
  schedule: YearScheduleRow[];
  startingBalance: number;
}

export function GrowthChartSvg({ schedule, startingBalance }: GrowthChartSvgProps) {
  const [chartMode, setChartMode] = React.useState<'area' | 'bar'>('area');
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);

  const width = 760;
  const height = 310;
  const padLeft = 68;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const activeIndex =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < schedule.length
      ? hoverIndex
      : schedule.length - 1;
  const activeRow = schedule[activeIndex];

  const maxNominal = Math.max(
    1,
    ...schedule.map((r) => r.endingBalanceNominal),
    startingBalance
  );

  // Nice rounded Y-axis ceiling
  const magnitude = Math.pow(10, Math.floor(Math.log10(maxNominal)));
  const niceMax = Math.ceil(maxNominal / (magnitude * 0.5)) * (magnitude * 0.5);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    value: niceMax * t,
    y: padTop + plotH - t * plotH,
  }));

  const count = schedule.length;
  const xForIndex = (i: number) =>
    count === 1 ? padLeft + plotW / 2 : padLeft + (i / (count - 1)) * plotW;
  const yForValue = (val: number) => padTop + plotH - (Math.max(0, val) / niceMax) * plotH;

  // Stacked layers for Area chart:
  // Layer 1 (bottom): Starting Balance + Cumulative Employee Contributions
  // Layer 2 (middle): Layer 1 + Cumulative Employer Match
  // Layer 3 (top): Total Nominal Balance (includes Investment Growth)
  const buildAreaPath = (topVals: number[], bottomVals: number[]) => {
    if (count === 0) return '';
    const topPts = topVals.map((v, i) => `${xForIndex(i).toFixed(1)},${yForValue(v).toFixed(1)}`);
    const botPts = [...bottomVals]
      .reverse()
      .map((v, revI) => {
        const i = count - 1 - revI;
        return `${xForIndex(i).toFixed(1)},${yForValue(v).toFixed(1)}`;
      });
    return `M ${topPts.join(' L ')} L ${botPts.join(' L ')} Z`;
  };

  const layer1Top = schedule.map((r) => startingBalance + r.cumulativeEmployee);
  const layer2Top = schedule.map(
    (r) => startingBalance + r.cumulativeEmployee + r.cumulativeEmployer
  );
  const layer3Top = schedule.map((r) => r.endingBalanceNominal);
  const zeroBase = schedule.map(() => 0);

  const realLinePath = schedule
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${xForIndex(i).toFixed(1)},${yForValue(r.endingBalanceReal).toFixed(1)}`)
    .join(' ');

  // Bar geometry
  const barSlotW = plotW / Math.max(1, count);
  const barW = Math.max(3, Math.min(26, barSlotW * 0.68));

  // X-axis label thinning
  const labelEvery = count <= 10 ? 1 : count <= 22 ? 2 : count <= 35 ? 5 : 8;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            401(k) Balance Growth Over Time
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Stacked nominal growth vs. inflation-adjusted purchasing power
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart display mode"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            onClick={() => setChartMode('area')}
            aria-pressed={chartMode === 'area'}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartMode === 'area'
                ? 'bg-[#0A1628] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Area
          </button>
          <button
            type="button"
            onClick={() => setChartMode('bar')}
            aria-pressed={chartMode === 'bar'}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartMode === 'bar'
                ? 'bg-[#0A1628] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bar
          </button>
        </div>
      </div>

      {/* Live readout bar for hovered / final year */}
      {activeRow && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs">
          <div className="font-semibold text-slate-900 tabular-nums">
            Year {activeRow.year} (Age {activeRow.age})
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
            <span className="text-slate-700">
              Nominal: <strong className="text-slate-950">{formatCurrency(activeRow.endingBalanceNominal)}</strong>
            </span>
            <span className="text-slate-700">
              Today&apos;s $: <strong className="text-emerald-700">{formatCurrency(activeRow.endingBalanceReal)}</strong>
            </span>
            <span className="text-slate-500">
              Growth: <strong className="text-slate-800">{formatCurrency(activeRow.cumulativeGrowth)}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Responsive SVG */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="401(k) retirement balance growth chart by age"
          className="w-full h-auto select-none"
          onMouseLeave={() => setHoverIndex(null)}
        >
          {/* Horizontal grid lines */}
          {yTicks.map((tick) => (
            <g key={tick.value}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={tick.y}
                y2={tick.y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={tick.y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#64748B"
                className="tabular-nums"
              >
                {formatCurrency(tick.value, true)}
              </text>
            </g>
          ))}

          {chartMode === 'area' ? (
            <g>
              {/* Layer 3: Investment Growth (top) */}
              <path d={buildAreaPath(layer3Top, layer2Top)} fill="#10B981" fillOpacity="0.82" />
              {/* Layer 2: Employer Match (middle) */}
              <path d={buildAreaPath(layer2Top, layer1Top)} fill="#0D9488" fillOpacity="0.88" />
              {/* Layer 1: Starting Balance + Employee Contributions (bottom) */}
              <path d={buildAreaPath(layer1Top, zeroBase)} fill="#0F172A" fillOpacity="0.90" />
            </g>
          ) : (
            <g>
              {schedule.map((row, i) => {
                const cx = padLeft + i * barSlotW + barSlotW / 2;
                const x = cx - barW / 2;
                const yPrincipal = yForValue(startingBalance + row.cumulativeEmployee);
                const yMatch = yForValue(
                  startingBalance + row.cumulativeEmployee + row.cumulativeEmployer
                );
                const yTotal = yForValue(row.endingBalanceNominal);
                const yZero = yForValue(0);

                const hPrincipal = Math.max(0, yZero - yPrincipal);
                const hMatch = Math.max(0, yPrincipal - yMatch);
                const hGrowth = Math.max(0, yMatch - yTotal);

                return (
                  <g key={row.year} opacity={hoverIndex === null || hoverIndex === i ? 1 : 0.55}>
                    <rect x={x} y={yPrincipal} width={barW} height={hPrincipal} fill="#0F172A" />
                    <rect x={x} y={yMatch} width={barW} height={hMatch} fill="#0D9488" />
                    <rect x={x} y={yTotal} width={barW} height={hGrowth} fill="#10B981" rx="1.5" />
                  </g>
                );
              })}
            </g>
          )}

          {/* Inflation-adjusted real balance dashed curve */}
          <path
            d={realLinePath}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />

          {/* Active year indicator line */}
          {activeRow && (
            <g>
              <line
                x1={
                  chartMode === 'area'
                    ? xForIndex(activeIndex)
                    : padLeft + activeIndex * barSlotW + barSlotW / 2
                }
                x2={
                  chartMode === 'area'
                    ? xForIndex(activeIndex)
                    : padLeft + activeIndex * barSlotW + barSlotW / 2
                }
                y1={padTop}
                y2={padTop + plotH}
                stroke="#0A1628"
                strokeWidth="1.25"
                strokeDasharray="3 3"
                opacity="0.45"
              />
              <circle
                cx={
                  chartMode === 'area'
                    ? xForIndex(activeIndex)
                    : padLeft + activeIndex * barSlotW + barSlotW / 2
                }
                cy={yForValue(activeRow.endingBalanceNominal)}
                r="4.5"
                fill="#0A1628"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <circle
                cx={
                  chartMode === 'area'
                    ? xForIndex(activeIndex)
                    : padLeft + activeIndex * barSlotW + barSlotW / 2
                }
                cy={yForValue(activeRow.endingBalanceReal)}
                r="4"
                fill="#F59E0B"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* X-axis labels */}
          {schedule.map((row, i) => {
            const isLast = i === count - 1;
            const show = i === 0 || isLast || i % labelEvery === 0;
            if (!show) return null;
            const cx =
              chartMode === 'area' ? xForIndex(i) : padLeft + i * barSlotW + barSlotW / 2;
            return (
              <text
                key={row.year}
                x={cx}
                y={height - 12}
                textAnchor="middle"
                fontSize="11"
                fill="#64748B"
                className="tabular-nums"
              >
                {row.age}
              </text>
            );
          })}

          {/* Invisible hover hit columns */}
          {schedule.map((row, i) => {
            const sliceW = plotW / Math.max(1, count);
            const sliceX =
              chartMode === 'area'
                ? count === 1
                  ? padLeft
                  : Math.max(padLeft, xForIndex(i) - sliceW / 2)
                : padLeft + i * barSlotW;
            return (
              <rect
                key={`hit-${row.year}`}
                x={sliceX}
                y={padTop}
                width={sliceW}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIndex(i)}
                onClick={() => setHoverIndex(i)}
              />
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#0F172A]" aria-hidden="true" />
          Principal &amp; Employee
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#0D9488]" aria-hidden="true" />
          Employer Match
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-[#10B981]" aria-hidden="true" />
          Investment Growth
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-4 border-t-2 border-dashed border-amber-500" aria-hidden="true" />
          Today&apos;s Dollars
        </span>
      </div>
    </div>
  );
}
