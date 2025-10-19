import * as coda from '@codahq/packs-sdk';
import { createMortgage, MortgageProgram } from '@lib/mortgages';
import { calculateMonthlyPayment } from '@lib/analysis/analysisHelpers';

export function registerMortgageFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: "DetailedAmortization",
    description: "Generate detailed amortization analysis",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "The loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "interestRate",
        description: "Annual interest rate (as decimal)",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "mortgageProgram",
        description: "Type of mortgage program",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "yearlyMilestones",
        description: "Number of yearly milestones to show",
        optional: true,
      }),
    ],
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
      properties: {
        year: { type: coda.ValueType.Number },
        remainingBalance: { type: coda.ValueType.Number },
        principalPaid: { type: coda.ValueType.Number },
        interestPaid: { type: coda.ValueType.Number },
        totalPaid: { type: coda.ValueType.Number },
        equityBuilt: { type: coda.ValueType.Number },
        principalRatio: { type: coda.ValueType.Number },
        interestRatio: { type: coda.ValueType.Number },
      },
    }),
    execute: async function ([loanAmount, interestRate, mortgageProgram, yearlyMilestones = 5]) {
      const mortgage = createMortgage({
        loanAmount,
        interestRate,
        mortgageProgram: mortgageProgram as MortgageProgram,
      });

      const milestones = [];
      const termInYears = mortgage.amortizationTable.length / 12;
      const interval = Math.max(1, Math.floor(termInYears / yearlyMilestones));

      for (let year = interval; year <= termInYears; year += interval) {
        const monthIndex = year * 12 - 1;
        if (monthIndex < mortgage.amortizationTable.length) {
          const totalPrincipalPaid = loanAmount - mortgage.amortizationTable[monthIndex].periodEndingBalance;
          const totalInterestPaid = mortgage.amortizationTable.slice(0, monthIndex + 1)
            .reduce((sum, period) => sum + period.interest, 0);

          milestones.push({
            year,
            remainingBalance: mortgage.amortizationTable[monthIndex].periodEndingBalance,
            principalPaid: totalPrincipalPaid,
            interestPaid: totalInterestPaid,
            totalPaid: totalPrincipalPaid + totalInterestPaid,
            equityBuilt: totalPrincipalPaid / loanAmount * 100,
            principalRatio: totalPrincipalPaid / (totalPrincipalPaid + totalInterestPaid),
            interestRatio: totalInterestPaid / (totalPrincipalPaid + totalInterestPaid),
          });
        }
      }

      return milestones;
    },
  });

  pack.addFormula({
    name: "InterestAnalysis",
    description: "Comprehensive interest rate analysis",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "The loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "interestRate",
        description: "Annual interest rate (as decimal)",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "mortgageProgram",
        description: "Type of mortgage program",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        effectiveRate: { type: coda.ValueType.Number },
        averageMonthlyInterest: { type: coda.ValueType.Number },
        totalInterest: { type: coda.ValueType.Number },
        interestToLoanRatio: { type: coda.ValueType.Number },
        dailyInterest: { type: coda.ValueType.Number },
        yearlyInterestBreakdown: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, interest: { type: coda.ValueType.Number }, principal: { type: coda.ValueType.Number }, ratio: { type: coda.ValueType.Number } } }) },
      },
    }),
    execute: async function ([loanAmount, interestRate, mortgageProgram]) {
      const mortgage = createMortgage({
        loanAmount,
        interestRate,
        mortgageProgram: mortgageProgram as MortgageProgram,
      });

      const yearlyInterestBreakdown: { year: number; interest: number; principal: number; ratio: number }[] = [];
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;
      let currentYear = 1;

      mortgage.amortizationTable.forEach((period, index) => {
        yearlyInterest += period.interest;
        yearlyPrincipal += period.principal;

        if ((index + 1) % 12 === 0 || index === mortgage.amortizationTable.length - 1) {
          yearlyInterestBreakdown.push({
            year: currentYear,
            interest: yearlyInterest,
            principal: yearlyPrincipal,
            ratio: yearlyInterest / (yearlyInterest + yearlyPrincipal),
          });
          yearlyInterest = 0;
          yearlyPrincipal = 0;
          currentYear++;
        }
      });

      return {
        effectiveRate: (mortgage.totalInterest / loanAmount) / (mortgage.amortizationTable.length / 12),
        averageMonthlyInterest: mortgage.totalInterest / mortgage.amortizationTable.length,
        totalInterest: mortgage.totalInterest,
        interestToLoanRatio: mortgage.totalInterest / loanAmount,
        dailyInterest: (interestRate * loanAmount) / 365,
        yearlyInterestBreakdown,
      };
    },
  });

  pack.addFormula({
    name: "ARMScenarioAnalysis",
    description: "Analyze different ARM scenarios and risks",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "loanAmount",
        description: "The loan amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "initialRate",
        description: "Initial interest rate",
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: "armType",
        description: "Type of ARM (e.g., 5/1, 7/1)",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "margin",
        description: "ARM margin",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "indexRate",
        description: "Current index rate",
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        initialPayment: { type: coda.ValueType.Number },
        worstCasePayment: { type: coda.ValueType.Number },
        paymentShock: { type: coda.ValueType.Number },
        breakEvenRate: { type: coda.ValueType.Number },
        adjustmentScenarios: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, rate: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, change: { type: coda.ValueType.Number } } }) },
        rateProjections: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { scenario: { type: coda.ValueType.String }, rate: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number } } }) },
        riskAssessment: { type: coda.ValueType.String },
        recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      },
    }),
    execute: async function ([loanAmount, initialRate, armType, margin, indexRate]) {
      const [fixedPeriod, adjustmentPeriod] = armType.split('/').map(Number);
      
      const initialPayment = calculateMonthlyPayment(loanAmount, initialRate, 360);
      
      const maxLifetimeCap = 0.05;
      const worstCaseRate = initialRate + maxLifetimeCap;
      const worstCasePayment = calculateMonthlyPayment(loanAmount, worstCaseRate, 360);
      
      const paymentShock = ((worstCasePayment - initialPayment) / initialPayment) * 100;
      const breakEvenRate = initialRate + 0.02;
      
      const adjustmentScenarios: { year: number; rate: number; payment: number; change: number }[] = [];
      
      for (let year = fixedPeriod; year <= 30; year += adjustmentPeriod) {
        const projectedRate = Math.min(indexRate + margin, worstCaseRate);
        const payment = calculateMonthlyPayment(loanAmount, projectedRate, 360);
        
        adjustmentScenarios.push({
          year,
          rate: projectedRate,
          payment,
          change: ((payment - initialPayment) / initialPayment) * 100,
        });
      }
      
      const rateProjections = [
        { scenario: "Best Case", rate: initialRate, payment: initialPayment },
        { scenario: "Expected Case", rate: indexRate + margin, payment: calculateMonthlyPayment(loanAmount, indexRate + margin, 360) },
        { scenario: "Worst Case", rate: worstCaseRate, payment: worstCasePayment },
      ];
      
      let riskAssessment;
      const recommendations = [];
      
      if (paymentShock > 50) {
        riskAssessment = "High Risk";
        recommendations.push("Consider fixed-rate alternative");
        recommendations.push("Build significant payment reserves");
      } else if (paymentShock > 25) {
        riskAssessment = "Moderate Risk";
        recommendations.push("Plan for payment increases");
        recommendations.push("Consider extra payments during fixed period");
      } else {
        riskAssessment = "Lower Risk";
        recommendations.push("Monitor rates approaching adjustment");
      }
      
      return {
        initialPayment,
        worstCasePayment,
        paymentShock,
        breakEvenRate,
        adjustmentScenarios,
        rateProjections,
        riskAssessment,
        recommendations,
      };
    },
  });

  pack.addFormula({
    name: "HELOCAnalysis",
    description: "Analyze HELOC scenarios and payments",
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "propertyValue",
        description: "Current property value",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "existingMortgageBalance",
        description: "Existing mortgage balance",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "requestedLineAmount",
        description: "Requested HELOC amount",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "helocRate",
        description: "HELOC interest rate",
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: "drawPeriodYears",
        description: "Draw period in years",
        optional: true,
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        availableEquity: { type: coda.ValueType.Number },
        maxLineAmount: { type: coda.ValueType.Number },
        combinedLTV: { type: coda.ValueType.Number },
        interestOnlyPayment: { type: coda.ValueType.Number },
        fullyAmortizedPayment: { type: coda.ValueType.Number },
        drawPeriodSchedule: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, type: { type: coda.ValueType.String }, balance: { type: coda.ValueType.Number } } }) },
        repaymentSchedule: { type: coda.ValueType.Array, items: coda.makeObjectSchema({ properties: { year: { type: coda.ValueType.Number }, payment: { type: coda.ValueType.Number }, type: { type: coda.ValueType.String }, balance: { type: coda.ValueType.Number } } }) },
        paymentShock: { type: coda.ValueType.Number },
        recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
      },
    }),
    execute: async function ([
      propertyValue, 
      existingMortgageBalance, 
      requestedLineAmount, 
      helocRate, 
      drawPeriodYears = 10
    ]) {
      const maxCLTV = 0.85;
      const availableEquity = propertyValue * maxCLTV - existingMortgageBalance;
      const maxLineAmount = Math.min(availableEquity, requestedLineAmount);
      
      const combinedLTV = ((existingMortgageBalance + maxLineAmount) / propertyValue) * 100;
      
      const interestOnlyPayment = (maxLineAmount * (helocRate / 12));
      const fullyAmortizedPayment = calculateMonthlyPayment(
        maxLineAmount, 
        helocRate, 
        (30 - drawPeriodYears) * 12
      );
      
      const drawPeriodSchedule = [];
      for (let year = 1; year <= drawPeriodYears; year++) {
        drawPeriodSchedule.push({
          year,
          payment: interestOnlyPayment,
          type: "Interest Only",
          balance: maxLineAmount,
        });
      }
      
      const repaymentSchedule = [];
      let balance = maxLineAmount;
      for (let year = drawPeriodYears + 1; year <= 30; year++) {
        const yearlyPrincipal = fullyAmortizedPayment * 12 - (balance * helocRate);
        balance -= yearlyPrincipal;
        
        repaymentSchedule.push({
          year,
          payment: fullyAmortizedPayment,
          type: "Fully Amortizing",
          balance: Math.max(0, balance),
        });
      }
      
      const paymentShock = ((fullyAmortizedPayment - interestOnlyPayment) / interestOnlyPayment) * 100;
      
      const recommendations = [];
      if (paymentShock > 50) {
        recommendations.push("Consider making principal payments during draw period");
        recommendations.push("Plan for significant payment increase after draw period");
      }
      if (combinedLTV > 80) {
        recommendations.push("High CLTV - consider lower line amount");
      }
      if (requestedLineAmount > maxLineAmount) {
        recommendations.push("Requested amount exceeds available equity");
      }
      
      return {
        availableEquity,
        maxLineAmount,
        combinedLTV,
        interestOnlyPayment,
        fullyAmortizedPayment,
        drawPeriodSchedule,
        repaymentSchedule,
        paymentShock,
        recommendations,
      };
    },
  });
}
