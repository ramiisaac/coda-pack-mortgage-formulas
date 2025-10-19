import * as coda from '@codahq/packs-sdk';
import {
  calculateMonthlyPayment,
  calculateAPR,
  calculateEffectiveRate,
  calculateEffectiveAPR,
  generateBreakEvenTimeline,
  calculateBenefitScore,
  calculateTimeValue,
  calculateInvestmentReturn,
  calculateInvestmentBreakeven,
  calculateSavingsGrowth,
  recommendInvestmentStrategy,
  calculateTaxBenefit,
  assessCashOutTaxImplications,
  recommendTaxStrategy,
  calculateLenderFees,
  calculateTitleFees,
  calculateGovernmentFees,
  calculatePrepaidItems,
  calculateAPRWithFees,
  identifyNegotiableItems,
  generateRefinanceRecommendations,
  analyzeRefinanceScenario,
  assessCashOutRisk
} from '@lib/analysis/analysisHelpers';

export function registerRefinanceFormulas(pack: coda.PackDefinitionBuilder) {
  // Comprehensive Refinance Analysis
  pack.addFormula({
    name: "RefinanceAnalysis",
    description: "Comprehensive refinance analysis including multiple scenarios",
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentBalance", description: "Current loan balance" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentRate", description: "Current interest rate (as decimal)" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentPayment", description: "Current monthly payment" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "newRate", description: "New interest rate (as decimal)" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "closingCosts", description: "Expected closing costs" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "cashOutAmount", description: "Desired cash out amount", optional: true }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "propertyValue", description: "Current property value" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "remainingTerm", description: "Remaining term on current loan (months)" }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        standardRefinance: coda.makeObjectSchema({ 
          properties: {
            newPayment: { type: coda.ValueType.Number },
            monthlySavings: { type: coda.ValueType.Number },
            totalSavings: { type: coda.ValueType.Number },
            paymentReduction: { type: coda.ValueType.Number },
            rateReduction: { type: coda.ValueType.Number },
            closingCosts: { type: coda.ValueType.Number },
            apr: { type: coda.ValueType.Number },
          }
        }),
        cashOutRefinance: coda.makeObjectSchema({ 
          properties: {
            newBalance: { type: coda.ValueType.Number },
            ltv: { type: coda.ValueType.Number },
            monthlyPayment: { type: coda.ValueType.Number },
            cashOutCost: { type: coda.ValueType.Number },
            effectiveRate: { type: coda.ValueType.Number },
            breakEvenMonths: { type: coda.ValueType.Number },
            riskAssessment: { type: coda.ValueType.String },
          }
        }),
        breakEvenAnalysis: coda.makeObjectSchema({ 
          properties: {
            breakEvenMonths: { type: coda.ValueType.Number },
            netBreakEvenMonths: { type: coda.ValueType.Number },
            monthlySavings: { type: coda.ValueType.Number },
            annualSavings: { type: coda.ValueType.Number },
            fiveYearSavings: { type: coda.ValueType.Number },
            tenYearSavings: { type: coda.ValueType.Number },
          }
        }),
        netTangibleBenefit: coda.makeObjectSchema({ 
          properties: {
            hasRateBenefit: { type: coda.ValueType.Boolean },
            hasPaymentBenefit: { type: coda.ValueType.Boolean },
            monthlyBenefit: { type: coda.ValueType.Number },
            annualBenefit: { type: coda.ValueType.Number },
            breakEvenTimeValue: { type: coda.ValueType.Number },
            benefitScore: { type: coda.ValueType.Number },
          }
        }),
        recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      }
    }),
    execute: async function ([currentBalance, currentRate, currentPayment, newRate, closingCosts, cashOutAmount = 0, propertyValue, remainingTerm]) {
      // Standard refinance calculations
      const newPayment = calculateMonthlyPayment(currentBalance, newRate, remainingTerm);
      const monthlySavings = currentPayment - newPayment;
      
      const standardRefinance = {
        newPayment,
        monthlySavings,
        totalSavings: monthlySavings * remainingTerm - closingCosts,
        paymentReduction: (monthlySavings / currentPayment) * 100,
        rateReduction: (currentRate - newRate) * 100,
        closingCosts,
        apr: calculateAPR(currentBalance, newRate, closingCosts, remainingTerm),
      };

      // Cash-out refinance analysis
      const newBalance = currentBalance + cashOutAmount + closingCosts;
      const ltv = (newBalance / propertyValue) * 100;
      const cashOutPayment = calculateMonthlyPayment(newBalance, newRate, 360);
      
      const cashOutRefinance = {
        newBalance,
        ltv,
        monthlyPayment: cashOutPayment,
        cashOutCost: cashOutPayment - calculateMonthlyPayment(currentBalance + closingCosts, newRate, 360),
        effectiveRate: calculateEffectiveRate(cashOutAmount, cashOutPayment - newPayment, 360),
        breakEvenMonths: cashOutAmount > 0 ? Math.ceil(closingCosts / Math.max(1, cashOutAmount * 0.005)) : 0,
        riskAssessment: assessCashOutRisk(ltv, newRate - currentRate, cashOutAmount / propertyValue)
      };

      // Break-even analysis
      const breakEvenMonths = Math.ceil(closingCosts / Math.max(1, monthlySavings));
      const breakEvenAnalysis = {
        breakEvenMonths,
        netBreakEvenMonths: Math.ceil((closingCosts - cashOutAmount * 0.01) / Math.max(1, monthlySavings)),
        monthlySavings,
        annualSavings: monthlySavings * 12,
        fiveYearSavings: monthlySavings * 60 - closingCosts,
        tenYearSavings: monthlySavings * 120 - closingCosts,
      };

      // Net tangible benefit
      const monthlyBenefit = monthlySavings + (cashOutAmount * 0.005);
      const netTangibleBenefit = {
        hasRateBenefit: currentRate > newRate,
        hasPaymentBenefit: monthlySavings > 0,
        monthlyBenefit,
        annualBenefit: monthlyBenefit * 12,
        breakEvenTimeValue: calculateTimeValue(breakEvenMonths, monthlyBenefit),
        benefitScore: calculateBenefitScore(currentRate - newRate, monthlySavings, breakEvenMonths, cashOutAmount)
      };

      const recommendations = generateRefinanceRecommendations(
        standardRefinance,
        cashOutRefinance,
        { breakEvenMonths },
        netTangibleBenefit
      );

      return {
        standardRefinance,
        cashOutRefinance,
        breakEvenAnalysis,
        netTangibleBenefit,
        recommendations,
      };
    }
  });

  // Refinance Scenario Comparison
  pack.addFormula({
    name: "RefinanceScenarioComparison",
    description: "Compare different refinance scenarios",
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentBalance", description: "Current loan balance" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentRate", description: "Current interest rate" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "propertyValue", description: "Current property value" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "monthlyIncome", description: "Monthly income" }),
    ],
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        scenarioType: { type: coda.ValueType.String },
        newPayment: { type: coda.ValueType.Number },
        totalCosts: { type: coda.ValueType.Number },
        breakEven: { type: coda.ValueType.Number },
        benefitScore: { type: coda.ValueType.Number },
        recommendation: { type: coda.ValueType.String },
      },
    }),
    execute: async function ([currentBalance, currentRate, propertyValue, monthlyIncome]) {
      const scenarios = [
        { type: "Rate/Term", rate: currentRate - 0.005, cashOut: 0 },
        { type: "Cash-Out Min", rate: currentRate - 0.0025, cashOut: 25000 },
        { type: "Cash-Out Max", rate: currentRate, cashOut: propertyValue * 0.8 - currentBalance },
        { type: "Term Reduction", rate: currentRate - 0.0025, term: 180 },
      ];

      return scenarios.map(scenario => {
        const analysis = analyzeRefinanceScenario(
          currentBalance,
          currentRate,
          scenario.rate,
          propertyValue,
          monthlyIncome,
          scenario.cashOut || 0,
          scenario.term || 360
        );

        return {
          scenarioType: scenario.type,
          newPayment: analysis.payment,
          totalCosts: analysis.costs,
          breakEven: analysis.breakEven,
          benefitScore: analysis.benefitScore,
          recommendation: analysis.recommendation,
        };
      });
    }
  });

  // Closing Cost Analysis
  pack.addFormula({
    name: "ClosingCostAnalysis",
    description: "Detailed analysis of closing costs and fees",
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: "loanAmount", description: "New loan amount" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "propertyValue", description: "Property value" }),
      coda.makeParameter({ type: coda.ParameterType.Boolean, name: "isRefinance", description: "Is this a refinance" }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        lenderFees: coda.makeObjectSchema({ 
          properties: {
            origination: { type: coda.ValueType.Number },
            underwriting: { type: coda.ValueType.Number },
            processing: { type: coda.ValueType.Number },
            discount: { type: coda.ValueType.Number },
          }
        }),
        titleFees: coda.makeObjectSchema({ 
          properties: {
            titleInsurance: { type: coda.ValueType.Number },
            lenderPolicy: { type: coda.ValueType.Number },
            settlement: { type: coda.ValueType.Number },
            recording: { type: coda.ValueType.Number },
            refinanceCredit: { type: coda.ValueType.Number },
          }
        }),
        governmentFees: coda.makeObjectSchema({ 
          properties: {
            transferTax: { type: coda.ValueType.Number },
            recordingFees: { type: coda.ValueType.Number },
            floodCert: { type: coda.ValueType.Number },
          }
        }),
        prepaidItems: coda.makeObjectSchema({ 
          properties: {
            prepaidInterest: { type: coda.ValueType.Number },
            escrowTax: { type: coda.ValueType.Number },
            escrowInsurance: { type: coda.ValueType.Number },
          }
        }),
        totalClosingCosts: { type: coda.ValueType.Number },
        apr: { type: coda.ValueType.Number },
        feesAsPercentage: { type: coda.ValueType.Number },
        negotiationTargets: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      }
    }),
    execute: async function ([loanAmount, propertyValue, isRefinance]) {
      const lenderFees = calculateLenderFees(loanAmount, isRefinance);
      const titleFees = calculateTitleFees(loanAmount, propertyValue, isRefinance);
      const governmentFees = calculateGovernmentFees(loanAmount, propertyValue, isRefinance);
      const prepaidItems = calculatePrepaidItems(loanAmount, propertyValue);
      
      const totalClosingCosts = 
        Object.values(lenderFees).reduce((a, b) => a + b, 0) +
        Object.values(titleFees).reduce((a, b) => a + b, 0) +
        Object.values(governmentFees).reduce((a, b) => a + b, 0) +
        Object.values(prepaidItems).reduce((a, b) => a + b, 0);

      return {
        lenderFees,
        titleFees,
        governmentFees,
        prepaidItems,
        totalClosingCosts,
        apr: calculateAPRWithFees(loanAmount, 0.05, totalClosingCosts, 360),
        feesAsPercentage: (totalClosingCosts / loanAmount) * 100,
        negotiationTargets: identifyNegotiableItems(lenderFees, titleFees),
      };
    }
  });
}
        );

        return {
          scenarioType: scenario.type,
          newPayment: analysis.payment,
          totalCosts: analysis.costs,
          breakEven: analysis.breakEven,
          benefitScore: analysis.benefitScore,
          recommendation: analysis.recommendation,
        };
      });
    },
  });

  pack.addFormula({
    name: "ClosingCostAnalysis",
    description: "Detailed analysis of closing costs and fees",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "New loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "propertyValue",
        description: "Property value",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Boolean,
        name: "isRefinance",
        description: "Is this a refinance",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        lenderFees: coda.makeObjectSchema({
          properties: {
            origination: { type: coda.ValueType.Number },
            underwriting: { type: coda.ValueType.Number },
            processing: { type: coda.ValueType.Number },
            discount: { type: coda.ValueType.Number },
          },
        }),
        titleFees: coda.makeObjectSchema({
          properties: {
            titleInsurance: { type: coda.ValueType.Number },
            lenderPolicy: { type: coda.ValueType.Number },
            settlement: { type: coda.ValueType.Number },
            recording: { type: coda.ValueType.Number },
            refinanceCredit: { type: coda.ValueType.Number },
          },
        }),
        governmentFees: coda.makeObjectSchema({
          properties: {
            transferTax: { type: coda.ValueType.Number },
            recordingFees: { type: coda.ValueType.Number },
            floodCert: { type: coda.ValueType.Number },
          },
        }),
        prepaidItems: coda.makeObjectSchema({
          properties: {
            prepaidInterest: { type: coda.ValueType.Number },
            escrowTax: { type: coda.ValueType.Number },
            escrowInsurance: { type: coda.ValueType.Number },
          },
        }),
        totalClosingCosts: { type: coda.ValueType.Number },
        apr: { type: coda.ValueType.Number },
        feesAsPercentage: { type: coda.ValueType.Number },
        negotiationTargets: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      },
    }),
    execute: async function ([loanAmount, propertyValue, isRefinance]) {
      const lenderFees = calculateLenderFees(loanAmount, isRefinance);
      const titleFees = calculateTitleFees(loanAmount, propertyValue, isRefinance);
      const governmentFees = calculateGovernmentFees(loanAmount, propertyValue, isRefinance);
      const prepaidItems = calculatePrepaidItems(loanAmount, propertyValue);

      const totalClosingCosts = Object.values(lenderFees).reduce((a, b) => a + b, 0) +
                              Object.values(titleFees).reduce((a, b) => a + b, 0) +
                              Object.values(governmentFees).reduce((a, b) => a + b, 0) +
                              Object.values(prepaidItems).reduce((a, b) => a + b, 0);

      return {
        lenderFees,
        titleFees,
        governmentFees,
        prepaidItems,
        totalClosingCosts,
        apr: calculateAPRWithFees(loanAmount, 0.05, totalClosingCosts, 360),
        feesAsPercentage: (totalClosingCosts / loanAmount) * 100,
        negotiationTargets: identifyNegotiableItems(lenderFees, titleFees),
      };
    },
  });
}

