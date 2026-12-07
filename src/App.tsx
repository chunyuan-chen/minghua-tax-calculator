import { useMemo, useState } from 'react';
import { TrendingDown } from 'lucide-react';
import {
  DEFAULT_TAX_INPUT,
  compareTaxYears,
  formatNtd,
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

export default function App() {
  const [input, setInput] = useState<TaxInput>(DEFAULT_TAX_INPUT);
  const [activePresetId, setActivePresetId] = useState<string | null>('family-school-180');
  const [showYear117, setShowYear117] = useState(false);
  const [copied, setCopied] = useState(false);

  const comparison = useMemo(() => compareTaxYears(input), [input]);
  const shareText = useMemo(
    () => generateShareSummary(input, comparison),
    [input, comparison]
  );

  const handleSelectPreset = (preset: ScenarioPreset) => {
    setInput(preset.input);
    setActivePresetId(preset.id);
  };

  const handleChangeInput = (next: Partial<TaxInput>) => {
    setInput((prev) => ({ ...prev, ...next }));
    setActivePresetId(null);
  };

  const handleReset = () => {
    setInput(DEFAULT_TAX_INPUT);
    setActivePresetId('family-school-180');
    setShowYear117(false);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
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
              <div className="lg:col-span-6 xl:col-span-6">
                <InputPanel
                  input={input}
                  showYear117={showYear117}
                  onToggleYear117={setShowYear117}
                  onChange={handleChangeInput}
                />
              </div>
              <div className="lg:col-span-6 xl:col-span-6">
                <ResultDashboard comparison={comparison} showYear117={showYear117} />
              </div>
            </div>
          </div>
        </section>

        <BasicLivingVisualizer comparison={comparison} />
        <BracketChart comparison={comparison} />
        <FaqAccordion />
      </main>

      <BrandFooter
        copied={copied}
        shareText={shareText}
        onCopySummary={handleCopySummary}
      />

      {/* 手機版底部固定省稅總覽列 */}
      <div className="no-print fixed right-0 bottom-0 left-0 z-30 border-t border-[#0F3D2E]/20 bg-[#0F3D2E] px-4 py-3 text-white shadow-[0_-4px_16px_rgba(0,0,0,0.12)] lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-white/75">116 年預估應納稅額</div>
            <div className="font-mono-num text-lg font-extrabold text-white">
              {formatNtd(comparison.y116.taxPayable)}{' '}
              <span className="text-xs font-normal text-white/80">元</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-[#C9A45C]/50 bg-white/10 px-3 py-1.5">
            <TrendingDown className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
            <div className="text-right">
              <div className="text-[10px] text-[#C9A45C]">相比 115 年</div>
              <div className="font-mono-num text-sm font-bold text-[#F5D68E]">
                {comparison.taxSaved116vs115 > 0
                  ? `省 ${formatNtd(comparison.taxSaved116vs115)} 元`
                  : comparison.taxSaved116vs115 === 0
                    ? '持平 0 元'
                    : `多 ${formatNtd(Math.abs(comparison.taxSaved116vs115))} 元`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
