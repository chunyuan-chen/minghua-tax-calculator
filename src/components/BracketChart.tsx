import { BarChart3 } from 'lucide-react';
import {
  TAX_YEAR_CONFIGS,
  formatNtd,
  formatWan,
  type TaxComparisonResult,
} from '../lib/taxEngine';

interface BracketChartProps {
  comparison: TaxComparisonResult;
}

export function BracketChart({ comparison }: BracketChartProps) {
  const { y115, y116 } = comparison;
  const maxVisualCap = 5_800_000;

  const segments115 = [
    { rate: '5%', start: 0, end: 590_000, color: '#1E5631' },
    { rate: '12%', start: 590_000, end: 1_330_000, color: '#2E7D4F' },
    { rate: '20%', start: 1_330_000, end: 2_660_000, color: '#C9A45C' },
    { rate: '30%', start: 2_660_000, end: 4_980_000, color: '#C86432' },
    { rate: '40%', start: 4_980_000, end: maxVisualCap, color: '#8C3B14' },
  ];

  const segments116 = [
    { rate: '5%', start: 0, end: 610_000, color: '#1E5631' },
    { rate: '12%', start: 610_000, end: 1_380_000, color: '#2E7D4F' },
    { rate: '20%', start: 1_380_000, end: 2_770_000, color: '#C9A45C' },
    { rate: '30%', start: 2_770_000, end: 5_190_000, color: '#C86432' },
    { rate: '40%', start: 5_190_000, end: maxVisualCap, color: '#8C3B14' },
  ];

  const toX = (val: number) => Math.min(100, Math.max(0, (val / maxVisualCap) * 100));

  const renderTrack = (
    title: string,
    netIncome: number,
    ratePercent: number,
    segments: typeof segments115
  ) => {
    const markerPct = toX(netIncome);
    return (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-bold text-[#2B2B2B]">{title}</span>
          <span className="font-mono-num text-xs font-semibold text-[#0F3D2E] sm:text-sm">
            淨額 {formatWan(netIncome)}（適用 {ratePercent}% 級距）
          </span>
        </div>

        <div className="relative pt-5 pb-2">
          {/* Marker pin */}
          <div
            className="absolute top-0 -translate-x-1/2 transition-all duration-300"
            style={{ left: `${markerPct}%` }}
          >
            <div className="rounded bg-[#0F3D2E] px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-white shadow-xs">
              您的位置
            </div>
          </div>

          <svg
            viewBox="0 0 1000 38"
            className="h-9 w-full overflow-visible rounded-lg"
            role="img"
            aria-label={`${title}課稅級距長條圖，目前淨額為 ${formatNtd(netIncome)} 元`}
          >
            {segments.map((seg) => {
              const x = (seg.start / maxVisualCap) * 1000;
              const width = ((seg.end - seg.start) / maxVisualCap) * 1000;
              return (
                <g key={seg.rate}>
                  <rect
                    x={x}
                    y={4}
                    width={Math.max(2, width - 2)}
                    height={26}
                    rx={4}
                    fill={seg.color}
                    fillOpacity={0.88}
                  />
                  {width > 70 && (
                    <text
                      x={x + width / 2}
                      y={21}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {seg.rate}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Current netIncome vertical indicator */}
            <line
              x1={(Math.min(maxVisualCap, netIncome) / maxVisualCap) * 1000}
              x2={(Math.min(maxVisualCap, netIncome) / maxVisualCap) * 1000}
              y1={0}
              y2={36}
              stroke="#0F3D2E"
              strokeWidth="4"
            />
            <circle
              cx={(Math.min(maxVisualCap, netIncome) / maxVisualCap) * 1000}
              cy={17}
              r={6}
              fill="#FFFFFF"
              stroke="#0F3D2E"
              strokeWidth="3"
            />
          </svg>
        </div>
      </div>
    );
  };

  return (
    <section className="print-break-inside-avoid py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F3D2E]/10 text-[#0F3D2E]">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#2B2B2B] sm:text-xl">
                  115 vs 116 年課稅級距放寬對照圖
                </h2>
                <p className="text-xs text-[#666662] sm:text-sm">
                  各級距門檻全面調高（5% 上限由 59 萬放寬至 61 萬、12% 由 133 萬放寬至 138 萬）
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {renderTrack('115 年舊制級距（114 年度所得）', y115.netIncome, y115.taxRatePercent, segments115)}
            {renderTrack('116 年新制級距（115 年度所得）', y116.netIncome, y116.taxRatePercent, segments116)}
          </div>

          {/* 5 級距速算對照簡表 */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {TAX_YEAR_CONFIGS[116].brackets.map((b, idx) => {
              const oldB = TAX_YEAR_CONFIGS[115].brackets[idx];
              const isCurrent = y116.bracket.level === b.level;
              return (
                <div
                  key={b.level}
                  className={`rounded-xl border p-3 transition-colors ${
                    isCurrent
                      ? 'border-[#0F3D2E] bg-[#0F3D2E]/6 ring-1 ring-[#0F3D2E]'
                      : 'border-[#E2DDD2] bg-[#FBF9F4]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-sm font-extrabold text-[#0F3D2E]">
                      {Math.round(b.rate * 100)}% 級距
                    </span>
                    {isCurrent && (
                      <span className="rounded bg-[#0F3D2E] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        目前
                      </span>
                    )}
                  </div>
                  <div className="font-mono-num mt-1 text-xs font-semibold text-[#2B2B2B]">
                    新制：{b.label}
                  </div>
                  <div className="font-mono-num mt-0.5 text-[11px] text-[#666662]">
                    舊制：{oldB.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