// Helper functions delegate to lib layer
function analyzeStandardRefinance(
  currentBalance: number,
  currentRate: number,
  currentPayment: number,
  newRate: number,
  closingCosts: number,
  remainingTerm: number
): any {
  const newPayment = calculateMonthlyPayment(currentBalance, newRate, remainingTerm);
  const monthlySavings = currentPayment - newPayment;
  const totalSavings = (monthlySavings * remainingTerm) - closingCosts;
  
  return {
    newPayment,
    monthlySavings,
    totalSavings,
    paymentReduction: (monthlySavings / currentPayment) * 100,
    rateReduction: (currentRate - newRate) * 100,
    closingCosts,
    apr: calculateAPR(currentBalance, newRate, closingCosts, remainingTerm),
  };
}

function analyzeCashOutRefinance(
  currentBalance: number,
  currentRate: number,
  newRate: number,
  cashOutAmount: number,
  propertyValue: number,
  closingCosts: number
): any {
  const newBalance = currentBalance + cashOutAmount + closingCosts;
  const ltv = (newBalance / propertyValue) * 100;
  const monthlyPayment = calculateMonthlyPayment(newBalance, newRate, 360);
  
  const baseRefinancePayment = calculateMonthlyPayment(currentBalance + closingCosts, newRate, 360);
  const cashOutCost = monthlyPayment - baseRefinancePayment;
  const effectiveRate = calculateEffectiveRate(cashOutAmount, cashOutCost, 360);

  return {
    newBalance,
    ltv,
    monthlyPayment,
    cashOutCost,
    effectiveRate,
    breakEvenMonths: Math.ceil(closingCosts / (cashOutAmount * 0.005)),
    riskAssessment: assessCashOutRisk(ltv, newRate - currentRate, cashOutAmount / propertyValue),
  };
}

