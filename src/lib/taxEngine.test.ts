import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TAX_INPUT,
  calculateTax116,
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

describe('calculateTax116 — 116 年報稅（115 年度所得）試算驗算', () => {
  it('1. 單身小資族（年薪 60 萬）', () => {
    const input = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 600_000,
    });
    const res = calculateTax116(input);

    expect(res.taxFreeThreshold).toBe(464_000);
    expect(res.basicLivingDiff).toBe(0);
    expect(res.netIncome).toBe(136_000);
    expect(res.taxRatePercent).toBe(5);
    expect(res.taxPayable).toBe(6_800);
  });

  it('2. 雙薪夫妻無子女（先生 90 萬 + 太太 60 萬 = 150 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 900_000,
      spouseSalary: 600_000,
    });
    const res = calculateTax116(input);

    expect(res.taxFreeThreshold).toBe(928_000);
    expect(res.basicLivingDiff).toBe(0);
    expect(res.netIncome).toBe(572_000);
    expect(res.taxRatePercent).toBe(5);
    expect(res.taxPayable).toBe(28_600);
  });

  it('3. 單薪夫妻免稅門檻（70.1 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 0,
    });
    const res = calculateTax116(input);

    expect(res.taxFreeThreshold).toBe(701_000);
    expect(res.netIncome).toBe(299_000);
    expect(res.taxPayable).toBe(14_950);
  });

  it('4. 二大二小雙薪家庭（國中小 7~17 歲，家庭年薪 180 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      children7To17: 2,
    });
    const res = calculateTax116(input);

    expect(res.totalExemption).toBe(505_000);
    expect(res.basicLivingFloor).toBe(880_000);
    expect(res.basicLivingComparisonSum).toBe(777_000);
    expect(res.basicLivingDiff).toBe(103_000);
    expect(res.taxFreeThreshold).toBe(1_334_000);
    expect(res.netIncome).toBe(466_000);
    expect(res.taxPayable).toBe(23_300);
  });

  it('5. 二大二小雙薪家庭（6 歲以下雙寶，家庭年薪 180 萬）', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      childrenUnder6: 2,
    });
    const res = calculateTax116(input);

    expect(res.preschoolDeduction).toBe(375_000);
    expect(res.basicLivingComparisonSum).toBe(1_152_000);
    expect(res.basicLivingDiff).toBe(0);
    expect(res.taxFreeThreshold).toBe(1_606_000);
    expect(res.netIncome).toBe(194_000);
    expect(res.taxPayable).toBe(9_700);
  });

  it('6. 自用住宅房貸利息列舉扣除：先減除儲蓄投資特扣，並與標準扣除額自動擇優', () => {
    const inputWinning = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 1_000_000,
      savingsInterest: 50_000,
      mortgageInterest: 250_000,
      otherItemized: 20_000,
    });
    const resWin = calculateTax116(inputWinning);
    expect(resWin.netMortgageDeduction).toBe(200_000);
    expect(resWin.itemizedTotal).toBe(220_000);
    expect(resWin.deductionMethod).toBe('itemized');
    expect(resWin.generalDeductionUsed).toBe(220_000);
    expect(resWin.itemizedAdvantageOverStandard).toBe(84_000);

    const inputStdBetter = makeInput({
      filingStatus: 'single',
      taxpayerSalary: 1_000_000,
      savingsInterest: 50_000,
      mortgageInterest: 150_000,
    });
    const resStd = calculateTax116(inputStdBetter);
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
    const resHigh = calculateTax116(highIncome);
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
    const resMid = calculateTax116(middleIncome);
    expect(resMid.isRentExcludedByWealthRule).toBe(false);
    expect(resMid.rentDeduction).toBe(180_000);
    expect(resMid.basicLivingComparisonSum).toBe(957_000);
    expect(resMid.basicLivingDiff).toBe(0);
  });

  it('8. 70 歲以上長輩免稅額與大專生教育學費', () => {
    const input = makeInput({
      filingStatus: 'married',
      taxpayerSalary: 1_200_000,
      spouseSalary: 800_000,
      collegeChildren: 1,
      senior70PlusDependents: 1,
    });
    const res = calculateTax116(input);

    expect(res.adultExemption).toBe(303_000);
    expect(res.seniorExemption).toBe(151_500);
    expect(res.educationDeduction).toBe(25_000);
    expect(res.basicLivingFloor).toBe(880_000);
    expect(res.basicLivingComparisonSum).toBe(751_500);
    expect(res.basicLivingDiff).toBe(128_500);
  });
});
