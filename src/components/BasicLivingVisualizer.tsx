import { useState } from 'react';
import { ChevronDown, ChevronUp, Info, Scale } from 'lucide-react';
import { formatWan, type TaxResult116 } from '../lib/taxEngine';

interface BasicLivingVisualizerProps {
  result: TaxResult116;
}

export function BasicLivingVisualizer({ result }: BasicLivingVisualizerProps) {
  const [expanded, setExpanded] = useState(false);

  const maxScale = Math.max(
    result.basicLivingFloor,
    result.basicLivingComparisonSum,
    1
  );

  const floorPct = Math.min(100, Math.round((result.basicLivingFloor / maxScale) * 100));
  const compPct = Math.min(
    100,
    Math.round((result.basicLivingComparisonSum / maxScale) * 100)
  );

  const hasDiff = result.basicLivingDiff > 0;

  return (
    <section className="print-break-inside-avoid py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#E2DDD2] bg-white shadow-xs">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex w-full cursor-pointer flex-col gap-3 p-5 text-left transition-colors hover:bg-[#FBF9F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F3D2E]/10 text-[#0F3D2E]">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-extrabold text-[#2B2B2B] sm:text-lg">
                    基本生活費保護（多口家庭專屬減稅）
                  </h2>
                  {hasDiff ? (
                    <span className="font-mono-num rounded-full border border-[#C9A45C]/60 bg-[#C9A45C]/20 px-2.5 py-0.5 text-xs font-bold text-[#7A5918]">
                      政府自動再幫您多扣 +{formatWan(result.basicLivingDiff)}
                    </span>
                  ) : (
                    <span className="rounded-full bg-[#1E5631]/10 px-2.5 py-0.5 text-xs font-bold text-[#1E5631]">
                      免稅額度已夠高（差額為 0）
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-[#666662] sm:text-sm">
                  {hasDiff
                    ? '因為您扶養的家人較多，原本的免稅與扣除額低於政府保底線，系統已自動幫您補上這筆差額多扣稅。'
                    : '單身與頂客族原本的免稅額就超過政府保底線，這項機制主要是保護「扶養小孩或長輩較多」的大家庭。'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 self-end text-xs font-semibold text-[#0F3D2E] sm:self-center">
              <span>{expanded ? '收合白話圖解' : '點我看計算原理'}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </div>
          </button>

          {expanded && (
            <div className="space-y-6 border-t border-[#E2DDD2] bg-[#FBF9F4]/60 p-5 sm:p-6">
              {/* 兩條對比進度條 */}
              <div className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-bold text-[#0F3D2E]">
                      1. 政府規定「保底不課稅地板」（全戶 {result.totalPeople} 人 × 22 萬）
                    </span>
                    <span className="font-mono-num font-bold text-[#0F3D2E]">
                      {formatWan(result.basicLivingFloor)}
                    </span>
                  </div>
                  <div className="h-5 w-full overflow-hidden rounded-full bg-[#EFECE4]">
                    <div
                      className="h-full rounded-full bg-[#0F3D2E] transition-all duration-300"
                      style={{ width: `${floorPct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-bold text-[#2B2B2B]">
                      2. 您原本可扣項目合計（免稅額＋標扣/列舉＋其他特扣）
                    </span>
                    <span className="font-mono-num font-bold text-[#2B2B2B]">
                      {formatWan(result.basicLivingComparisonSum)}
                    </span>
                  </div>
                  <div className="flex h-5 w-full overflow-hidden rounded-full bg-[#EFECE4]">
                    <div
                      className="h-full bg-[#1E5631]/80 transition-all duration-300"
                      style={{ width: `${compPct}%` }}
                    />
                    {hasDiff && (
                      <div
                        className="h-full bg-[#C9A45C] transition-all duration-300"
                        style={{ width: `${Math.max(0, floorPct - compPct)}%` }}
                        title={`基本生活費差額補齊 ${formatWan(result.basicLivingDiff)}`}
                      />
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#666662]">
                    <span>註：「薪資所得特別扣除額」（每人最高 22.7 萬）另外獨立計算，不列入比較。</span>
                    {hasDiff ? (
                      <span className="font-mono-num font-bold text-[#8A6721]">
                        金色區段為政府自動補齊的差額：+{formatWan(result.basicLivingDiff)}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#1E5631]">
                        原本能扣的錢已超過保底地板，故差額為 0
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 《納保法》白話補充 */}
              <div className="rounded-xl border border-[#C9A45C]/45 bg-white p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6721]" aria-hidden="true" />
                  <div className="space-y-1 text-xs leading-relaxed text-[#2B2B2B] sm:text-sm">
                    <p>
                      <strong>為什麼要有這個計算？（《納稅者權利保護法》第 4 條）</strong>
                    </p>
                    <p className="text-[#666662]">
                      法律規定國家不能對「維持基本生活所需的費用」課稅。116 年每人基本生活費是 22 萬元，只要您全戶原本的免稅與扣除額低於「人數 × 22 萬」，少掉的那一段就會用「基本生活費差額」補齊扣抵。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
