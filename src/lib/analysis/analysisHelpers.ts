// Moved from src/pack/analysisHelpers.ts to enforce domain logic in lib layer.
import {
  DEAL_CONSTANTS,
  ANALYSIS_CONSTANTS,
  PAYMENT_CALCULATION_CONSTANTS,
} from '../config/constants';

export interface CreditAnalysis {
  scoreAdjustment: number;
  category: string;
  recommendations: string[];
}

export interface BreakEvenTimelineEntry {
  month: number;
  cumulativeSavings: number;
  remainingToBreakEven: number;
}

export interface RefinanceScenarioAnalysis {
  payment: number;
  costs: number;
  breakEven: number;
  benefitScore: number;
  recommendation: string;
}

export interface StandardPaymentResult {
  payment: number;
  termMonths: number;
}

export interface BiweeklyPaymentResult {
  payment: number;
}

export interface ExtraPaymentAnalysis {
  extra: number;
  newPayment: number;
  acceleration: number;
}

export interface OneTimePaymentAnalysis {
  amount: number;
  monthsReduced: number;
}

export interface OptimalStrategyRecommendation {
  strategy: string;
  expectedSavings: number;
}

export interface StandardRefinanceSummary {
  monthlySavings: number;
}

export interface CashOutRefinanceSummary {
  ltv?: number;
}

export interface BreakEvenAnalysisSummary {
  breakEvenMonths: number;
}

export interface NetTangibleBenefitSummary {
  monthlyBenefit: number;
}

export function analyzeCreditProfile(creditScore: number): CreditAnalysis {
  const scoreAdjustment =
    creditScore >= 760
      ? 15
      : creditScore >= 720
        ? 10
        : creditScore >= 680
          ? 5
          : creditScore >= 640
            ? -5
            : -15;

  const category =
    creditScore >= 720
      ? 'Prime'
      : creditScore >= 660
        ? 'Near Prime'
        : 'Sub Prime';
  return { scoreAdjustment, category, recommendations: [] };
}

export function calculateRequiredReserves(
  occupancyType: string,
  loanAmount: number
): number {
  const base =
    loanAmount < 500000
      ? ANALYSIS_CONSTANTS.RESERVE_BASE_MONTHS
      : ANALYSIS_CONSTANTS.INVESTMENT_RESERVE_MONTHS;
  if (occupancyType === 'Investment')
    return base + ANALYSIS_CONSTANTS.RESERVE_BASE_MONTHS;
  if (occupancyType === 'Secondary') return base + 1;
  return base;
}

export function calculateMaxLoanAmount(
  monthlyIncome: number,
  monthlyDebts: number,
  creditScore: number,
  _downPayment: number
): number {
  const allowableDTI =
    creditScore > 739
      ? DEAL_CONSTANTS.PRIME_DTI_RATIO
      : creditScore > 699
        ? DEAL_CONSTANTS.NEAR_PRIME_DTI_RATIO
        : DEAL_CONSTANTS.DEFAULT_DTI_RATIO;
  const maxMonthlyPayment = monthlyIncome * allowableDTI - monthlyDebts;
  // Assume 6% rate, 30 year term for rough back-solve (simplified)
  const r = 0.06 / PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR;
  const n = 360;
  return (
    (maxMonthlyPayment * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n))
  );
}

export function generateBreakEvenTimeline(
  closingCosts: number,
  monthlySavings: number,
  months: number
): BreakEvenTimelineEntry[] {
  const timeline: BreakEvenTimelineEntry[] = [];
  let cumulative = 0;
  for (let m = 1; m <= months; m++) {
    cumulative += monthlySavings;
    timeline.push({
      month: m,
      cumulativeSavings: cumulative,
      remainingToBreakEven: Math.max(0, closingCosts - cumulative),
    });
  }
  return timeline;
}

export function calculateTimeValue(
  months: number,
  monthlyBenefit: number
): number {
  const r = ANALYSIS_CONSTANTS.DISCOUNT_RATE_MONTHLY;
  let pv = 0;
  for (let m = 1; m <= months; m++) {
    pv += monthlyBenefit / Math.pow(1 + r, m);
  }
  return pv;
}

