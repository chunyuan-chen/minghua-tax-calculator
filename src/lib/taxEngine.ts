export type FilingStatus = 'single' | 'married';
export type TaxYearKey = 115 | 116 | 117;

export interface TaxBracket {
  level: number;
  maxNetIncome: number | null; // null represents infinity (top bracket)
  rate: number;
  progressiveDiff: number;
  label: string;
}

export interface YearTaxConfig {
  filingYear: TaxYearKey;
  incomeYear: number;
  title: string;
  subtitle: string;
  generalExemption: number;
  minorExemption: number;
  senior70Exemption: number;
  standardDeductionSingle: number;
  standardDeductionMarried: number;
  salaryDeductionCap: number;
  disabilityDeduction: number;
  basicLivingPerPerson: number;
  educationDeductionPerStudent: number;
  savingsCap: number;
  longTermCarePerPerson: number;
  rentCap: number;
  mortgageCap: number;
  preschoolFirstChild: number;
  preschoolSubsequentChild: number;
  brackets: TaxBracket[];
}

export const TAX_YEAR_CONFIGS: Record<TaxYearKey, YearTaxConfig> = {
  115: {
    filingYear: 115,
    incomeYear: 114,
    title: '115 年報稅',
    subtitle: '申報 114 年度所得',
    generalExemption: 97_000,
    minorExemption: 97_000,
    senior70Exemption: 145_500,
    standardDeductionSingle: 131_000,
    standardDeductionMarried: 262_000,
    salaryDeductionCap: 218_000,
    disabilityDeduction: 218_000,
    basicLivingPerPerson: 213_000,
    educationDeductionPerStudent: 25_000,
    savingsCap: 270_000,
    longTermCarePerPerson: 180_000,
    rentCap: 180_000,
    mortgageCap: 300_000,
    preschoolFirstChild: 150_000,
    preschoolSubsequentChild: 225_000,
    brackets: [
      { level: 1, maxNetIncome: 590_000, rate: 0.05, progressiveDiff: 0, label: '0 ～ 59 萬' },
      { level: 2, maxNetIncome: 1_330_000, rate: 0.12, progressiveDiff: 41_300, label: '59 ～ 133 萬' },
      { level: 3, maxNetIncome: 2_660_000, rate: 0.2, progressiveDiff: 147_700, label: '133 ～ 266 萬' },
      { level: 4, maxNetIncome: 4_980_000, rate: 0.3, progressiveDiff: 413_700, label: '266 ～ 498 萬' },
      { level: 5, maxNetIncome: null, rate: 0.4, progressiveDiff: 911_700, label: '498 萬以上' },
    ],
  },
  116: {
    filingYear: 116,
    incomeYear: 115,
    title: '116 年報稅（新制）',
    subtitle: '申報 115 年度所得',
    generalExemption: 101_000,
    minorExemption: 151_500,
    senior70Exemption: 151_500,
    standardDeductionSingle: 136_000,
    standardDeductionMarried: 272_000,
    salaryDeductionCap: 227_000,
    disabilityDeduction: 227_000,
    basicLivingPerPerson: 220_000,
    educationDeductionPerStudent: 25_000,
    savingsCap: 270_000,
    longTermCarePerPerson: 180_000,
    rentCap: 180_000,
    mortgageCap: 300_000,
    preschoolFirstChild: 150_000,
    preschoolSubsequentChild: 225_000,
    brackets: [
      { level: 1, maxNetIncome: 610_000, rate: 0.05, progressiveDiff: 0, label: '0 ～ 61 萬' },
      { level: 2, maxNetIncome: 1_380_000, rate: 0.12, progressiveDiff: 42_700, label: '61 ～ 138 萬' },
      { level: 3, maxNetIncome: 2_770_000, rate: 0.2, progressiveDiff: 153_100, label: '138 ～ 277 萬' },
      { level: 4, maxNetIncome: 5_190_000, rate: 0.3, progressiveDiff: 430_100, label: '277 ～ 519 萬' },
      { level: 5, maxNetIncome: null, rate: 0.4, progressiveDiff: 949_100, label: '519 萬以上' },
    ],
  },
  117: {
    filingYear: 117,
    incomeYear: 116,
    title: '117 年預估',
    subtitle: '申報 116 年度所得（基本生活費待公告）',
    generalExemption: 101_000,
    minorExemption: 151_500,
    senior70Exemption: 151_500,
    standardDeductionSingle: 136_000,
    standardDeductionMarried: 272_000,
    salaryDeductionCap: 227_000,
    disabilityDeduction: 227_000,
    basicLivingPerPerson: 220_000,
    educationDeductionPerStudent: 25_000,
    savingsCap: 270_000,
    longTermCarePerPerson: 180_000,
    rentCap: 180_000,
    mortgageCap: 300_000,
    preschoolFirstChild: 150_000,
    preschoolSubsequentChild: 225_000,
    brackets: [
      { level: 1, maxNetIncome: 610_000, rate: 0.05, progressiveDiff: 0, label: '0 ～ 61 萬' },
      { level: 2, maxNetIncome: 1_380_000, rate: 0.12, progressiveDiff: 42_700, label: '61 ～ 138 萬' },
      { level: 3, maxNetIncome: 2_770_000, rate: 0.2, progressiveDiff: 153_100, label: '138 ～ 277 萬' },
      { level: 4, maxNetIncome: 5_190_000, rate: 0.3, progressiveDiff: 430_100, label: '277 ～ 519 萬' },
      { level: 5, maxNetIncome: null, rate: 0.4, progressiveDiff: 949_100, label: '519 萬以上' },
    ],
  },
};

