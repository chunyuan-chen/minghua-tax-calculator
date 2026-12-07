import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '為什麼 116 年「基本生活費差額」數字變少，反而省更多稅？',
    answer:
      '因為基本生活費差額是政府「保底補齊」的機制。以二大二小家庭為例，116 年未成年子女免稅額從 9.7 萬大幅調高到 15.15 萬，原本就能扣的免稅額跳升了 12.7 萬，而 4 人基本生活費保底線從 85.2 萬提高到 88 萬（+2.8 萬），所以政府需要另外補貼的「差額」就從 20.2 萬縮小成 10.3 萬；但兩者加起來實質扣除的總額是從 85.2 萬增加到 88 萬，再加上雙薪薪資扣除多 1.8 萬，整體還是多出 4.6 萬免稅空間！',
  },
  {
    question: '基本生活費比較項目包含哪些？「薪資特別扣除額」有算進去嗎？',
    answer:
      '依《納稅者權利保護法施行細則》第 3 條，納入比較計算的項目共 8 大類：免稅額、一般扣除額（標準或列舉擇一）、儲蓄投資、身心障礙、教育學費、幼兒學前、長期照顧、以及房屋租金支出特別扣除額。「薪資所得特別扣除額」屬於成本性質，明確不列入比較，可以額外獨立減除。',
  },
  {
    question: '買房的「房貸利息」跟租屋的「房屋租金」怎麼算最划算？',
    answer:
      '房租支出自改列「特別扣除額」後，每戶最高可扣 18 萬元（設有 20% 稅率排富，且會納入基本生活費比較）；而自用住宅房貸利息屬於「列舉扣除額」，每戶上限 30 萬元且須先減除儲蓄投資特別扣除額，再與其他列舉項目相加，只有總額超過標準扣除額（單身 13.6 萬 / 夫妻 27.2 萬）時選列舉才划算。另外兩者在同年度通常不能重複申報，本計算機都會自動幫您比對哪一種最省稅。',
  },
  {
    question: '家有 6 歲以下幼兒，可以同時用「未成年免稅額 15.15 萬」跟「幼兒學前扣除額」嗎？',
    answer:
      '可以！兩項是可以疊加使用的。116 年報稅時，每位 6 歲以下幼兒除了享有提高後的 15.15 萬未成年子女免稅額之外，還能再扣幼兒學前特別扣除額（第 1 胎 15 萬、第 2 胎起每人 22.5 萬），而且目前已全面取消排富限制。',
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
                用白話文一次搞懂新制免稅額、基本生活費與不動產扣除額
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
