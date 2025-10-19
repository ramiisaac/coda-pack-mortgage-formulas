import * as coda from '@codahq/packs-sdk';
import { 
  analyzeCreditProfile, 
  calculateRequiredReserves, 
  calculateMaxLoanAmount,
  calculateMonthlyPayment 
} from '@lib/analysis/analysisHelpers';
import { DEAL_CONSTANTS, PAYMENT_CALCULATION_CONSTANTS } from '@lib/config/constants';

export function registerQualificationFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: "CalculateRatios",
    description: "Calculate all key lending ratios",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "Primary loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "propertyValue",
        description: "Property value/purchase price",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "monthlyIncome",
        description: "Total monthly income",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "monthlyDebts",
        description: "Total monthly debts excluding new mortgage",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "secondaryFinancing",
        description: "Amount of secondary financing",
        optional: true,
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "propertyTax",
        description: "Monthly property tax",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "insurance",
        description: "Monthly insurance",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "hoa",
        description: "Monthly HOA fees",
        optional: true,
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        ltv: { type: coda.ValueType.Number },
        cltv: { type: coda.ValueType.Number },
        frontEndDTI: { type: coda.ValueType.Number },
        backEndDTI: { type: coda.ValueType.Number },
        housingRatio: { type: coda.ValueType.Number },
        totalObligationsRatio: { type: coda.ValueType.Number },
        loanToIncome: { type: coda.ValueType.Number },
        qualificationStatus: { type: coda.ValueType.String },
        riskFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      },
    }),
    execute: async function ([
      loanAmount, propertyValue, monthlyIncome, monthlyDebts, 
      secondaryFinancing = 0, propertyTax, insurance, hoa = 0
    ]) {
      const ltv = (loanAmount / propertyValue) * 100;
      const cltv = ((loanAmount + secondaryFinancing) / propertyValue) * 100;

      const principalAndInterest = calculateMonthlyPayment(loanAmount, 0.05, 360);
      const totalHousingPayment = principalAndInterest + propertyTax + insurance + hoa;

      const frontEndDTI = (totalHousingPayment / monthlyIncome) * 100;
      const backEndDTI = ((totalHousingPayment + monthlyDebts) / monthlyIncome) * 100;
      const housingRatio = (totalHousingPayment / monthlyIncome) * 100;
      const totalObligationsRatio = ((monthlyDebts + totalHousingPayment) / monthlyIncome) * 100;
      const loanToIncome = loanAmount / (monthlyIncome * PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR);

      const riskFactors = [];
      const recommendations = [];

      if (ltv > DEAL_CONSTANTS.PMI_LTV_THRESHOLD * 100) riskFactors.push("High LTV - PMI Required");
      if (cltv > DEAL_CONSTANTS.HIGH_LTV_THRESHOLD * 100) riskFactors.push("High CLTV - Additional Risk");
      if (frontEndDTI > DEAL_CONSTANTS.DEFAULT_HOUSING_RATIO * 100) riskFactors.push("High Housing Ratio");
      if (backEndDTI > DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100) riskFactors.push("High Back-End DTI");
      if (loanToIncome > 3) riskFactors.push("High Loan-to-Income Ratio");

      if (ltv > DEAL_CONSTANTS.PMI_LTV_THRESHOLD * 100) recommendations.push("Consider larger down payment to avoid PMI");
      if (backEndDTI > DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100) recommendations.push("Focus on reducing monthly debts");
      if (housingRatio > DEAL_CONSTANTS.DEFAULT_HOUSING_RATIO * 100) recommendations.push("Consider lower loan amount or higher down payment");

      let qualificationStatus = "Likely to Qualify";
      if (riskFactors.length >= 3) {
        qualificationStatus = "High Risk - May Not Qualify";
      } else if (riskFactors.length >= 1) {
        qualificationStatus = "Moderate Risk - Additional Review Required";
      }

      return {
        ltv,
        cltv,
        frontEndDTI,
        backEndDTI,
        housingRatio,
        totalObligationsRatio,
        loanToIncome,
        qualificationStatus,
        riskFactors,
        recommendations,
      };
    },
  });

  pack.addFormula({
    name: "QualificationAnalysis",
    description: "Comprehensive qualification analysis",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "monthlyIncome",
        description: "Total monthly income",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "monthlyDebts",
        description: "Total monthly debts",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "creditScore",
        description: "Credit score",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "Requested loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "downPayment",
        description: "Down payment amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "reserves",
        description: "Months of reserves",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "occupancyType",
        description: "Type of occupancy",
        autocomplete: ["Primary", "Secondary", "Investment"],
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        qualificationScore: { type: coda.ValueType.Number },
        riskLevel: { type: coda.ValueType.String },
        strengthFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        weaknessFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        compensatingFactors: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        recommendedConditions: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        maxQualifyingLoanAmount: { type: coda.ValueType.Number },
        requiredReserves: { type: coda.ValueType.Number },
        ltv: { type: coda.ValueType.Number },
        creditAnalysis: coda.makeObjectSchema({ properties: { category: { type: coda.ValueType.String }, scoreAdjustment: { type: coda.ValueType.Number } } }),
        incomeAnalysis: coda.makeObjectSchema({ properties: { monthlyIncome: { type: coda.ValueType.Number }, dti: { type: coda.ValueType.Number }, status: { type: coda.ValueType.String } } }),
        assetAnalysis: coda.makeObjectSchema({ properties: { downPaymentPercent: { type: coda.ValueType.Number }, reserveMonths: { type: coda.ValueType.Number }, status: { type: coda.ValueType.String } } }),
      },
    }),
    execute: async function ([
      monthlyIncome, monthlyDebts, creditScore, loanAmount,
      downPayment, reserves, occupancyType
    ]) {
      const dti = (monthlyDebts / monthlyIncome) * 100;
      const ltv = (loanAmount / (loanAmount + downPayment)) * 100;
      const purchasePrice = loanAmount + downPayment;
      
      let qualificationScore = 100;
      const strengthFactors: string[] = [];
      const weaknessFactors: string[] = [];
      const compensatingFactors: string[] = [];
      const recommendedConditions: string[] = [];
      
      const creditAnalysis = analyzeCreditProfile(creditScore);
      qualificationScore += creditAnalysis.scoreAdjustment;
      
      const dtiAnalysis = {
        status: dti <= DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100 ? "Acceptable" : "Excessive",
        impact: dti <= DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100 ? "Positive" : "Negative",
        recommendation: dti > DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100 ? "Reduce monthly obligations" : "Acceptable debt levels",
      };
      qualificationScore += dti <= DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100 ? 10 : -20;
      if (dti <= 36) strengthFactors.push("Strong DTI");
      else if (dti > DEAL_CONSTANTS.DEFAULT_DTI_RATIO * 100) weaknessFactors.push("High DTI > 43%");
      
      const requiredReserves = calculateRequiredReserves(occupancyType, loanAmount);
      qualificationScore += reserves >= requiredReserves ? 10 : -15;
      if (reserves >= requiredReserves) strengthFactors.push("Adequate reserves");
      else weaknessFactors.push("Insufficient reserves");
      
      const downPaymentPercent = (downPayment / purchasePrice) * 100;
      const assetAnalysis = {
        downPaymentPercent,
        reserveMonths: reserves,
        status: downPaymentPercent >= 20 ? "Strong" : "Moderate",
        recommendation: downPaymentPercent < 20 ?
          "Consider larger down payment to avoid PMI" :
          "Down payment is sufficient",
      };
      qualificationScore += downPaymentPercent >= 20 ? 10 : -5;
      
      if (ltv <= DEAL_CONSTANTS.PMI_LTV_THRESHOLD * 100) {
        qualificationScore += 5;
        strengthFactors.push("Low LTV <= 80%");
      } else if (ltv > DEAL_CONSTANTS.HIGH_LTV_THRESHOLD * 100) {
        qualificationScore -= 10;
        weaknessFactors.push("High LTV > 90%");
        recommendedConditions.push("Provide evidence of compensating factors for high LTV");
      } else {
        qualificationScore -= 3;
        weaknessFactors.push("LTV > 80% (MI required)");
        recommendedConditions.push("Confirm mortgage insurance eligibility");
      }
      
      let riskLevel;
      if (qualificationScore >= 90) riskLevel = "Very Low Risk";
      else if (qualificationScore >= 80) riskLevel = "Low Risk";
      else if (qualificationScore >= 70) riskLevel = "Moderate Risk";
      else if (qualificationScore >= 60) riskLevel = "High Risk";
      else riskLevel = "Very High Risk";
      
      const maxQualifyingLoanAmount = calculateMaxLoanAmount(
        monthlyIncome,
        monthlyDebts,
        creditScore,
        downPayment
      );
      
      return {
        qualificationScore,
        riskLevel,
        strengthFactors,
        weaknessFactors,
        compensatingFactors,
        recommendedConditions,
        maxQualifyingLoanAmount,
        requiredReserves,
        ltv,
        creditAnalysis,
        incomeAnalysis: { monthlyIncome, dti, status: dtiAnalysis.status },
        assetAnalysis,
      };
    },
  });
}