export interface TaxInput {
  filingStatus: FilingStatus;
  taxpayerSalary: number;
  spouseSalary: number;
  otherIncome: number;
  childrenUnder6: number;
  children7To17: number;
  collegeChildren: number;
  generalDependents: number;
  senior70PlusDependents: number;
  savingsInterest: number;
  disabilityCount: number;
  longTermCareCount: number;
  annualRent: number;
  mortgageInterest: number;
  otherItemized: number;
  customBasicLiving117: number;
}

export const DEFAULT_TAX_INPUT: TaxInput = {
  filingStatus: 'married',
  taxpayerSalary: 1_000_000,
  spouseSalary: 800_000,
  otherIncome: 0,
  childrenUnder6: 0,
  children7To17: 2,
  collegeChildren: 0,
  generalDependents: 0,
  senior70PlusDependents: 0,
  savingsInterest: 0,
  disabilityCount: 0,
  longTermCareCount: 0,
  annualRent: 0,
  mortgageInterest: 0,
  otherItemized: 0,
  customBasicLiving117: 220_000,
};

export interface ScenarioPreset {
  id: string;
  label: string;
  tag: string;
  summary: string;
  input: TaxInput;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'single-60',
    label: '單身小資族',
    tag: '年薪 60 萬',
    summary: '1 人申報・標準扣除額',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'single',
      taxpayerSalary: 600_000,
      spouseSalary: 0,
      children7To17: 0,
    },
  },
  {
    id: 'couple-dual-150',
    label: '雙薪頂客夫妻',
    tag: '年薪 150 萬',
    summary: '90 萬＋60 萬・壓線省級距',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'married',
      taxpayerSalary: 900_000,
      spouseSalary: 600_000,
      children7To17: 0,
    },
  },
  {
    id: 'couple-single-100',
    label: '單薪夫妻家庭',
    tag: '年薪 100 萬',
    summary: '2 人免稅額・單人薪資扣除',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 0,
      children7To17: 0,
    },
  },
  {
    id: 'family-school-180',
    label: '二大二小・國中小',
    tag: '年薪 180 萬',
    summary: '7～17 歲雙寶・15.15 萬新制',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      children7To17: 2,
    },
  },
  {
    id: 'family-preschool-180',
    label: '二大二小・6 歲以下',
    tag: '年薪 180 萬',
    summary: '第 1 胎 15 萬＋第 2 胎 22.5 萬',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'married',
      taxpayerSalary: 1_000_000,
      spouseSalary: 800_000,
      childrenUnder6: 2,
      children7To17: 0,
    },
  },
  {
    id: 'three-gen-senior',
    label: '三代同堂・扶養長輩',
    tag: '年薪 220 萬',
    summary: '1 位 70 歲長輩＋長照＋1 未成年',
    input: {
      ...DEFAULT_TAX_INPUT,
      filingStatus: 'married',
      taxpayerSalary: 1_300_000,
      spouseSalary: 900_000,
      children7To17: 1,
      senior70PlusDependents: 1,
      longTermCareCount: 1,
    },
  },
];

