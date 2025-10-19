import { calculateSavingsGrowth, calculateInvestmentReturn } from '@lib/analysis';

export class AnalysisService {
  savingsGrowth(monthly: number, rate: number, years: number) { return calculateSavingsGrowth(monthly, rate, years); }
  investmentReturn(principal: number, annualRate: number, years: number) { return calculateInvestmentReturn(principal, annualRate, years); }
}

export const analysisService = new AnalysisService();
