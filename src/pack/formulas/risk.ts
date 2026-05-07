import * as coda from '@codahq/packs-sdk';
import { calculateMonthlyPayment } from '@lib/analysis/analysisHelpers';

interface IncomeReductionStressTest {
  scenario: string;
  newDTI: number;
  impact: string;
}

interface PropertyValueDeclineStressTest {
  scenario: string;
  newLTV: number;
  impact: string;
}

interface RateIncreaseStressTest {
  scenario: string;
  paymentIncrease: number;
  impact: string;
}

interface StressTestResults {
  incomeReduction: IncomeReductionStressTest;
  propertyValueDecline: PropertyValueDeclineStressTest;
  rateIncrease: RateIncreaseStressTest;
}

export function registerRiskFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: 'RiskAssessment',
    description: 'Detailed risk assessment and stress testing',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'loanAmount',
        description: 'Loan amount',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'propertyValue',
        description: 'Property value',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'monthlyIncome',
        description: 'Monthly income',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'monthlyPayment',
        description: 'Monthly payment',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'creditScore',
        description: 'Credit score',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'propertyType',
        description: 'Type of property',
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        overallRiskScore: { type: coda.ValueType.Number },
        riskCategory: { type: coda.ValueType.String },
        keyRiskFactors: {
          type: coda.ValueType.Array,
          items: { type: coda.ValueType.String },
        },
        stressTests: coda.makeObjectSchema({
          properties: {
            incomeReduction: coda.makeObjectSchema({
              properties: {
                scenario: { type: coda.ValueType.String },
                newDTI: { type: coda.ValueType.Number },
                impact: { type: coda.ValueType.String },
              },
            }),
            propertyValueDecline: coda.makeObjectSchema({
              properties: {
                scenario: { type: coda.ValueType.String },
                newLTV: { type: coda.ValueType.Number },
                impact: { type: coda.ValueType.String },
              },
            }),
            rateIncrease: coda.makeObjectSchema({
              properties: {
                scenario: { type: coda.ValueType.String },
                paymentIncrease: { type: coda.ValueType.Number },
                impact: { type: coda.ValueType.String },
              },
            }),
          },
        }),
        mitigationStrategies: {
          type: coda.ValueType.Array,
          items: { type: coda.ValueType.String },
        },
        probabilityOfDefault: { type: coda.ValueType.Number },
        lossGivenDefault: { type: coda.ValueType.Number },
        expectedLoss: { type: coda.ValueType.Number },
      },
    }),
    execute: async function ([
      loanAmount,
      propertyValue,
      monthlyIncome,
      monthlyPayment,
      creditScore,
      propertyType,
    ]) {
      const ltv = (loanAmount / propertyValue) * 100;
      const dti = (monthlyPayment / monthlyIncome) * 100;

      let riskScore = 100;
      const keyRiskFactors = [];

      if (ltv > 95) riskScore -= 20;
      else if (ltv > 90) riskScore -= 15;
      else if (ltv > 80) riskScore -= 10;

      if (ltv > 80) keyRiskFactors.push(`High LTV: ${ltv.toFixed(2)}%`);

      if (dti > 43) riskScore -= 20;
      else if (dti > 36) riskScore -= 10;

      if (dti > 36) keyRiskFactors.push(`High DTI: ${dti.toFixed(2)}%`);

      if (creditScore < 620) riskScore -= 30;
      else if (creditScore < 680) riskScore -= 20;
      else if (creditScore < 720) riskScore -= 10;

      if (creditScore < 680)
        keyRiskFactors.push(`Low Credit Score: ${creditScore}`);

      const propertyRiskScore = assessPropertyTypeRisk(propertyType);
      riskScore += propertyRiskScore.adjustment;
      if (propertyRiskScore.isRiskFactor) {
        keyRiskFactors.push(`Property Type Risk: ${propertyType}`);
      }

      const stressTests = {
        incomeReduction: {
          scenario: '20% Income Reduction',
          newDTI: (monthlyPayment / (monthlyIncome * 0.8)) * 100,
          impact: 'High/Medium/Low',
        },
        propertyValueDecline: {
          scenario: '15% Value Decline',
          newLTV: (loanAmount / (propertyValue * 0.85)) * 100,
          impact: 'High/Medium/Low',
        },
        rateIncrease: {
          scenario: '2% Rate Increase',
          paymentIncrease: calculatePaymentIncrease(loanAmount, 0.02),
          impact: 'High/Medium/Low',
        },
      };

      let riskCategory;
      if (riskScore >= 90) riskCategory = 'Very Low Risk';
      else if (riskScore >= 80) riskCategory = 'Low Risk';
      else if (riskScore >= 70) riskCategory = 'Moderate Risk';
      else if (riskScore >= 60) riskCategory = 'High Risk';
      else riskCategory = 'Very High Risk';

      const probabilityOfDefault = calculateProbabilityOfDefault(
        creditScore,
        ltv,
        dti,
        propertyType
      );

      const lossGivenDefault = calculateLossGivenDefault(ltv, propertyType);
      const expectedLoss =
        (probabilityOfDefault * lossGivenDefault * loanAmount) / 100;

      const mitigationStrategies = generateMitigationStrategies(
        keyRiskFactors,
        riskScore,
        stressTests
      );

      return {
        overallRiskScore: riskScore,
        riskCategory,
        keyRiskFactors,
        stressTests,
        mitigationStrategies,
        probabilityOfDefault,
        lossGivenDefault,
        expectedLoss,
      };
    },
  });
}