export interface YearTaxResult {
  filingYear: TaxYearKey;
  incomeYear: number;
  totalPeople: number;
  grossIncome: number;
  adultExemption: number;
  minorExemption: number;
  seniorExemption: number;
  totalExemption: number;
  standardDeduction: number;
  itemizedTotal: number;
  netMortgageDeduction: number;
  generalDeductionUsed: number;
  deductionMethod: 'standard' | 'itemized';
  itemizedAdvantageOverStandard: number;
  salaryDeduction: number;
  maxSalaryDeductionForThreshold: number;
  savingsDeduction: number;
  disabilityDeduction: number;
  educationDeduction: number;
  preschoolDeduction: number;
  longTermCareDeduction: number;
  rentDeduction: number;
  specialDeductionsExclSalary: number;
  basicLivingPerPerson: number;
  basicLivingFloor: number;
  basicLivingComparisonSum: number;
  basicLivingDiff: number;
  totalActualDeductible: number;
  taxFreeThreshold: number;
  netIncome: number;
  bracket: TaxBracket;
  taxRatePercent: number;
  progressiveDiff: number;
  taxPayable: number;
  nextBracketGap: number | null;
  isLongTermCareExcludedByWealthRule: boolean;
  isRentExcludedByWealthRule: boolean;
  hasRentMortgageConflict: boolean;
  housingChoice: 'none' | 'rent' | 'mortgage' | 'itemized_other';
}

export interface TaxComparisonResult {
  y115: YearTaxResult;
  y116: YearTaxResult;
  y117: YearTaxResult;
  taxSaved116vs115: number;
  thresholdDiff116vs115: number;
  didDropBracket: boolean;
}

function clampNonNegativeInt(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value);
}

function clampCount(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.floor(value);
}

function findBracket(netIncome: number, brackets: TaxBracket[]): TaxBracket {
  for (const b of brackets) {
    if (b.maxNetIncome === null || netIncome <= b.maxNetIncome) {
      return b;
    }
  }
  return brackets[brackets.length - 1];
}