function analyzeTermModification(
  currentBalance: number,
  currentRate: number,
  newRate: number,
  remainingTerm: number
): any {
  const scenarios = [
    { term: 180, name: "15 Year" },
    { term: 240, name: "20 Year" },
    { term: 300, name: "25 Year" },
    { term: 360, name: "30 Year" },
  ];

  return scenarios.map(scenario => {
    const payment = calculateMonthlyPayment(currentBalance, newRate, scenario.term);
    const totalInterest = (payment * scenario.term) - currentBalance;
    const currentTermPayment = calculateMonthlyPayment(currentBalance, currentRate, remainingTerm);
    
    return {
      termYears: scenario.term / 12,
      monthlyPayment: payment,
      paymentDifference: payment - currentTermPayment,
      totalInterest,
      interestSavings: (currentTermPayment * remainingTerm - currentBalance) - totalInterest,
      paymentToIncomeRequired: payment / ((payment * 12) / 0.28),
    };
  });
}

function analyzeBreakEven(
  currentPayment: number,
  newPayment: number,
  closingCosts: number,
  cashOutAmount: number,
  monthlySavings: number
): any {
  const breakEvenMonths = Math.ceil(closingCosts / monthlySavings);
  const netClosingCosts = closingCosts - (cashOutAmount * 0.01);
  const netBreakEvenMonths = Math.ceil(netClosingCosts / monthlySavings);

  return {
    breakEvenMonths,
    netBreakEvenMonths,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    fiveYearSavings: (monthlySavings * 60) - closingCosts,
    tenYearSavings: (monthlySavings * 120) - closingCosts,
  };
}

