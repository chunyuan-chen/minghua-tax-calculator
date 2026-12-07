import { Info, Layers, Scale } from 'lucide-react';
import { formatWan, type TaxComparisonResult } from '../lib/taxEngine';

interface BasicLivingVisualizerProps {
  comparison: TaxComparisonResult;
}

export function BasicLivingVisualizer({ comparison }: BasicLivingVisualizerProps) {
  const { y115, y116 } = comparison;
  const maxScale = Math.max(
    y116.basicLivingFloor,
    y116.basicLivingComparisonSum,
    y115.basicLivingFloor,
    1
  );

  const floorPct = Math.min(100, Math.round((y116.basicLivingFloor / maxScale) * 100));
  const compPct = Math.min(
    100,
    Math.round((y116.basicLivingComparisonSum / maxScale) * 100)
  );

  const hasDiff = y116.basicLivingDiff > 0;
  const bothYearsHaveDiff = y115.basicLivingDiff > 0 && y116.basicLivingDiff > 0;
  const diffShrank = y116.basicLivingDiff < y115.basicLivingDiff;

  return (
    <section className="print-break-inside-avoid py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F3D2E]/10 text-[#0F3D2E]">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#2B2B2B] sm:text-xl">
                  白話圖解：什麼是「基本生活費保底地板」？
                </h2>
                <p className="text-xs text-[#666662] sm:text-sm">
                  依《納稅者權利保護法》第 4 條與施行細則第 3 條規定自動檢核
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#E2DDD2] bg-[#F7F5F0] px-3 py-1 text-xs font-semibold text-[#0F3D2E] sm:self-auto">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              全戶 {y116.totalPeople} 人 × 22 萬 ＝ 保底 {formatWan(y116.basicLivingFloor)}
            </span>
          </div>

          {/* 兩條對比進度條 */}
          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-bold text-[#0F3D2E]">
                  1. 政府規定「保底不課稅地板」（{y116.totalPeople} 人 × 22 萬）
                </span>
                <span className="font-mono-num font-bold text-[#0F3D2E]">
                  {formatWan(y116.basicLivingFloor)}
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
                  2. 您原本可扣項目合計（免稅額＋標扣/列舉＋儲蓄/身障/教育/幼兒/長照/房租）
                </span>
                <span className="font-mono-num font-bold text-[#2B2B2B]">
                  {formatWan(y116.basicLivingComparisonSum)}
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
                    title={`基本生活費差額補齊 ${formatWan(y116.basicLivingDiff)}`}
                  />
                )}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#666662]">
                <span>註：依規定「薪資所得特別扣除額」不列入比較，可額外獨立扣除。</span>
                {hasDiff ? (
                  <span className="font-mono-num font-bold text-[#8A6721]">
                    金色區段為政府幫您補齊的差額：+{formatWan(y116.basicLivingDiff)}
                  </span>
                ) : (
                  <span className="font-semibold text-[#1E5631]">
                    已超過保底地板，差額為 0（不重複扣）
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 白話動態診斷框 */}
          <div className="mt-6 rounded-xl border border-[#C9A45C]/45 bg-[#FBF9F4] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6721]" aria-hidden="true" />
              <div className="space-y-1.5 text-sm leading-relaxed text-[#2B2B2B]">
                {hasDiff ? (
                  <>
                    <p>
                      <strong>目前系統為您補上 {formatWan(y116.basicLivingDiff)} 差額：</strong>
                      因為您原本的免稅額與比較扣除額合計（{formatWan(y116.basicLivingComparisonSum)}
                      ）低於 116 年 {y116.totalPeople} 口之家的保底線（
                      {formatWan(y116.basicLivingFloor)}），政府會自動補差額讓您扣滿{' '}
                      <strong>{formatWan(y116.basicLivingFloor)}</strong>。
                    </p>
                    {bothYearsHaveDiff && diffShrank && (
                      <p className="text-xs text-[#666662] sm:text-sm">
                        為什麼 116 年差額（{formatWan(y116.basicLivingDiff)}）看起來比 115 年（
                        {formatWan(y115.basicLivingDiff)}）少？因為 116 年未成年子女免稅額大漲至
                        15.15 萬，原本就能扣的額度大幅提高，實際扣掉的總金額其實從{' '}
                        <strong className="text-[#0F3D2E]">
                          {formatWan(y115.basicLivingFloor)} 增加到 {formatWan(y116.basicLivingFloor)}
                        </strong>
                        ，絕不是變少喔！
                      </p>
                    )}
                  </>
                ) : (
                  <p>
                    <strong>您的扣除額已經超過保底線（差額為 0）：</strong>
                    代表您現有的免稅額、標準／列舉扣除額加上特別扣除額合計（
                    {formatWan(y116.basicLivingComparisonSum)}）已高於政府規定的保底線（
                    {formatWan(y116.basicLivingFloor)}
                    ）。因此 116 年新增或調高的免稅額（例如未成年子女 15.15 萬），每一塊錢都會
                    <strong> 100% 全額反映在您的省稅金額上</strong>，不會被基本生活費差額抵銷！
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