function computeSingleModeForYear(
  input: TaxInput,
  config: YearTaxConfig,
  options: { allowRent: boolean; allowMortgage: boolean }
): Omit<YearTaxResult, 'hasRentMortgageConflict' | 'housingChoice'> & {
  housingModeTag: 'none' | 'rent' | 'mortgage' | 'itemized_other';
} {
  const isMarried = input.filingStatus === 'married';
  const adultCount = isMarried ? 2 : 1;
  const childrenUnder6 = clampCount(input.childrenUnder6);
  const children7To17 = clampCount(input.children7To17);
  const collegeChildren = clampCount(input.collegeChildren);
  const generalDependents = clampCount(input.generalDependents);
  const senior70PlusDependents = clampCount(input.senior70PlusDependents);

  const totalPeople =
    adultCount +
    childrenUnder6 +
    children7To17 +
    collegeChildren +
    generalDependents +
    senior70PlusDependents;

  const taxpayerSalary = clampNonNegativeInt(input.taxpayerSalary);
  const spouseSalary = isMarried ? clampNonNegativeInt(input.spouseSalary) : 0;
  const otherIncome = clampNonNegativeInt(input.otherIncome);
  const grossIncome = taxpayerSalary + spouseSalary + otherIncome;

  // Exemptions
  const adultExemption = (adultCount + collegeChildren + generalDependents) * config.generalExemption;
  const minorExemption = (childrenUnder6 + children7To17) * config.minorExemption;
  const seniorExemption = senior70PlusDependents * config.senior70Exemption;
  const totalExemption = adultExemption + minorExemption + seniorExemption;

  // Salary deduction
  const taxpayerSalaryDed = Math.min(taxpayerSalary, config.salaryDeductionCap);
  const spouseSalaryDed = isMarried ? Math.min(spouseSalary, config.salaryDeductionCap) : 0;
  const salaryDeduction = taxpayerSalaryDed + spouseSalaryDed;

  // For household tax-free threshold: count active earners (at least 1 earner if any salary or default single)
  const earnerSlots = isMarried ? (spouseSalary > 0 ? 2 : 1) : 1;
  const maxSalaryDeductionForThreshold = earnerSlots * config.salaryDeductionCap;

  // Special deductions not subject to 20% wealth exclusion
  const savingsDeduction = Math.min(clampNonNegativeInt(input.savingsInterest), config.savingsCap);
  const disabilityDeduction = clampCount(input.disabilityCount) * config.disabilityDeduction;
  const educationDeduction = collegeChildren * config.educationDeductionPerStudent;

  let preschoolDeduction = 0;
  if (childrenUnder6 >= 1) {
    preschoolDeduction =
      config.preschoolFirstChild + (childrenUnder6 - 1) * config.preschoolSubsequentChild;
  }

  // Standard vs Itemized deduction
  const standardDeduction = isMarried
    ? config.standardDeductionMarried
    : config.standardDeductionSingle;

  const rawMortgage = options.allowMortgage
    ? Math.min(clampNonNegativeInt(input.mortgageInterest), config.mortgageCap)
    : 0;
  const netMortgageDeduction = Math.max(0, rawMortgage - savingsDeduction);
  const otherItemized = clampNonNegativeInt(input.otherItemized);
  const itemizedTotal = otherItemized + netMortgageDeduction;

  const useItemized = itemizedTotal > standardDeduction;
  const generalDeductionUsed = useItemized ? itemizedTotal : standardDeduction;
  const deductionMethod: 'standard' | 'itemized' = useItemized ? 'itemized' : 'standard';
  const itemizedAdvantageOverStandard = itemizedTotal - standardDeduction;

  // Deductions subject to 20% wealth exclusion (Long-term care & Rent)
  const potentialLtc = clampCount(input.longTermCareCount) * config.longTermCarePerPerson;
  const potentialRent = options.allowRent
    ? Math.min(clampNonNegativeInt(input.annualRent), config.rentCap)
    : 0;

  const basicLivingPerPerson =
    config.filingYear === 117
      ? clampNonNegativeInt(input.customBasicLiving117) || config.basicLivingPerPerson
      : config.basicLivingPerPerson;
  const basicLivingFloor = totalPeople * basicLivingPerPerson;

  const evaluateWithWealthSensitive = (ltcDed: number, rentDed: number) => {
    const specialDeductionsExclSalary =
      savingsDeduction +
      disabilityDeduction +
      educationDeduction +
      preschoolDeduction +
      ltcDed +
      rentDed;

    // Statutory basic living comparison items (excludes salary deduction)
    const basicLivingComparisonSum =
      totalExemption + generalDeductionUsed + specialDeductionsExclSalary;

    const basicLivingDiff = Math.max(0, basicLivingFloor - basicLivingComparisonSum);
    const totalActualDeductible =
      totalExemption +
      generalDeductionUsed +
      salaryDeduction +
      specialDeductionsExclSalary +
      basicLivingDiff;

    const taxFreeThreshold =
      totalExemption +
      generalDeductionUsed +
      maxSalaryDeductionForThreshold +
      specialDeductionsExclSalary +
      basicLivingDiff;

    const netIncome = Math.max(0, grossIncome - totalActualDeductible);
    const bracket = findBracket(netIncome, config.brackets);
    const taxPayable = Math.max(
      0,
      Math.round(netIncome * bracket.rate - bracket.progressiveDiff)
    );

    return {
      specialDeductionsExclSalary,
      basicLivingComparisonSum,
      basicLivingDiff,
      totalActualDeductible,
      taxFreeThreshold,
      netIncome,
      bracket,
      taxPayable,
    };
  };

  // First pass with LTC and Rent included to test 20% bracket wealth-exclusion
  const firstPass = evaluateWithWealthSensitive(potentialLtc, potentialRent);
  const wealthRuleTriggered =
    (potentialLtc > 0 || potentialRent > 0) && firstPass.bracket.rate >= 0.2;

  const isLongTermCareExcludedByWealthRule = wealthRuleTriggered && potentialLtc > 0;
  const isRentExcludedByWealthRule = wealthRuleTriggered && potentialRent > 0;

  const longTermCareDeduction = wealthRuleTriggered ? 0 : potentialLtc;
  const rentDeduction = wealthRuleTriggered ? 0 : potentialRent;

  const finalCalc = wealthRuleTriggered
    ? evaluateWithWealthSensitive(0, 0)
    : firstPass;

  const nextBracketGap =
    finalCalc.bracket.maxNetIncome !== null
      ? Math.max(0, finalCalc.bracket.maxNetIncome - finalCalc.netIncome)
      : null;

  let housingModeTag: 'none' | 'rent' | 'mortgage' | 'itemized_other' = 'none';
  if (rentDeduction > 0) {
    housingModeTag = 'rent';
  } else if (useItemized && netMortgageDeduction > 0) {
    housingModeTag = 'mortgage';
  } else if (useItemized) {
    housingModeTag = 'itemized_other';
  }

  return {
    filingYear: config.filingYear,
    incomeYear: config.incomeYear,
    totalPeople,
    grossIncome,
    adultExemption,
    minorExemption,
    seniorExemption,
    totalExemption,
    standardDeduction,
    itemizedTotal,
    netMortgageDeduction,
    generalDeductionUsed,
    deductionMethod,
    itemizedAdvantageOverStandard,
    salaryDeduction,
    maxSalaryDeductionForThreshold,
    savingsDeduction,
    disabilityDeduction,
    educationDeduction,
    preschoolDeduction,
    longTermCareDeduction,
    rentDeduction,
    specialDeductionsExclSalary: finalCalc.specialDeductionsExclSalary,
    basicLivingPerPerson,
    basicLivingFloor,
    basicLivingComparisonSum: finalCalc.basicLivingComparisonSum,
    basicLivingDiff: finalCalc.basicLivingDiff,
    totalActualDeductible: finalCalc.totalActualDeductible,
    taxFreeThreshold: finalCalc.taxFreeThreshold,
    netIncome: finalCalc.netIncome,
    bracket: finalCalc.bracket,
    taxRatePercent: Math.round(finalCalc.bracket.rate * 100),
    progressiveDiff: finalCalc.bracket.progressiveDiff,
    taxPayable: finalCalc.taxPayable,
    nextBracketGap,
    isLongTermCareExcludedByWealthRule,
    isRentExcludedByWealthRule,
    housingModeTag,
  };
}