function analyzeNetTangibleBenefit(
  currentRate: number,
  newRate: number,
  currentPayment: number,
  newPayment: number,
  breakEvenMonths: number,
  cashOutAmount: number
): any {
  const rateReduction = currentRate - newRate;
  const paymentReduction = currentPayment - newPayment;
  const monthlyBenefit = paymentReduction + (cashOutAmount * 0.005);

  return {
    hasRateBenefit: rateReduction > 0,
    hasPaymentBenefit: paymentReduction > 0,
    monthlyBenefit,
    annualBenefit: monthlyBenefit * 12,
    breakEvenTimeValue: calculateTimeValue(breakEvenMonths, monthlyBenefit),
    benefitScore: calculateBenefitScore(rateReduction, paymentReduction, breakEvenMonths, cashOutAmount),
  };
}

function analyzeDebtConsolidation(
  cashOutAmount: number,
  currentBalance: number,
  newRate: number,
  closingCosts: number
): any {
  const creditCardRate = 0.18;
  const mortgagePayment = calculateMonthlyPayment(cashOutAmount, newRate, 360);
  const creditCardPayment = calculateMonthlyPayment(cashOutAmount, creditCardRate, 360);
  
  return {
    monthlySavings: creditCardPayment - mortgagePayment,
    interestRateSavings: creditCardRate - newRate,
    totalInterestSaved: (creditCardPayment * 360) - (mortgagePayment * 360),
    taxDeductibleInterest: true,
    breakevenMonths: Math.ceil(closingCosts / (creditCardPayment - mortgagePayment)),
    effectiveAPR: calculateEffectiveAPR(cashOutAmount, closingCosts, newRate, 360),
  };
}

