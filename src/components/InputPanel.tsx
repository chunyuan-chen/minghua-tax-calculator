import { useState } from 'react';
import {
  Building2,
  ChevronDown,
  ChevronUp,
  Home,
  Minus,
  Plus,
  SlidersHorizontal,
  Users,
  Wallet,
} from 'lucide-react';
import type { FilingStatus, TaxInput } from '../lib/taxEngine';
import { trackEvent } from '../lib/analytics';

interface InputPanelProps {
  input: TaxInput;
  onChange: (next: Partial<TaxInput>) => void;
}

interface StepperRowProps {
  label: string;
  hint: string;
  value: number;
  max?: number;
  onChange: (next: number) => void;
}

function StepperRow({ label, hint, value, max = 10, onChange }: StepperRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2DDD2] bg-[#FBF9F4] px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-[#2B2B2B]">{label}</div>
        <div className="text-xs text-[#666662]">{hint}</div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          disabled={value <= 0}
          aria-label={`減少${label}人數`}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E2DDD2] bg-white text-[#2B2B2B] transition-colors hover:border-[#0F3D2E] hover:bg-[#EFECE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="font-mono-num w-8 text-center text-base font-bold text-[#0F3D2E]">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`增加${label}人數`}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E2DDD2] bg-white text-[#2B2B2B] transition-colors hover:border-[#0F3D2E] hover:bg-[#EFECE4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

interface WanSliderFieldProps {
  id: string;
  label: string;
  hint?: string;
  valueNtd: number;
  maxWan: number;
  stepWan?: number;
  onChangeNtd: (ntd: number) => void;
}

function WanSliderField({
  id,
  label,
  hint,
  valueNtd,
  maxWan,
  stepWan = 5,
  onChangeNtd,
}: WanSliderFieldProps) {
  const valueWan = Math.round((valueNtd / 10_000) * 10) / 10;

  const handleNumericChange = (raw: string) => {
    if (raw === '') {
      onChangeNtd(0);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const clampedWan = Math.max(0, Math.min(2000, parsed));
    onChangeNtd(Math.round(clampedWan * 10_000));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#2B2B2B]">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <input
            id={id}
            type="number"
            min={0}
            max={2000}
            step={1}
            value={valueWan}
            onChange={(e) => handleNumericChange(e.target.value)}
            className="font-mono-num w-24 rounded-lg border border-[#E2DDD2] bg-white px-2.5 py-1.5 text-right text-sm font-bold text-[#0F3D2E] focus:border-[#0F3D2E] focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/20"
          />
          <span className="text-xs font-semibold text-[#666662]">萬元</span>
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label}滑桿`}
        min={0}
        max={maxWan}
        step={stepWan}
        value={Math.min(maxWan, valueWan)}
        onChange={(e) => onChangeNtd(Math.round(Number(e.target.value) * 10_000))}
        className="brand-slider w-full"
      />
      {hint && <p className="text-xs text-[#666662]">{hint}</p>}
    </div>
  );
}

export function InputPanel({ input, onChange }: InputPanelProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleFilingStatus = (status: FilingStatus) => {
    onChange({
      filingStatus: status,
      spouseSalary: status === 'single' ? 0 : input.spouseSalary,
    });
  };

  const activeAdvancedCount = [
    input.annualRent > 0,
    input.mortgageInterest > 0,
    input.otherItemized > 0,
    input.savingsInterest > 0,
    input.disabilityCount > 0,
    input.longTermCareCount > 0,
  ].filter(Boolean).length;

  const totalPeople =
    (input.filingStatus === 'married' ? 2 : 1) +
    input.childrenUnder6 +
    input.children7To17 +
    input.collegeChildren +
    input.generalDependents +
    input.senior70PlusDependents;

  return (
    <div className="space-y-5">
      {/* 1. 婚姻狀態與年收入 */}
      <div className="rounded-2xl border border-[#E2DDD2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-[#0F3D2E]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#2B2B2B]">申報身分與全年收入</h3>
          </div>
          <span className="text-xs text-[#666662]">可拉滑桿或直接輸入萬元</span>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-[#EFECE4] p-1">
          <button
            type="button"
            onClick={() => handleFilingStatus('single')}
            className={`min-h-[44px] cursor-pointer rounded-lg text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] ${
              input.filingStatus === 'single'
                ? 'bg-white text-[#0F3D2E] shadow-xs'
                : 'text-[#666662] hover:text-[#2B2B2B]'
            }`}
          >
            單身申報
          </button>
          <button
            type="button"
            onClick={() => handleFilingStatus('married')}
            className={`min-h-[44px] cursor-pointer rounded-lg text-sm font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] ${
              input.filingStatus === 'married'
                ? 'bg-white text-[#0F3D2E] shadow-xs'
                : 'text-[#666662] hover:text-[#2B2B2B]'
            }`}
          >
            已婚合併申報
          </button>
        </div>

        <div className="space-y-5">
          <WanSliderField
            id="taxpayer-salary"
            label="本人全年薪資收入"
            hint="享有薪資所得特別扣除額（每人最高 22.7 萬元）"
            valueNtd={input.taxpayerSalary}
            maxWan={400}
            stepWan={5}
            onChangeNtd={(ntd) => onChange({ taxpayerSalary: ntd })}
          />

          {input.filingStatus === 'married' && (
            <WanSliderField
              id="spouse-salary"
              label="配偶全年薪資收入"
              hint="若為單薪家庭請設為 0 萬元；雙薪夫妻可享雙份薪資扣除（合計最高 45.4 萬）"
              valueNtd={input.spouseSalary}
              maxWan={400}
              stepWan={5}
              onChangeNtd={(ntd) => onChange({ spouseSalary: ntd })}
            />
          )}

          <WanSliderField
            id="other-income"
            label="其他非薪資所得（選填，如租金、股利、執行業務）"
            hint="計入綜合所得總額，但不適用薪資特別扣除額"
            valueNtd={input.otherIncome}
            maxWan={300}
            stepWan={5}
            onChangeNtd={(ntd) => onChange({ otherIncome: ntd })}
          />
        </div>
      </div>

      {/* 2. 扶養親屬人數 */}
      <div className="rounded-2xl border border-[#E2DDD2] bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#0F3D2E]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#2B2B2B]">扶養親屬人數設定</h3>
          </div>
          <span className="rounded-full bg-[#EFECE4] px-2.5 py-0.5 text-xs font-semibold text-[#0F3D2E]">
            全戶 {totalPeople} 人
          </span>
        </div>

        <div className="space-y-2.5">
          <StepperRow
            label="6 歲以下幼兒"
            hint="免稅額 15.15 萬＋幼兒特扣（第 1 胎 15 萬、第 2 胎起 22.5 萬）"
            value={input.childrenUnder6}
            onChange={(val) => onChange({ childrenUnder6: val })}
          />
          <StepperRow
            label="7 ～ 17 歲未成年子女"
            hint="每人享有 15.15 萬元未成年子女免稅額"
            value={input.children7To17}
            onChange={(val) => onChange({ children7To17: val })}
          />
          <StepperRow
            label="18 歲以上大專在學子女"
            hint="一般免稅額 10.1 萬＋教育學費特別扣除額 2.5 萬／人"
            value={input.collegeChildren}
            onChange={(val) => onChange({ collegeChildren: val })}
          />
          <StepperRow
            label="一般成年受扶養親屬（未滿 70 歲）"
            hint="每人一般免稅額 10.1 萬元"
            value={input.generalDependents}
            onChange={(val) => onChange({ generalDependents: val })}
          />
          <StepperRow
            label="70 歲以上直系尊親屬"
            hint="長輩 1.5 倍免稅額，每人 15.15 萬元"
            value={input.senior70PlusDependents}
            onChange={(val) => onChange({ senior70PlusDependents: val })}
          />
        </div>
      </div>

      {/* 3. 進階特別扣除與房產專區（預設收合，畫面更清爽） */}
      <div className="rounded-2xl border border-[#E2DDD2] bg-white shadow-xs">
        <button
          type="button"
          onClick={() =>
            setShowAdvanced((prev) => {
              const next = !prev;
              if (next) trackEvent('toggle_advanced_housing');
              return next;
            })
          }
          aria-expanded={showAdvanced}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-5 text-left transition-colors hover:bg-[#FBF9F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C9A45C]/20 text-[#7A5918]">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-bold text-[#2B2B2B]">
                  進階扣除額與房產專區（租屋／房貸）
                </span>
                {activeAdvancedCount > 0 && (
                  <span className="rounded-full bg-[#0F3D2E] px-2 py-0.5 text-[11px] font-bold text-white">
                    已設定 {activeAdvancedCount} 項
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-xs text-[#666662]">
                點擊展開填寫：房屋租金 18 萬、房貸利息 30 萬自動比划算、長照、身障與儲蓄利息
              </div>
            </div>
          </div>
          {showAdvanced ? (
            <ChevronUp className="h-5 w-5 shrink-0 text-[#666662]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#666662]" aria-hidden="true" />
          )}
        </button>

        {showAdvanced && (
          <div className="space-y-5 border-t border-[#E2DDD2] p-5">
            {/* 不動產兩大專屬扣除 */}
            <div className="space-y-4 rounded-xl border border-[#0F3D2E]/20 bg-[#F7F5F0] p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F3D2E]">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>住商不動產客戶專屬：租屋 vs 買房房貸扣除檢核</span>
              </div>

              <WanSliderField
                id="annual-rent"
                label="【租屋族】全年房屋租金支出"
                hint="每戶上限 18 萬元（適用 12% 以下級距；依法須納入基本生活費比對）"
                valueNtd={input.annualRent}
                maxWan={36}
                stepWan={1}
                onChangeNtd={(ntd) => onChange({ annualRent: ntd })}
              />

              <div className="space-y-4 border-t border-[#E2DDD2] pt-4">
                <WanSliderField
                  id="mortgage-interest"
                  label="【有殼族】自用住宅房貸全年利息支出"
                  hint="上限 30 萬元，須先減除儲蓄利息後，再與標準扣除額自動比划算"
                  valueNtd={input.mortgageInterest}
                  maxWan={40}
                  stepWan={1}
                  onChangeNtd={(ntd) => onChange({ mortgageInterest: ntd })}
                />

                <WanSliderField
                  id="other-itemized"
                  label="其他列舉扣除額（保險費、捐贈、醫藥生育等）"
                  hint="會與淨房貸利息加總後，自動判斷「列舉」或「標準扣除」哪一種更省稅"
                  valueNtd={input.otherItemized}
                  maxWan={40}
                  stepWan={1}
                  onChangeNtd={(ntd) => onChange({ otherItemized: ntd })}
                />
              </div>
            </div>

            {/* 其他特別扣除額 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2B2B2B]">
                <Building2 className="h-4 w-4 text-[#0F3D2E]" aria-hidden="true" />
                <span>其他特別扣除額</span>
              </div>

              <WanSliderField
                id="savings-interest"
                label="銀行定存／儲蓄投資利息收入"
                hint="每戶最高可扣 27 萬元（若同時申報房貸利息列舉，依規定須先抵減房貸額度）"
                valueNtd={input.savingsInterest}
                maxWan={40}
                stepWan={1}
                onChangeNtd={(ntd) => onChange({ savingsInterest: ntd })}
              />

              <div className="grid grid-cols-1 gap-2.5">
                <StepperRow
                  label="身心障礙人數"
                  hint="每人 22.7 萬元（含納稅人、配偶與受扶養親屬）"
                  value={input.disabilityCount}
                  onChange={(val) => onChange({ disabilityCount: val })}
                />
                <StepperRow
                  label="符合長期照顧資格人數"
                  hint="每人定額 18 萬元（設有 20% 稅率排富門檻，系統自動檢核）"
                  value={input.longTermCareCount}
                  onChange={(val) => onChange({ longTermCareCount: val })}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