export function calculateYearTax(input: TaxInput, year: TaxYearKey): YearTaxResult {
  const config = TAX_YEAR_CONFIGS[year];
  const hasBothRentAndMortgage =
    clampNonNegativeInt(input.annualRent) > 0 &&
    clampNonNegativeInt(input.mortgageInterest) > 0;

  if (!hasBothRentAndMortgage) {
    const res = computeSingleModeForYear(input, config, {
      allowRent: true,
      allowMortgage: true,
    });
    const { housingModeTag, ...rest } = res;
    return {
      ...rest,
      hasRentMortgageConflict: false,
      housingChoice: housingModeTag,
    };
  }

  // Rent and mortgage interest cannot be claimed together: compare and pick lowest tax
  const rentOption = computeSingleModeForYear(input, config, {
    allowRent: true,
    allowMortgage: false,
  });
  const mortgageOption = computeSingleModeForYear(input, config, {
    allowRent: false,
    allowMortgage: true,
  });

  const chosen =
    mortgageOption.taxPayable < rentOption.taxPayable ||
    (mortgageOption.taxPayable === rentOption.taxPayable &&
      mortgageOption.totalActualDeductible > rentOption.totalActualDeductible)
      ? mortgageOption
      : rentOption;

  const { housingModeTag, ...rest } = chosen;
  return {
    ...rest,
    hasRentMortgageConflict: true,
    housingChoice: housingModeTag,
  };
}

