import {
  AlertTriangle,
  ArrowDownRight,
  Award,
  CheckCircle2,
  Home,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react';
import {
  formatNtd,
  formatWan,
  type TaxComparisonResult,
} from '../lib/taxEngine';

interface ResultDashboardProps {
  comparison: TaxComparisonResult;
  showYear117: boolean;
}

interface ComparisonRow {
  label: string;
  v115: string;
  v116: string;
  v117?: string;
  diffLabel: string;
  diffPositive?: boolean;
  highlight?: boolean;
}

export function ResultDashboard({ comparison, showYear117 }: ResultDashboardProps) {
  const { y115, y116, y117, taxSaved116vs115, thresholdDiff116vs115, didDropBracket } =
    comparison;

  const formatDiffWan = (diff: number, invertColor = false) => {
    if (diff === 0) return '持平';
    const sign = diff > 0 ? '+' : '';
    const wan = Number((diff / 10_000).toFixed(2));
    return {
      text: `${sign}${wan} 萬`,
      isGood: invertColor ? diff < 0 : diff > 0,
    };
  };

  const rows: ComparisonRow[] = [
    {
      label: '免稅額合計',
      v115: formatWan(y115.totalExemption),
      v116: formatWan(y116.totalExemption),
      v117: formatWan(y117.totalExemption),
      diffLabel:
        typeof formatDiffWan(y116.totalExemption - y115.totalExemption) === 'string'
          ? '持平'
          : (formatDiffWan(y116.totalExemption - y115.totalExemption) as { text: string }).text,
      diffPositive: y116.totalExemption > y115.totalExemption,
    },
    {
      label:
        y116.deductionMethod === 'itemized'
          ? '一般扣除（列舉較划算）'
          : '標準扣除額',
      v115: formatWan(y115.generalDeductionUsed),
      v116: formatWan(y116.generalDeductionUsed),
      v117: formatWan(y117.generalDeductionUsed),
      diffLabel:
        typeof formatDiffWan(y116.generalDeductionUsed - y115.generalDeductionUsed) ===
        'string'
          ? '持平'
          : (
              formatDiffWan(y116.generalDeductionUsed - y115.generalDeductionUsed) as {
                text: string;
              }
            ).text,
      diffPositive: y116.generalDeductionUsed > y115.generalDeductionUsed,
    },
    {
      label: '薪資所得特別扣除額',
      v115: formatWan(y115.salaryDeduction),
      v116: formatWan(y116.salaryDeduction),
      v117: formatWan(y117.salaryDeduction),
      diffLabel:
        typeof formatDiffWan(y116.salaryDeduction - y115.salaryDeduction) === 'string'
          ? '持平'
          : (formatDiffWan(y116.salaryDeduction - y115.salaryDeduction) as { text: string })
              .text,
      diffPositive: y116.salaryDeduction > y115.salaryDeduction,
    },
    {
      label: '其他特別扣除額（幼兒/房租/長照等）',
      v115: formatWan(y115.specialDeductionsExclSalary),
      v116: formatWan(y116.specialDeductionsExclSalary),
      v117: formatWan(y117.specialDeductionsExclSalary),
      diffLabel:
        typeof formatDiffWan(
          y116.specialDeductionsExclSalary - y115.specialDeductionsExclSalary
        ) === 'string'
          ? '持平'
          : (
              formatDiffWan(
                y116.specialDeductionsExclSalary - y115.specialDeductionsExclSalary
              ) as { text: string }
            ).text,
      diffPositive: y116.specialDeductionsExclSalary > y115.specialDeductionsExclSalary,
    },
    {
      label: '基本生活費差額（保底補齊）',
      v115: formatWan(y115.basicLivingDiff),
      v116: formatWan(y116.basicLivingDiff),
      v117: formatWan(y117.basicLivingDiff),
      diffLabel:
        typeof formatDiffWan(y116.basicLivingDiff - y115.basicLivingDiff) === 'string'
          ? '無差額'
          : (formatDiffWan(y116.basicLivingDiff - y115.basicLivingDiff) as { text: string })
              .text,
      diffPositive: y116.basicLivingDiff >= y115.basicLivingDiff,
    },
    {
      label: '完全免稅門檻總計',
      v115: formatWan(y115.taxFreeThreshold),
      v116: formatWan(y116.taxFreeThreshold),
      v117: formatWan(y117.taxFreeThreshold),
      diffLabel:
        thresholdDiff116vs115 === 0
          ? '持平'
          : `+${Number((thresholdDiff116vs115 / 10_000).toFixed(2))} 萬`,
      diffPositive: thresholdDiff116vs115 > 0,
      highlight: true,
    },
    {
      label: '綜合所得淨額',
      v115: formatWan(y115.netIncome),
      v116: formatWan(y116.netIncome),
      v117: formatWan(y117.netIncome),
      diffLabel:
        y116.netIncome === y115.netIncome
          ? '持平'
          : `${Number(((y116.netIncome - y115.netIncome) / 10_000).toFixed(2))} 萬`,
      diffPositive: y116.netIncome < y115.netIncome,
    },
    {
      label: '適用稅率級距',
      v115: `${y115.taxRatePercent}%`,
      v116: `${y116.taxRatePercent}%`,
      v117: `${y117.taxRatePercent}%`,
      diffLabel: didDropBracket ? '降級省稅' : '同級距',
      diffPositive: didDropBracket,
    },
    {
      label: '預估應納稅額',
      v115: `${formatNtd(y115.taxPayable)} 元`,
      v116: `${formatNtd(y116.taxPayable)} 元`,
      v117: `${formatNtd(y117.taxPayable)} 元`,
      diffLabel:
        taxSaved116vs115 > 0
          ? `省 ${formatNtd(taxSaved116vs115)} 元`
          : taxSaved116vs115 === 0
            ? '持平'
            : `多 ${formatNtd(Math.abs(taxSaved116vs115))} 元`,
      diffPositive: taxSaved116vs115 > 0,
      highlight: true,
    },
  ];

  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      {/* 重點省稅總覽卡 */}
      <div className="print-break-inside-avoid overflow-hidden rounded-2xl border border-[#0F3D2E] bg-[#0F3D2E] text-white shadow-lg">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C9A45C]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              116 年報稅新制試算結果（115 年度所得）
            </span>
            <span className="font-mono-num text-xs text-white/75">
              所得總額 {formatWan(y116.grossIncome)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
            <div>
              <div className="text-xs font-medium text-white/75">116 年預估應納稅額</div>
              <div className="font-mono-num mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {formatNtd(y116.taxPayable)}
                <span className="ml-1.5 text-base font-semibold text-white/80">元</span>
              </div>
              <div className="mt-1.5 text-xs text-white/80">
                115 年舊制原為{' '}
                <span className="font-mono-num line-through opacity-80">
                  {formatNtd(y115.taxPayable)} 元
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[#C9A45C]/40 bg-white/10 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C9A45C]">
                <TrendingDown className="h-4 w-4" aria-hidden="true" />
                <span>相比 115 年少繳金額</span>
              </div>
              <div className="font-mono-num mt-1 text-2xl font-extrabold text-[#F5D68E]">
                {taxSaved116vs115 > 0
                  ? `省 ${formatNtd(taxSaved116vs115)} 元`
                  : taxSaved116vs115 === 0
                    ? y116.taxPayable === 0
                      ? '兩年皆免繳稅'
                      : '稅額持平 0 元'
                    : `多 ${formatNtd(Math.abs(taxSaved116vs115))} 元`}
              </div>
              {didDropBracket && (
                <div className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#C9A45C] px-2 py-0.5 text-[11px] font-bold text-[#0F3D2E]">
                  <Award className="h-3 w-3" aria-hidden="true" />
                  <span>
                    成功從 {y115.taxRatePercent}% 降回 {y116.taxRatePercent}% 級距！
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 3 個關鍵指標條 */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center sm:text-left">
            <div>
              <div className="text-[11px] text-white/70">完全免稅門檻</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {formatWan(y116.taxFreeThreshold)}
              </div>
              <div className="text-[11px] text-[#C9A45C]">
                +{Number((thresholdDiff116vs115 / 10_000).toFixed(2))} 萬
              </div>
            </div>

            <div>
              <div className="text-[11px] text-white/70">課稅所得淨額</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {formatWan(y116.netIncome)}
              </div>
              <div className="text-[11px] text-white/75">
                適用 {y116.taxRatePercent}% 級距
              </div>
            </div>

            <div>
              <div className="text-[11px] text-white/70">距下一級距緩衝</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {y116.nextBracketGap === null ? '最高級距' : formatWan(y116.nextBracketGap)}
              </div>
              <div className="text-[11px] text-white/75">
                {y116.nextBracketGap === null
                  ? '40% 稅率區間'
                  : `超過才會跳級`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 動態智慧提醒（房貸擇優 / 排富 / 互斥提醒） */}
      {(y116.deductionMethod === 'itemized' ||
        y116.hasRentMortgageConflict ||
        y116.isRentExcludedByWealthRule ||
        y116.isLongTermCareExcludedByWealthRule ||
        y116.taxPayable === 0) && (
        <div className="space-y-2">
          {y116.taxPayable === 0 && y116.grossIncome > 0 && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#1E5631]/30 bg-[#1E5631]/10 p-3.5 text-xs leading-relaxed text-[#0F3D2E]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>恭喜！您今年度完全免繳所得稅：</strong>
                您的全家總年收入（{formatWan(y116.grossIncome)}）低於免稅門檻（
                {formatWan(y116.taxFreeThreshold)}），課稅淨額為 0 元。
              </div>
            </div>
          )}

          {y116.deductionMethod === 'itemized' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C9A45C]/50 bg-[#C9A45C]/15 p-3.5 text-xs leading-relaxed text-[#5E430F]">
              <Home className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>已自動為您選擇「列舉扣除額」更划算：</strong>
                您的列舉合計（{formatWan(y116.itemizedTotal)}，含淨房貸利息{' '}
                {formatWan(y116.netMortgageDeduction)}）比標準扣除額（
                {formatWan(y116.standardDeduction)}）多扣{' '}
                <strong>{formatWan(y116.itemizedAdvantageOverStandard)}</strong>！
              </div>
            </div>
          )}

          {y116.hasRentMortgageConflict && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C86432]/40 bg-[#C86432]/10 p-3.5 text-xs leading-relaxed text-[#8C3B14]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>租金與房貸利息互斥提醒：</strong>
                依稅法規定同一年度通常不可同時申報「房屋租金特別扣除」與「自用住宅房貸利息」。系統已為您自動比較並套用目前較省稅的
                <strong>
                  {y116.housingChoice === 'mortgage' ? '「房貸利息列舉」' : '「房屋租金特扣」'}
                </strong>
                方案。
              </div>
            </div>
          )}

          {(y116.isRentExcludedByWealthRule || y116.isLongTermCareExcludedByWealthRule) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C86432]/40 bg-[#C86432]/10 p-3.5 text-xs leading-relaxed text-[#8C3B14]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>已觸發 20% 稅率排富門檻：</strong>
                因為您目前適用稅率達 20% 以上，依法無法適用
                {y116.isRentExcludedByWealthRule ? '「房屋租金特別扣除額」' : ''}
                {y116.isRentExcludedByWealthRule && y116.isLongTermCareExcludedByWealthRule
                  ? '與'
                  : ''}
                {y116.isLongTermCareExcludedByWealthRule ? '「長期照顧特別扣除額」' : ''}
                ，試算結果已自動歸零（註：6 歲以下幼兒學前扣除額已取消排富，仍可全額適用）。
              </div>
            </div>
          )}
        </div>
      )}

      {/* 逐項明細對照表 */}
      <div className="print-break-inside-avoid overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2DDD2] bg-[#F7F5F0] px-4 py-3 sm:px-5">
          <h3 className="text-sm font-bold text-[#2B2B2B] sm:text-base">
            115 vs 116 年報稅逐項明細表
          </h3>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#666662]">
            <ArrowDownRight className="h-3.5 w-3.5 text-[#0F3D2E]" aria-hidden="true" />
            即時連動試算
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E2DDD2] bg-[#EFECE4]/60 text-[#666662]">
                <th className="px-4 py-2.5 font-semibold">項目</th>
                <th className="px-3 py-2.5 text-right font-semibold">115 年</th>
                <th className="px-3 py-2.5 text-right font-semibold text-[#0F3D2E]">
                  116 年新制
                </th>
                {showYear117 && (
                  <th className="px-3 py-2.5 text-right font-semibold">117 預估</th>
                )}
                <th className="px-4 py-2.5 text-right font-semibold">變化</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DDD2]">
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className={
                    row.highlight ? 'bg-[#F7F5F0]/75 font-bold' : 'hover:bg-[#FBF9F4]'
                  }
                >
                  <td className="px-4 py-2.5 text-[#2B2B2B]">{row.label}</td>
                  <td className="font-mono-num px-3 py-2.5 text-right text-[#666662]">
                    {row.v115}
                  </td>
                  <td className="font-mono-num px-3 py-2.5 text-right font-bold text-[#0F3D2E]">
                    {row.v116}
                  </td>
                  {showYear117 && (
                    <td className="font-mono-num px-3 py-2.5 text-right text-[#2B2B2B]">
                      {row.v117}
                    </td>
                  )}
                  <td className="font-mono-num px-4 py-2.5 text-right">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
                        row.diffPositive
                          ? 'bg-[#1E5631]/12 text-[#1E5631]'
                          : 'bg-[#EFECE4] text-[#666662]'
                      }`}
                    >
                      {row.diffLabel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