export function calculateBenefitScore(
  rateReduction: number,
  paymentReduction: number,
  breakEvenMonths: number,
  cashOutAmount: number
): number {
  return (
    rateReduction * 100 +
    paymentReduction * 10 +
    (cashOutAmount ? Math.min(50, cashOutAmount / 1000) : 0) -
    breakEvenMonths
  );
}

export function calculateInvestmentReturn(
  principal: number,
  annualRate: number,
  years: number
): number {
  return principal * (Math.pow(1 + annualRate, years) - 1);
}

export function calculateInvestmentBreakeven(
  cashOutAmount: number,
  financingRate: number,
  investmentRate: number
): number {
  if (investmentRate <= financingRate) return Infinity;
  // Solve cashOutAmount * ((1+investmentRate)^t - 1) = cashOutAmount * financingRate * t
  // Use simple iteration
  for (let year = 1; year <= 30; year++) {
    const investGain = cashOutAmount * (Math.pow(1 + investmentRate, year) - 1);
    const financeCost = cashOutAmount * financingRate * year;
    if (investGain >= financeCost) return year;
  }
  return Infinity;
}

export function calculateSavingsGrowth(
  monthlySavings: number,
  annualRate: number,
  years: number
): number {
  const r = annualRate / 12;
  const n = years * 12;
  return (monthlySavings * (Math.pow(1 + r, n) - 1)) / r;
}

export function recommendInvestmentStrategy(
  newRate: number,
  cashOutAmount: number
): string {
  if (cashOutAmount === 0) return 'No cash-out strategy';
  if (newRate < 0.05) return 'Invest in diversified index fund';
  return 'Consider paying down high-interest debt first';
}

export function calculateTaxBenefit(
  newYearInterest: number,
  currentYearInterest: number,
  taxRate: number
): number {
  return (newYearInterest - currentYearInterest) * taxRate;
}

export function assessCashOutTaxImplications(cashOutAmount: number): string {
  if (cashOutAmount === 0) return 'No tax implications';
  if (cashOutAmount > 50000)
    return 'Large cash-out may trigger additional IRS scrutiny';
  return 'Standard cash-out treatment';
}

export function recommendTaxStrategy(
  _newYearInterest: number,
  cashOutAmount: number
): string {
  if (cashOutAmount > 0)
    return 'Track use of funds for potential deductibility';
  return 'Maintain documentation of interest payments';
}

export function analyzeRefinanceScenario(
  currentBalance: number,
  currentRate: number,
  scenarioRate: number,
  _propertyValue: number,
  _monthlyIncome: number,
  cashOut: number = 0,
  term: number = 360
): RefinanceScenarioAnalysis {
  const payment = calculateMonthlyPayment(
    currentBalance + cashOut,
    scenarioRate,
    term
  );
  const costs = cashOut * 0.01; // placeholder
  const benefitScore = (currentRate - scenarioRate) * 100 - costs / 1000;
  return {
    payment,
    costs,
    breakEven: costs / Math.max(1, payment * 0.1),
    benefitScore,
    recommendation: benefitScore > 10 ? 'Proceed' : 'Evaluate Alternatives',
  };
}

export function calculateAPR(
  principal: number,
  rate: number,
  fees: number,
  termMonths: number
): number {
  // Simplified approximation
  return rate + fees / principal / (termMonths / 12);
}

export function calculateEffectiveRate(
  cashOutAmount: number,
  cashOutCost: number,
  termMonths: number
): number {
  return (cashOutCost * 12) / Math.max(1, cashOutAmount * termMonths);
}

export function assessCashOutRisk(
  ltv: number,
  rateDiff: number,
  cashOutRatio: number
): string {
  if (ltv > 80 || cashOutRatio > 0.2) return 'Elevated';
  if (rateDiff > 0.02) return 'Questionable';
  return 'Acceptable';
}

// Consolidated effective APR calculation
export function calculateEffectiveAPR(
  cashOutAmount: number,
  closingCosts: number,
  newRate: number,
  termMonths: number
): number {
  if (cashOutAmount <= 0) return newRate;
  return newRate + closingCosts / cashOutAmount / (termMonths / 12);
}

export function calculateLenderFees(
  loanAmount: number,
  isRefinance: boolean
): Record<string, number> {
  return {
    origination: loanAmount * 0.005,
    underwriting: 795,
    processing: 695,
    discount: isRefinance ? 0 : loanAmount * 0.002,
  };
}