export function compareTaxYears(input: TaxInput): TaxComparisonResult {
  const y115 = calculateYearTax(input, 115);
  const y116 = calculateYearTax(input, 116);
  const y117 = calculateYearTax(input, 117);

  return {
    y115,
    y116,
    y117,
    taxSaved116vs115: y115.taxPayable - y116.taxPayable,
    thresholdDiff116vs115: y116.taxFreeThreshold - y115.taxFreeThreshold,
    didDropBracket: y116.bracket.level < y115.bracket.level,
  };
}

export function formatNtd(amount: number): string {
  return new Intl.NumberFormat('zh-TW').format(Math.round(amount));
}

export function formatWan(amount: number, decimals = 2): string {
  const wan = amount / 10_000;
  const fixed = Number(wan.toFixed(decimals));
  return `${fixed} 萬`;
}

export function generateShareSummary(
  input: TaxInput,
  comparison: TaxComparisonResult
): string {
  const { y115, y116, taxSaved116vs115, didDropBracket } = comparison;
  const statusText = input.filingStatus === 'married' ? '已婚合併申報' : '單身申報';
  const savedLabel =
    taxSaved116vs115 > 0
      ? `比 115 年省下 ${formatNtd(taxSaved116vs115)} 元`
      : taxSaved116vs115 === 0
        ? '與 115 年相同（皆免繳或同額）'
        : `比 115 年多 ${formatNtd(Math.abs(taxSaved116vs115))} 元`;

  const lines = [
    '【115 vs 116 年綜合所得稅試算結果】',
    `申報結構：${statusText}（全戶共 ${y116.totalPeople} 人）`,
    `全年所得總額：${formatWan(y116.grossIncome)}（${formatNtd(y116.grossIncome)} 元）`,
    '',
    '▶ 116 年報稅新制（115 年度所得）',
    `・免稅額合計：${formatWan(y116.totalExemption)}`,
    `・一般扣除額（${y116.deductionMethod === 'itemized' ? '列舉較划算' : '標準扣除'}）：${formatWan(y116.generalDeductionUsed)}`,
    `・薪資特別扣除額：${formatWan(y116.salaryDeduction)}`,
    `・其他特別扣除額：${formatWan(y116.specialDeductionsExclSalary)}`,
    `・基本生活費差額：${formatWan(y116.basicLivingDiff)}（保底線 ${formatWan(y116.basicLivingFloor)}）`,
    `・完全免稅門檻：${formatWan(y116.taxFreeThreshold)}`,
    `・所得淨額：${formatWan(y116.netIncome)}（適用 ${y116.taxRatePercent}% 級距）`,
    `・預估應納稅額：${formatNtd(y116.taxPayable)} 元`,
    '',
    `▶ 與 115 年舊制（${formatNtd(y115.taxPayable)} 元）比較`,
    `・${savedLabel}${didDropBracket ? '（成功降回較低稅率級距！）' : ''}`,
    '',
    '— 住商機構｜高雄明華河堤加盟店（遠展不動產有限公司）提供試算參考',
  ];

  return lines.join('\n');
}
