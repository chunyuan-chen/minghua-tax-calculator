import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TAX_INPUT,
  calculateYearTax,
  compareTaxYears,
  type TaxInput,
} from './taxEngine';

const makeInput = (overrides: Partial<TaxInput>): TaxInput => ({
  ...DEFAULT_TAX_INPUT,
  taxpayerSalary: 0,
  spouseSalary: 0,
  otherIncome: 0,
  childrenUnder6: 0,
  children7To17: 0,
  collegeChildren: 0,
  generalDependents: 0,
  senior70PlusDependents: 0,
  savingsInterest: 0,
  disabilityCount: 0,
  longTermCareCount: 0,
  annualRent: 0,
  mortgageInterest: 0,
  otherItemized: 0,
  ...overrides,
});

describe('taxEngine 115 vs 116 ROC comprehensive income tax calculations', () => {
  it('1. 單身小資族（年薪 60 萬）', () => {
    const input = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 600_000,
    });
    const res = compareTaxYears(input);

    expect(res.y115.taxFreeThreshold).toBe(446_000);
    expect(res.y115.netIncome).toBe(154_000);
    expect(res.y115.taxPayable).toBe(7_700);

    expect(res.y116.taxFreeThreshold).toBe(464_000);
    expect(res.y116.basicLivingDiff).toBe(0);
    expect(res.y116.netIncome).toBe(136_000);
    expect(res.y116.taxPayable).toBe(6_800);
    expect(res.taxSaved116vs115).toBe(900);
    expect(res.didDropBracket).toBe(false);
  });

  it('2. 雙薪夫妻無子女（先生 90 萬 + 太太 60 萬 = 150 萬）成功從 12% 降回 5%', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 900_000,
      spouseSalary: 600_000,
    });
    const res = compareTaxYears(input);

    expect(res.y115.taxFreeThreshold).toBe(892_000);
    expect(res.y115.netIncome).toBe(608_000);
    expect(res.y115.taxRatePercent).toBe(12);
    expect(res.y115.taxPayable).toBe(31_660);

    expect(res.y116.taxFreeThreshold).toBe(928_000);
    expect(res.y116.basicLivingDiff).toBe(0);
    expect(res.y116.netIncome).toBe(572_000);
    expect(res.y116.taxRatePercent).toBe(5);
    expect(res.y116.taxPayable).toBe(28_600);

    expect(res.taxSaved116vs115).toBe(3_060);
    expect(res.didDropBracket).toBe(true);
  });

  it('3. 單薪夫妻免稅門檻（115 年 67.4 萬 → 116 年 70.1 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 0,
    });
    const res = compareTaxYears(input);

    expect(res.y115.taxFreeThreshold).toBe(674_000);
    expect(res.y116.taxFreeThreshold).toBe(701_000);
    expect(res.thresholdDiff116vs115).toBe(27_000);
  });

  it('4. 二大二小雙薪家庭（國中小 7~17 歲，家庭年薪 180 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      children7To17: 2,
    });
    const res = compareTaxYears(input);

    expect(res.y115.basicLivingFloor).toBe(852_000);
    expect(res.y115.basicLivingComparisonSum).toBe(650_000);
    expect(res.y115.basicLivingDiff).toBe(202_000);
    expect(res.y115.taxFreeThreshold).toBe(1_288_000);
    expect(res.y115.taxPayable).toBe(25_600);

    expect(res.y116.totalExemption).toBe(505_000);
    expect(res.y116.basicLivingFloor).toBe(880_000);
    expect(res.y116.basicLivingComparisonSum).toBe(777_000);
    expect(res.y116.basicLivingDiff).toBe(103_000);
    expect(res.y116.taxFreeThreshold).toBe(1_334_000);
    expect(res.y116.netIncome).toBe(466_000);
    expect(res.y116.taxPayable).toBe(23_300);
  });

  it('5. 二大二小雙薪家庭（6 歲以下雙寶，家庭年薪 180 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      childrenUnder6: 2,
    });
    const res = compareTaxYears(input);

    expect(res.y116.preschoolDeduction).toBe(375_000);
    expect(res.y116.basicLivingComparisonSum).toBe(1_152_000);
    expect(res.y116.basicLivingDiff).toBe(0);
    expect(res.y116.taxFreeThreshold).toBe(1_606_000);
    expect(res.y116.netIncome).toBe(194_000);
    expect(res.y116.taxPayable).toBe(9_700);
  });

  it('6. 自用住宅房貸利息列舉扣除：自動先減除儲蓄投資特扣，並與標準扣除額擇優', () => {
    // 單身標準扣除 13.6 萬；房貸利息 25 萬、儲蓄 5 萬 -> 淨房貸 20 萬 + 其他列舉 2 萬 = 22 萬 > 13.6 萬
    const inputWinning = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 1_000_000,
      savingsInterest: 50_000,
      mortgageInterest: 250_000,
      otherItemized: 20_000,
    });
    const resWin = calculateYearTax(inputWinning, 116);
    expect(resWin.netMortgageDeduction).toBe(200_000);
    expect(resWin.itemizedTotal).toBe(220_000);
    expect(resWin.deductionMethod).toBe('itemized');
    expect(resWin.generalDeductionUsed).toBe(220_000);
    expect(resWin.itemizedAdvantageOverStandard).toBe(84_000);

    // 若房貸利息 15 萬但儲蓄 5 萬 -> 淨房貸 10 萬 < 單身標扣 13.6 萬 -> 自動選標扣
    const inputStdBetter = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 1_000_000,
      savingsInterest: 50_000,
      mortgageInterest: 150_000,
    });
    const resStd = calculateYearTax(inputStdBetter, 116);
    expect(resStd.deductionMethod).toBe('standard');
    expect(resStd.generalDeductionUsed).toBe(136_000);
  });

  it('7. 房屋租金 18 萬與長照 18 萬：於 20% 級距自動觸發排富，12% 以下正常扣除且租金納入基本生活費比較', () => {
    const highIncome = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 3_000_000,
      annualRent: 180_000,
      longTermCareCount: 1,
      senior70PlusDependents: 1,
    });
    const resHigh = calculateYearTax(highIncome, 116);
    expect(resHigh.bracket.rate).toBeGreaterThanOrEqual(0.2);
    expect(resHigh.isRentExcludedByWealthRule).toBe(true);
    expect(resHigh.isLongTermCareExcludedByWealthRule).toBe(true);
    expect(resHigh.rentDeduction).toBe(0);
    expect(resHigh.longTermCareDeduction).toBe(0);

    const middleIncome = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 600_000,
      children7To17: 2,
      annualRent: 180_000,
    });
    const resMid = calculateYearTax(middleIncome, 116);
    expect(resMid.isRentExcludedByWealthRule).toBe(false);
    expect(resMid.rentDeduction).toBe(180_000);
    // 2A2C comparison without rent = 777k; with 180k rent = 957k > 880k -> diff = 0
    expect(resMid.basicLivingComparisonSum).toBe(957_000);
    expect(resMid.basicLivingDiff).toBe(0);
  });

  it('8. 70 歲以上長輩免稅額、大專生教育學費及 117 年自訂基本生活費', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_200_000,
      spouseSalary: 800_000,
      collegeChildren: 1,
      senior70PlusDependents: 1,
      customBasicLiving117: 230_000,
    });
    const res = compareTaxYears(input);

    // 116: 3 adults (2+1 college) = 303k, 1 senior = 151.5k -> total exemption = 454.5k
    expect(res.y116.adultExemption).toBe(303_000);
    expect(res.y116.seniorExemption).toBe(151_500);
    expect(res.y116.educationDeduction).toBe(25_000);
    // 116 basic living: 4 * 220k = 880k vs (454.5k + 272k + 25k = 751.5k) -> diff = 128.5k
    expect(res.y116.basicLivingDiff).toBe(128_500);

    // 117 custom basic living 230k: 4 * 230k = 920k vs 751.5k -> diff = 168.5k
    expect(res.y117.basicLivingFloor).toBe(920_000);
    expect(res.y117.basicLivingDiff).toBe(168_500);
  });
});
