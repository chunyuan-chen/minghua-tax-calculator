import { Check, Copy, RotateCcw } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface HeaderProps {
  copied: boolean;
  onCopySummary: () => void;
  onReset: () => void;
}

export function Header({ copied, onCopySummary, onReset }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2DDD2] bg-[#FBF9F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-2">
            <img
              src={BRAND_CONFIG.hbLogoPath}
              alt="住商不動產標誌"
              className="h-9 w-9 rounded-lg border border-[#E2DDD2] bg-white object-contain p-0.5 shadow-xs sm:h-10 sm:w-10"
            />
            <img
              src={BRAND_CONFIG.yuanzhanLogoPath}
              alt="遠展不動產標誌"
              className="h-9 w-9 rounded-lg border border-[#E2DDD2] bg-white object-contain p-0.5 shadow-xs sm:h-10 sm:w-10"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-xs font-semibold tracking-wide text-[#0F3D2E] sm:text-sm">
                {BRAND_CONFIG.storeName}
              </span>
              <span className="hidden rounded-full border border-[#C9A45C]/50 bg-[#C9A45C]/15 px-2 py-0.5 text-[11px] font-semibold text-[#8A6721] sm:inline-block">
                {BRAND_CONFIG.companyName}
              </span>
            </div>
            <h1 className="truncate text-sm font-bold text-[#2B2B2B] sm:text-base">
              116 年報稅試算機
              <span className="ml-2 hidden text-xs font-medium text-[#666662] md:inline">
                （申報 115 年度綜合所得稅）
              </span>
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#2B2B2B] transition-colors duration-200 hover:border-[#0F3D2E]/40 hover:bg-[#EFECE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] sm:text-sm"
            aria-label="重設試算條件"
          >
            <RotateCcw className="h-4 w-4 text-[#666662]" aria-hidden="true" />
            <span className="hidden sm:inline">重設條件</span>
          </button>

          <button
            type="button"
            onClick={onCopySummary}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#1E5631] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] focus-visible:ring-offset-2 sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                <span>已複製摘要</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span className="sm:hidden">複製</span>
                <span className="hidden sm:inline">複製試算結果</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