function analyzeInvestmentPotential(
  cashOutAmount: number,
  newRate: number,
  monthlySavings: number
): any {
  const investmentScenarios = [
    { rate: 0.05, name: "Conservative (5%)" },
    { rate: 0.07, name: "Moderate (7%)" },
    { rate: 0.10, name: "Aggressive (10%)" },
  ];

  return {
    scenarios: investmentScenarios.map(scenario => ({
      scenario: scenario.name,
      fiveYearReturn: calculateInvestmentReturn(cashOutAmount, scenario.rate, 5),
      tenYearReturn: calculateInvestmentReturn(cashOutAmount, scenario.rate, 10),
      breakevenYears: calculateInvestmentBreakeven(cashOutAmount, newRate, scenario.rate),
      effectiveReturn: scenario.rate - newRate,
      monthlySavingsGrowth: calculateSavingsGrowth(monthlySavings, scenario.rate, 10),
    })),
    recommendedStrategy: recommendInvestmentStrategy(newRate, cashOutAmount),
  };
}

function analyzeTaxImpact(
  currentBalance: number,
  cashOutAmount: number,
  closingCosts: number,
  currentRate: number,
  newRate: number
): any {
  const currentYearInterest = currentBalance * currentRate;
  const newYearInterest = (currentBalance + cashOutAmount) * newRate;
  const deductibleClosingCosts = closingCosts * 0.2;

  return {
    deductibleInterestChange: newYearInterest - currentYearInterest,
    deductibleClosingCosts,
    taxBenefit: calculateTaxBenefit(newYearInterest, currentYearInterest, 0.25),
    cashOutTaxImplications: assessCashOutTaxImplications(cashOutAmount),
    longTermTaxStrategy: recommendTaxStrategy(newYearInterest, cashOutAmount),
  };
}