function assessPropertyTypeRisk(propertyType: string): {
  adjustment: number;
  isRiskFactor: boolean;
} {
  const riskMap: { [key: string]: number } = {
    'Single Family': 0,
    Condo: -5,
    'Multi Family': -10,
    Manufactured: -15,
  };
  return {
    adjustment: riskMap[propertyType] || -20,
    isRiskFactor: riskMap[propertyType] < 0,
  };
}

function calculateProbabilityOfDefault(
  creditScore: number,
  ltv: number,
  dti: number,
  propertyType: string
): number {
  let probability = 1;

  if (creditScore >= 740) probability *= 0.2;
  else if (creditScore >= 700) probability *= 0.5;
  else if (creditScore >= 660) probability *= 1;
  else probability *= 2;

  if (ltv > 95) probability *= 2;
  else if (ltv > 90) probability *= 1.5;
  else if (ltv > 80) probability *= 1.2;

  if (dti > 43) probability *= 2;
  else if (dti > 36) probability *= 1.5;

  const propertyRiskMultipliers: { [key: string]: number } = {
    'Single Family': 1,
    Condo: 1.2,
    'Multi Family': 1.3,
    Manufactured: 1.5,
  };
  probability *= propertyRiskMultipliers[propertyType] || 1.5;

  return Math.min(probability, 100);
}

function calculateLossGivenDefault(ltv: number, propertyType: string): number {
  let baseLoss = ltv > 100 ? 100 : ltv;

  const propertyTypeAdjustments: { [key: string]: number } = {
    'Single Family': 1,
    Condo: 1.1,
    'Multi Family': 1.15,
    Manufactured: 1.25,
  };

  baseLoss *= propertyTypeAdjustments[propertyType] || 1.3;
  baseLoss += 10;

  return Math.min(baseLoss, 100);
}

function generateMitigationStrategies(
  riskFactors: string[],
  riskScore: number,
  stressTests: StressTestResults
): string[] {
  const strategies = [];

  if (riskScore < 70) {
    strategies.push('Consider additional down payment to reduce LTV');
    strategies.push('Explore rate buydown options');
  }

  if (stressTests.incomeReduction.newDTI > 50) {
    strategies.push('Build additional income reserves');
    strategies.push('Consider payment protection insurance');
  }

  if (stressTests.propertyValueDecline.newLTV > 100) {
    strategies.push('Increase down payment to buffer against value decline');
  }

  return strategies;
}

function calculatePaymentIncrease(
  loanAmount: number,
  rateIncrease: number
): number {
  const basePayment = calculateMonthlyPayment(loanAmount, 0.05, 360);
  const increasedPayment = calculateMonthlyPayment(
    loanAmount,
    0.05 + rateIncrease,
    360
  );
  return ((increasedPayment - basePayment) / basePayment) * 100;
}
