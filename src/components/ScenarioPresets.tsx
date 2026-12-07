import { Baby, Briefcase, GraduationCap, HeartHandshake, Sparkles, User, Users } from 'lucide-react';
import { SCENARIO_PRESETS, type ScenarioPreset } from '../lib/taxEngine';

interface ScenarioPresetsProps {
  activePresetId: string | null;
  onSelectPreset: (preset: ScenarioPreset) => void;
}

function getPresetIcon(id: string) {
  switch (id) {
    case 'single-60':
      return <User className="h-4 w-4" aria-hidden="true" />;
    case 'couple-dual-150':
      return <Users className="h-4 w-4" aria-hidden="true" />;
    case 'couple-single-100':
      return <Briefcase className="h-4 w-4" aria-hidden="true" />;
    case 'family-school-180':
      return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
    case 'family-preschool-180':
      return <Baby className="h-4 w-4" aria-hidden="true" />;
    case 'three-gen-senior':
      return <HeartHandshake className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Users className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ScenarioPresets({ activePresetId, onSelectPreset }: ScenarioPresetsProps) {
  return (
    <section className="border-b border-[#E2DDD2] bg-gradient-to-b from-[#F7F5F0] to-[#FBF9F4] py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/60 bg-[#C9A45C]/15 px-3 py-1 text-xs font-semibold text-[#7A5918]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>財政部 116 年報稅新制亮點：未成年子女免稅額調高至 15.15 萬</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0F3D2E] sm:text-3xl">
              一分鐘試算：明年報稅可以多省多少錢？
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#666662] sm:text-base">
              點選下方最貼近您家庭狀況的情境卡片，再微調年薪與房租／房貸條件，馬上對照
              <strong className="font-semibold text-[#2B2B2B]"> 115 年舊制 </strong>
              與
              <strong className="font-semibold text-[#0F3D2E]"> 116 年新制 </strong>
              的實質省稅金額與基本生活費保底差額。
            </p>
          </div>
          <div className="text-xs font-medium text-[#666662]">
            步驟一：先點一個常見家庭情境快速帶入
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENARIO_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E] ${
                  isActive
                    ? 'border-[#0F3D2E] bg-white shadow-md ring-2 ring-[#0F3D2E]/15'
                    : 'border-[#E2DDD2] bg-white/85 hover:border-[#0F3D2E]/40 hover:bg-white hover:shadow-sm'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#0F3D2E] text-white'
                      : 'bg-[#EFECE4] text-[#0F3D2E] group-hover:bg-[#0F3D2E]/10'
                  }`}
                >
                  {getPresetIcon(preset.id)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-sm font-bold text-[#2B2B2B] sm:text-base">
                      {preset.label}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums ${
                        isActive
                          ? 'bg-[#C9A45C]/25 text-[#7A5918]'
                          : 'bg-[#F7F5F0] text-[#666662]'
                      }`}
                    >
                      {preset.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#666662]">{preset.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