export function calculateTitleFees(
  loanAmount: number,
  propertyValue: number,
  isRefinance: boolean
): Record<string, number> {
  return {
    titleInsurance: propertyValue * 0.004,
    lenderPolicy: loanAmount * 0.001,
    settlement: 650,
    recording: 125,
    refinanceCredit: isRefinance ? -150 : 0,
  };
}

export function calculateGovernmentFees(
  _loanAmount: number,
  propertyValue: number,
  _isRefinance: boolean
): Record<string, number> {
  return {
    transferTax: propertyValue * 0.001,
    recordingFees: 200,
    floodCert: 20,
  };
}

export function calculatePrepaidItems(
  loanAmount: number,
  propertyValue: number
): Record<string, number> {
  return {
    prepaidInterest: ((loanAmount * 0.05) / 365) * 15, // 15 days average
    escrowTax: ((propertyValue * 0.012) / 12) * 3, // 3 months tax
    escrowInsurance: ((propertyValue * 0.004) / 12) * 3, // 3 months insurance
  };
}

export function calculateAPRWithFees(
  principal: number,
  rate: number,
  fees: number,
  termMonths: number
): number {
  return rate + fees / principal / (termMonths / 12);
}

export function identifyNegotiableItems(
  lenderFees: Record<string, number>,
  titleFees: Record<string, number>
): string[] {
  const negotiable: string[] = [];
  if (lenderFees.discount > 0) negotiable.push('Discount points');
  if (titleFees.settlement > 500) negotiable.push('Settlement fee');
  return negotiable;
}

export function calculateStandardPayment(
  loanAmount: number,
  interestRate: number,
  termMonths: number
): StandardPaymentResult {
  const payment = calculateMonthlyPayment(loanAmount, interestRate, termMonths);
  return { payment, termMonths };
}

export function calculateBiweeklyPayment(
  loanAmount: number,
  interestRate: number,
  termMonths: number
): BiweeklyPaymentResult {
  const monthly = calculateMonthlyPayment(loanAmount, interestRate, termMonths);
  const biweeklyPayment = (monthly * 12) / 26;
  return { payment: biweeklyPayment };
}

export function analyzeExtraPayment(
  loanAmount: number,
  interestRate: number,
  termMonths: number,
  extra: number
): ExtraPaymentAnalysis {
  const monthly = calculateMonthlyPayment(loanAmount, interestRate, termMonths);
  const newPayment = monthly + extra;
  const acceleration = extra / monthly;
  return { extra, newPayment, acceleration };
}

export function analyzeOneTimePayment(
  loanAmount: number,
  interestRate: number,
  termMonths: number,
  amount: number
): OneTimePaymentAnalysis {
  const monthly = calculateMonthlyPayment(loanAmount, interestRate, termMonths);
  const monthsReduced = Math.min(termMonths * 0.1, amount / monthly);
  return { amount, monthsReduced };
}

export function recommendOptimalStrategy(
  _loanAmount: number,
  _interestRate: number,
  _termMonths: number,
  basePayment: number
): OptimalStrategyRecommendation {
  return {
    strategy: 'Make biweekly + small extra',
    expectedSavings: basePayment * 12 * 0.05,
  };
}

// Generic mortgage monthly payment helper reused above
export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): number {
  const r = annualRate / PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR;
  return (
    (principal * (r * Math.pow(1 + r, termMonths))) /
    (Math.pow(1 + r, termMonths) - 1)
  );
}

export function generateRefinanceRecommendations(
  standardRefinance: StandardRefinanceSummary,
  cashOutRefinance: CashOutRefinanceSummary,
  breakEvenAnalysis: BreakEvenAnalysisSummary,
  netTangibleBenefit: NetTangibleBenefitSummary
): string[] {
  const recs: string[] = [];
  if (standardRefinance.monthlySavings > 0)
    recs.push('Proceed with rate/term to capture savings');
  if (cashOutRefinance.ltv && cashOutRefinance.ltv > 80)
    recs.push('Evaluate if cash-out pushing LTV too high');
  if (breakEvenAnalysis.breakEvenMonths > 48)
    recs.push('Long break-even; reconsider costs');
  if (netTangibleBenefit.monthlyBenefit <= 0)
    recs.push('Limited tangible benefit detected');
  if (recs.length === 0)
    recs.push('Scenario appears beneficial subject to underwriting');
  return recs;
}
