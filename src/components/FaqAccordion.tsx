import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '什麼是「基本生活費差額」？為什麼有時候算出來是 0？',
    answer:
      '依《納稅者權利保護法》規定，政府保證每人至少有 22 萬元的基本生活費免稅（4 口之家就是 88 萬）。當您的「免稅額＋標準或列舉扣除額＋特定特別扣除額」加起來已經超過 88 萬時，代表原本的減稅額度已經夠高，因此不會再重複補差額（差額為 0）；若加起來低於 88 萬，系統就會自動補上差額讓您扣滿 88 萬。',
  },
  {
    question: '基本生活費比較項目包含哪些？「薪資特別扣除額」有算進去嗎？',
    answer:
      '納入比較的項目共有免稅額、一般扣除額（標準或列舉擇一），加上儲蓄投資、身心障礙、教育學費、幼兒學前、長期照顧與房屋租金支出這 6 項特別扣除額。「薪資所得特別扣除額」（每人最高 22.7 萬）不列入比較，可以額外獨立扣除。',
  },
  {
    question: '買房的「房貸利息」跟租屋的「房屋租金」怎麼算最划算？',
    answer:
      '房租支出屬於特別扣除額，每戶最高可扣 18 萬元（適用 12% 以下級距，並納入基本生活費比較）；而自用住宅房貸利息屬於列舉扣除額，每戶上限 30 萬元且須先減除儲蓄投資特別扣除額，加總其他列舉項目後若超過標準扣除額（單身 13.6 萬 / 夫妻 27.2 萬）選列舉才划算。本計算機的「進階扣除額與房產專區」會自動幫您比出最省稅的方式。',
  },
  {
    question: '家有 6 歲以下幼兒，可以同時用「未成年免稅額 15.15 萬」跟「幼兒學前扣除額」嗎？',
    answer:
      '可以！兩項可以疊加使用。116 年報稅時，每位 6 歲以下幼兒除了享有 15.15 萬未成年子女免稅額之外，還能再扣幼兒學前特別扣除額（第 1 胎 15 萬、第 2 胎起每人 22.5 萬），且已全面取消排富限制。',
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2DDD2] bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F3D2E]/10 text-[#0F3D2E]">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#2B2B2B] sm:text-xl">
                客戶最常問的報稅 4 大疑問
              </h2>
              <p className="text-xs text-[#666662] sm:text-sm">
                用白話文一次搞懂 116 年免稅額、基本生活費與租屋／房貸扣除規則
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E2DDD2] border-t border-[#E2DDD2]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0F3D2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D2E]"
                  >
                    <span className="text-sm font-bold text-[#2B2B2B] sm:text-base">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-[#0F3D2E]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-[#666662]" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-sm leading-relaxed text-[#666662]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
