import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  DEFAULT_TAX_INPUT,
  calculateTax116,
  formatNtd,
  formatWan,
  generateShareSummary,
  type ScenarioPreset,
  type TaxInput,
} from './lib/taxEngine';
import { Header } from './components/Header';
import { ScenarioPresets } from './components/ScenarioPresets';
import { InputPanel } from './components/InputPanel';
import { ResultDashboard } from './components/ResultDashboard';
import { BasicLivingVisualizer } from './components/BasicLivingVisualizer';
import { BracketChart } from './components/BracketChart';
import { FaqAccordion } from './components/FaqAccordion';
import { BrandFooter } from './components/BrandFooter';
import { trackEvent } from './lib/analytics';

export default function App() {
  const [input, setInput] = useState<TaxInput>(DEFAULT_TAX_INPUT);
  const [activePresetId, setActivePresetId] = useState<string | null>('family-school-180');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateTax116(input), [input]);
  const shareText = useMemo(
    () => generateShareSummary(input, result),
    [input, result]
  );

  const handleSelectPreset = (preset: ScenarioPreset) => {
    setInput(preset.input);
    setActivePresetId(preset.id);
    trackEvent('select_scenario', {
      scenario_id: preset.id,
      scenario_label: preset.label,
    });
  };

  const handleChangeInput = (next: Partial<TaxInput>) => {
    setInput((prev) => ({ ...prev, ...next }));
    setActivePresetId(null);
  };

  const handleReset = () => {
    setInput(DEFAULT_TAX_INPUT);
    setActivePresetId('family-school-180');
  };

  const handleCopySummary = async () => {
    trackEvent('copy_summary');
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#2B2B2B]">
      <Header
        copied={copied}
        onCopySummary={handleCopySummary}
        onReset={handleReset}
      />

      <main>
        <ScenarioPresets
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />

        {/* 核心互動試算區 */}
        <section className="py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <InputPanel input={input} onChange={handleChangeInput} />
              </div>
              <div className="lg:col-span-6">
                <ResultDashboard result={result} />
              </div>
            </div>
          </div>
        </section>

        <BasicLivingVisualizer result={result} />
        <BracketChart result={result} />
        <FaqAccordion />
      </main>

      <BrandFooter
        copied={copied}
        shareText={shareText}
        onCopySummary={handleCopySummary}
      />

      {/* 手機版底部固定試算總覽列 */}
      <div className="no-print fixed right-0 bottom-0 left-0 z-30 border-t border-[#0F3D2E]/20 bg-[#0F3D2E] px-4 py-3 text-white shadow-[0_-4px_16px_rgba(0,0,0,0.12)] lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-white/75">116 年預估應納稅額</div>
            <div className="font-mono-num text-lg font-extrabold text-white">
              {formatNtd(result.taxPayable)}{' '}
              <span className="text-xs font-normal text-white/80">元</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-[#C9A45C]/50 bg-white/10 px-3 py-1.5">
            <ShieldCheck className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
            <div className="text-right">
              <div className="text-[10px] text-[#C9A45C]">
                適用 {result.taxRatePercent}% 級距
              </div>
              <div className="font-mono-num text-xs font-bold text-[#F5D68E]">
                免稅門檻 {formatWan(result.taxFreeThreshold)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
