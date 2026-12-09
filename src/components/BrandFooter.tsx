import { Check, Copy, MapPin, MessageCircle, Phone, Printer, Share2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { trackEvent } from '../lib/analytics';

interface BrandFooterProps {
  copied: boolean;
  shareText: string;
  onCopySummary: () => void;
}

export function BrandFooter({ copied, shareText, onCopySummary }: BrandFooterProps) {
  const lineShareHref = `https://line.me/R/msg/text/?${encodeURIComponent(shareText)}`;

  return (
    <footer className="border-t border-[#E2DDD2] bg-[#F7F5F0] pt-8 pb-28 sm:pt-10 lg:pb-12">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* 分享與輸出按鈕列 */}
        <div className="no-print flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E2DDD2] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="text-base font-bold text-[#2B2B2B] sm:text-lg">
              把試算結果存下來，或傳給家人一起討論
            </h3>
            <p className="mt-0.5 text-xs text-[#666662] sm:text-sm">
              支援一鍵複製純文字明細、直接透過 LINE 傳送，或列印／另存成 PDF 檔案。
            </p>
          </div>
          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
            <button
              type="button"
              onClick={onCopySummary}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0F3D2E] bg-white px-4 py-2.5 text-sm font-bold text-[#0F3D2E] transition-colors hover:bg-[#0F3D2E]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] sm:flex-initial"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#1E5631]" aria-hidden="true" />
                  <span>已複製明細</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>複製試算文字</span>
                </>
              )}
            </button>

            <a
              href={lineShareHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('share_line_result')}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#06C755] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06C755] sm:flex-initial"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>LINE 分享結果</span>
            </a>

            <button
              type="button"
              onClick={() => {
                trackEvent('print_pdf');
                window.print();
              }}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E2DDD2] bg-[#FBF9F4] px-4 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:bg-[#EFECE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E]"
            >
              <Printer className="h-4 w-4 text-[#666662]" aria-hidden="true" />
              <span>列印 / 存成 PDF</span>
            </button>
          </div>
        </div>

        {/* 雙 Logo 品牌顧問卡片 */}
        <div className="overflow-hidden rounded-2xl border border-[#0F3D2E]/20 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E2DDD2] bg-[#0F3D2E] p-6 text-white lg:col-span-7 lg:border-r lg:border-b-0 sm:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={BRAND_CONFIG.hbLogoPath}
                    alt="住商不動產標誌"
                    className="h-14 w-14 rounded-xl bg-white object-contain p-1 shadow-md sm:h-16 sm:w-16"
                  />
                  <img
                    src={BRAND_CONFIG.yuanzhanLogoPath}
                    alt="遠展不動產標誌"
                    className="h-14 w-14 rounded-xl bg-white object-contain p-1 shadow-md sm:h-16 sm:w-16"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#C9A45C]">
                    {BRAND_CONFIG.companyName} ・ {BRAND_CONFIG.slogan}
                  </div>
                  <h3 className="mt-0.5 text-xl font-extrabold text-white sm:text-2xl">
                    {BRAND_CONFIG.storeName}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-white/85">
                買房、換屋、租屋節稅或房屋重購退稅、遺贈與房地合一規劃有疑問嗎？歡迎隨時聯繫陳店長或預約來店喝茶聊聊，為您的家庭資產做最安心的把關。
              </p>

              <div className="flex items-center gap-2 text-xs text-white/80 sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>{BRAND_CONFIG.address}</span>
              </div>
            </div>

            <div className="no-print flex flex-col justify-center gap-3 bg-[#FBF9F4] p-6 lg:col-span-5 sm:p-8">
              <div className="text-xs font-bold tracking-wide text-[#0F3D2E]">
                免費買賣・租賃・不動產稅務諮詢
              </div>

              <a
                href={BRAND_CONFIG.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_line_consult')}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#06C755] px-5 py-3 text-base font-bold text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06C755]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>加 LINE 免費線上諮詢</span>
              </a>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={BRAND_CONFIG.managerTelHref}
                  onClick={() => trackEvent('click_phone_call', { target: 'manager' })}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0F3D2E]/30 bg-white px-4 py-2.5 text-sm font-bold text-[#0F3D2E] transition-colors hover:border-[#0F3D2E] hover:bg-[#0F3D2E]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {BRAND_CONFIG.managerTitle} {BRAND_CONFIG.managerPhone}
                  </span>
                </a>

                <a
                  href={BRAND_CONFIG.officeTelHref}
                  onClick={() => trackEvent('click_phone_call', { target: 'office' })}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E2DDD2] bg-white px-4 py-2.5 text-sm font-bold text-[#2B2B2B] transition-colors hover:border-[#0F3D2E]/40 hover:bg-[#EFECE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E]"
                >
                  <Phone className="h-4 w-4 text-[#666662]" aria-hidden="true" />
                  <span>分店 {BRAND_CONFIG.officePhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 免責聲明 */}
        <div className="text-center text-xs leading-relaxed text-[#666662]">
          <p>
            試算依據：財政部公告之 115 年度（116 年 5 月報稅適用）綜合所得稅免稅額、扣除額、課稅級距及《納稅者權利保護法》基本生活費標準。
          </p>
          <p className="mt-1">
            本工具僅供家庭財務規劃試算參考，未包含基本稅額（最低稅負制）、股利分開計稅 28% 或其他特殊減免情境，實際應納稅額仍以國稅局核定為準。
          </p>
        </div>
      </div>
    </footer>
  );
}
