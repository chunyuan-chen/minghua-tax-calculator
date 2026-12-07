export type FilingStatus = 'single' | 'married';

export interface TaxBracket {
  level: number;
  maxNetIncome: number | null; // null represents infinity (top bracket)
  rate: number;
  progressiveDiff: number;
  label: string;
}

export const TAX_CONFIG_116 = {
  filingYear: 116,
  incomeYear: 115,
  title: '116 年報稅試算機',
  subtitle: '申報 115 年度綜合所得稅',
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
  ] as TaxBracket[],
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
    summary: '1 人申報・標準扣除額 13.6 萬',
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
    summary: '90 萬＋60 萬・免稅門檻 92.8 萬',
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
    summary: '2 人免稅額・單份薪資扣除 22.7 萬',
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
    summary: '7～17 歲雙寶・未成年免稅 15.15 萬',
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
    summary: '第 1 胎 15 萬＋第 2 胎 22.5 萬幼兒特扣',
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

export interface TaxResult116 {
  filingYear: number;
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

function computeSingleMode(
  input: TaxInput,
  options: { allowRent: boolean; allowMortgage: boolean }
): Omit<TaxResult116, 'hasRentMortgageConflict' | 'housingChoice'> & {
  housingModeTag: 'none' | 'rent' | 'mortgage' | 'itemized_other';
} {
  const config = TAX_CONFIG_116;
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

  const basicLivingPerPerson = config.basicLivingPerPerson;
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

  // Test 20% wealth exclusion after subtracting LTC & Rent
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

export function calculateTax116(input: TaxInput): TaxResult116 {
  const hasBothRentAndMortgage =
    clampNonNegativeInt(input.annualRent) > 0 &&
    clampNonNegativeInt(input.mortgageInterest) > 0;

  if (!hasBothRentAndMortgage) {
    const res = computeSingleMode(input, {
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
  const rentOption = computeSingleMode(input, {
    allowRent: true,
    allowMortgage: false,
  });
  const mortgageOption = computeSingleMode(input, {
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

export function formatNtd(amount: number): string {
  return new Intl.NumberFormat('zh-TW').format(Math.round(amount));
}

export function formatWan(amount: number, decimals = 2): string {
  const wan = amount / 10_000;
  const fixed = Number(wan.toFixed(decimals));
  return `${fixed} 萬`;
}

export function generateShareSummary(input: TaxInput, result: TaxResult116): string {
  const statusText = input.filingStatus === 'married' ? '已婚合併申報' : '單身申報';

  const lines = [
    '【116 年綜合所得稅試算結果（申報 115 年度所得）】',
    `申報結構：${statusText}（全戶共 ${result.totalPeople} 人）`,
    `全年所得總額：${formatWan(result.grossIncome)}（${formatNtd(result.grossIncome)} 元）`,
    '',
    `・免稅額合計：${formatWan(result.totalExemption)}`,
    `・一般扣除額（${result.deductionMethod === 'itemized' ? '列舉較划算' : '標準扣除'}）：${formatWan(result.generalDeductionUsed)}`,
    `・薪資特別扣除額：${formatWan(result.salaryDeduction)}`,
    `・其他特別扣除額：${formatWan(result.specialDeductionsExclSalary)}`,
    `・基本生活費差額：${formatWan(result.basicLivingDiff)}（保底線 ${formatWan(result.basicLivingFloor)}）`,
    `・本戶完全免稅門檻：${formatWan(result.taxFreeThreshold)}`,
    `・課稅所得淨額：${formatWan(result.netIncome)}（適用 ${result.taxRatePercent}% 級距）`,
    `・預估應納稅額：${formatNtd(result.taxPayable)} 元`,
    '',
    '— 住商機構｜高雄明華河堤加盟店（遠展不動產有限公司）提供試算參考',
  ];

  return lines.join('\n');
}
