import {
  AlertTriangle,
  ArrowDownRight,
  CheckCircle2,
  Home,
  ShieldCheck,
} from 'lucide-react';
import {
  formatNtd,
  formatWan,
  type TaxResult116,
} from '../lib/taxEngine';

interface ResultDashboardProps {
  result: TaxResult116;
}

interface BreakdownRow {
  label: string;
  note: string;
  amount: string;
  highlight?: boolean;
}

export function ResultDashboard({ result }: ResultDashboardProps) {
  const rows: BreakdownRow[] = [
    {
      label: '全年綜合所得總額',
      note: `全戶 ${result.totalPeople} 人申報`,
      amount: formatWan(result.grossIncome),
    },
    {
      label: '免稅額合計',
      note: '含本人、配偶與受扶養親屬',
      amount: `－ ${formatWan(result.totalExemption)}`,
    },
    {
      label:
        result.deductionMethod === 'itemized'
          ? '一般扣除額（自動選列舉較划算）'
          : '標準扣除額',
      note:
        result.deductionMethod === 'itemized'
          ? `比標準扣除多扣 ${formatWan(result.itemizedAdvantageOverStandard)}`
          : '依單身 13.6 萬／夫妻 27.2 萬計算',
      amount: `－ ${formatWan(result.generalDeductionUsed)}`,
    },
    {
      label: '薪資所得特別扣除額',
      note: '每人上限 22.7 萬',
      amount: `－ ${formatWan(result.salaryDeduction)}`,
    },
    {
      label: '其他特別扣除額',
      note: '幼兒學前、教育、儲蓄、身障、長照、房租等',
      amount: `－ ${formatWan(result.specialDeductionsExclSalary)}`,
    },
    {
      label: '基本生活費差額',
      note:
        result.basicLivingDiff > 0
          ? '扶養人口較多，政府自動幫您多補扣的額度'
          : '原本可扣額度已超過保底線，單身／頂客族通常為 0',
      amount:
        result.basicLivingDiff > 0 ? `－ ${formatWan(result.basicLivingDiff)}` : '0 萬',
    },
    {
      label: '課稅所得淨額',
      note: `適用 ${result.taxRatePercent}% 級距（累進差額 ${formatNtd(result.progressiveDiff)} 元）`,
      amount: formatWan(result.netIncome),
      highlight: true,
    },
    {
      label: '116 年預估應納稅額',
      note:
        result.taxPayable === 0
          ? '低於免稅門檻，無須繳納'
          : `${formatWan(result.netIncome)} × ${result.taxRatePercent}% − ${formatNtd(result.progressiveDiff)} 元`,
      amount: `${formatNtd(result.taxPayable)} 元`,
      highlight: true,
    },
  ];

  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      {/* 重點試算總覽卡 */}
      <div className="print-break-inside-avoid overflow-hidden rounded-2xl border border-[#0F3D2E] bg-[#0F3D2E] text-white shadow-lg">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C9A45C]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              116 年報稅試算結果（申報 115 年度所得）
            </span>
            <span className="font-mono-num text-xs text-white/75">
              年所得 {formatWan(result.grossIncome)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-end">
            <div>
              <div className="text-xs font-medium text-white/75">預估應納稅額</div>
              <div className="font-mono-num mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {formatNtd(result.taxPayable)}
                <span className="ml-1.5 text-base font-semibold text-white/80">元</span>
              </div>
              <div className="mt-1.5 text-xs text-white/80">
                {result.taxPayable === 0
                  ? '全額低於免稅門檻，免繳所得稅'
                  : `目前適用 ${result.taxRatePercent}% 綜合所得稅級距`}
              </div>
            </div>

            <div className="rounded-xl border border-[#C9A45C]/40 bg-white/10 p-3.5">
              <div className="text-xs font-semibold text-[#C9A45C]">
                本戶完全免稅門檻
              </div>
              <div className="font-mono-num mt-1 text-2xl font-extrabold text-[#F5D68E]">
                {formatWan(result.taxFreeThreshold)}
              </div>
              <div className="mt-1 text-[11px] text-white/80">
                全家年薪低於此金額就不用繳稅
              </div>
            </div>
          </div>

          {/* 3 個關鍵指標條 */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-center sm:text-left">
            <div>
              <div className="text-[11px] text-white/70">實際可扣除總額</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {formatWan(result.totalActualDeductible)}
              </div>
              <div className="text-[11px] text-[#C9A45C]">
                {result.deductionMethod === 'itemized' ? '採列舉扣除' : '採標準扣除'}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-white/70">課稅所得淨額</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {formatWan(result.netIncome)}
              </div>
              <div className="text-[11px] text-white/75">
                適用 {result.taxRatePercent}% 級距
              </div>
            </div>

            <div>
              <div className="text-[11px] text-white/70">距下一級距緩衝</div>
              <div className="font-mono-num mt-0.5 text-sm font-bold text-white sm:text-base">
                {result.nextBracketGap === null
                  ? '最高級距'
                  : formatWan(result.nextBracketGap)}
              </div>
              <div className="text-[11px] text-white/75">
                {result.nextBracketGap === null ? '40% 稅率區間' : '超過才會跳級'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 動態智慧提醒 */}
      {(result.deductionMethod === 'itemized' ||
        result.hasRentMortgageConflict ||
        result.isRentExcludedByWealthRule ||
        result.isLongTermCareExcludedByWealthRule ||
        (result.taxPayable === 0 && result.grossIncome > 0)) && (
        <div className="space-y-2">
          {result.taxPayable === 0 && result.grossIncome > 0 && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#1E5631]/30 bg-[#1E5631]/10 p-3.5 text-xs leading-relaxed text-[#0F3D2E]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>恭喜！您今年度完全免繳所得稅：</strong>
                您的全家總年收入（{formatWan(result.grossIncome)}）低於免稅門檻（
                {formatWan(result.taxFreeThreshold)}），課稅淨額為 0 元。
              </div>
            </div>
          )}

          {result.deductionMethod === 'itemized' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C9A45C]/50 bg-[#C9A45C]/15 p-3.5 text-xs leading-relaxed text-[#5E430F]">
              <Home className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>已自動為您選擇「列舉扣除額」更划算：</strong>
                您的列舉合計（{formatWan(result.itemizedTotal)}，含淨房貸利息{' '}
                {formatWan(result.netMortgageDeduction)}）比標準扣除額（
                {formatWan(result.standardDeduction)}）多扣{' '}
                <strong>{formatWan(result.itemizedAdvantageOverStandard)}</strong>！
              </div>
            </div>
          )}

          {result.hasRentMortgageConflict && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C86432]/40 bg-[#C86432]/10 p-3.5 text-xs leading-relaxed text-[#8C3B14]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>租金與房貸利息互斥提醒：</strong>
                同一年度通常不可同時申報「房屋租金特別扣除」與「房貸利息列舉」。系統已自動比較並套用較省稅的
                <strong>
                  {result.housingChoice === 'mortgage' ? '「房貸利息列舉」' : '「房屋租金特扣」'}
                </strong>
                方案。
              </div>
            </div>
          )}

          {(result.isRentExcludedByWealthRule || result.isLongTermCareExcludedByWealthRule) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#C86432]/40 bg-[#C86432]/10 p-3.5 text-xs leading-relaxed text-[#8C3B14]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <strong>已觸發 20% 稅率排富門檻：</strong>
                因為您目前適用稅率達 20% 以上，依法無法適用
                {result.isRentExcludedByWealthRule ? '「房屋租金特別扣除額」' : ''}
                {result.isRentExcludedByWealthRule && result.isLongTermCareExcludedByWealthRule
                  ? '與'
                  : ''}
                {result.isLongTermCareExcludedByWealthRule ? '「長期照顧特別扣除額」' : ''}
                ，試算已自動歸零（6 歲以下幼兒學前扣除額無排富，仍可全額適用）。
              </div>
            </div>
          )}
        </div>
      )}

      {/* 清爽 2 欄逐項明細表 */}
      <div className="print-break-inside-avoid overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-[#E2DDD2] bg-[#F7F5F0] px-4 py-3 sm:px-5">
          <h3 className="text-sm font-bold text-[#2B2B2B] sm:text-base">
            116 年報稅逐項試算明細
          </h3>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#666662]">
            <ArrowDownRight className="h-3.5 w-3.5 text-[#0F3D2E]" aria-hidden="true" />
            即時連動試算
          </span>
        </div>

        <div className="divide-y divide-[#E2DDD2]">
          {rows.map((row) => (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-3 px-4 py-3 sm:px-5 ${
                row.highlight ? 'bg-[#F7F5F0]/80' : 'hover:bg-[#FBF9F4]'
              }`}
            >
              <div className="min-w-0">
                <div
                  className={`text-sm ${
                    row.highlight ? 'font-bold text-[#0F3D2E]' : 'font-semibold text-[#2B2B2B]'
                  }`}
                >
                  {row.label}
                </div>
                <div className="text-xs text-[#666662]">{row.note}</div>
              </div>
              <div
                className={`font-mono-num shrink-0 text-right text-sm sm:text-base ${
                  row.highlight ? 'font-extrabold text-[#0F3D2E]' : 'font-bold text-[#2B2B2B]'
                }`}
              >
                {row.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
