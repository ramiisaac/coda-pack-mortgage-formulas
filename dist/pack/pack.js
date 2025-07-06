"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pack = void 0;
const coda = __importStar(require("@codahq/packs-sdk"));
const mortgages_1 = require("@lib/mortgages");
const helpers_1 = require("./helpers");
exports.pack = coda.newPack();
// ------------------------------------------------------------
// Core Payment Calculations
exports.pack.addFormula({
    name: "PaymentSchedule",
    description: "Calculate different payment frequencies and their impact",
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
            monthlyPayment: { type: coda.ValueType.Number },
            biWeeklyPayment: { type: coda.ValueType.Number },
            weeklyPayment: { type: coda.ValueType.Number },
            acceleratedBiWeekly: { type: coda.ValueType.Number },
            acceleratedWeekly: { type: coda.ValueType.Number },
            yearsSavedBiWeekly: { type: coda.ValueType.Number },
            yearsSavedWeekly: { type: coda.ValueType.Number },
            interestSavedBiWeekly: { type: coda.ValueType.Number },
            interestSavedWeekly: { type: coda.ValueType.Number },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            const monthlyPayment = mortgage.initialPeriodicPayment;
            const biWeeklyPayment = monthlyPayment * 12 / 26;
            const weeklyPayment = monthlyPayment * 12 / 52;
            const acceleratedBiWeekly = monthlyPayment / 2;
            const acceleratedWeekly = monthlyPayment / 4;
            // Calculate time and interest savings
            const regularTotalInterest = mortgage.totalInterest;
            const biWeeklyMortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            // Simplified calculations for example
            const yearsSavedBiWeekly = mortgage.amortizationTable.length / 12 * 0.15;
            const yearsSavedWeekly = mortgage.amortizationTable.length / 12 * 0.17;
            const interestSavedBiWeekly = regularTotalInterest * 0.15;
            const interestSavedWeekly = regularTotalInterest * 0.17;
            return {
                monthlyPayment,
                biWeeklyPayment,
                weeklyPayment,
                acceleratedBiWeekly,
                acceleratedWeekly,
                yearsSavedBiWeekly,
                yearsSavedWeekly,
                interestSavedBiWeekly,
                interestSavedWeekly,
            };
        });
    },
});
exports.pack.addFormula({
    name: "ExtraPaymentAnalysis",
    description: "Analyze impact of extra payments",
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
            name: "extraMonthly",
            description: "Extra monthly payment amount",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
        properties: {
            originalTerm: { type: coda.ValueType.Number },
            newTerm: { type: coda.ValueType.Number },
            yearsSaved: { type: coda.ValueType.Number },
            totalInterestSaved: { type: coda.ValueType.Number },
            totalPaymentSaved: { type: coda.ValueType.Number },
            amortizationEffect: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram, extraMonthly]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            // Calculate impact of extra payments
            const regularPayment = mortgage.initialPeriodicPayment;
            const totalPayment = regularPayment + extraMonthly;
            // Simplified calculations for example
            const originalTerm = mortgage.amortizationTable.length;
            const newTerm = originalTerm * (regularPayment / totalPayment);
            const yearsSaved = (originalTerm - newTerm) / 12;
            const totalInterestSaved = mortgage.totalInterest * (yearsSaved / (originalTerm / 12));
            const totalPaymentSaved = totalInterestSaved;
            // Generate amortization effect analysis
            const amortizationEffect = [5, 10, 15, 20, 25, 30].map(year => ({
                year,
                regularBalance: loanAmount * (1 - year / (originalTerm / 12)),
                acceleratedBalance: loanAmount * (1 - year / (newTerm / 12)),
                savings: loanAmount * (year / (originalTerm / 12) - year / (newTerm / 12)),
            }));
            return {
                originalTerm,
                newTerm,
                yearsSaved,
                totalInterestSaved,
                totalPaymentSaved,
                amortizationEffect,
            };
        });
    },
});
// ------------------------------------------------------------
// Advanced Amortization Analysis
exports.pack.addFormula({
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
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram, yearlyMilestones = 5]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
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
        });
    },
});
// ------------------------------------------------------------
// Interest Analysis
exports.pack.addFormula({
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
            yearlyInterestBreakdown: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram]) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            const yearlyInterestBreakdown = [];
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
        });
    },
});
// ------------------------------------------------------------
// Custom Column Formats
exports.pack.addColumnFormat({
    name: "Currency",
    instructions: "Format as currency with optional decimals",
    formulaName: "FormatCurrency",
});
exports.pack.addColumnFormat({
    name: "Percentage",
    instructions: "Format as percentage",
    formulaName: "FormatPercentage",
});
exports.pack.addColumnFormat({
    name: "Rate",
    instructions: "Format as interest rate",
    formulaName: "FormatRate",
});
exports.pack.addColumnFormat({
    name: "MonthlyPayment",
    instructions: "Format as monthly payment amount",
    formulaName: "FormatMonthlyPayment",
});
exports.pack.addColumnFormat({
    name: "LoanAmount",
    instructions: "Format as loan amount",
    formulaName: "FormatLoanAmount",
});
// ------------------------------------------------------------
// Formatting Formulas
exports.pack.addFormula({
    name: "FormatCurrency",
    description: "Format as currency with optional decimals",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "amount",
            description: "Amount to format",
        }),
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "decimals",
            description: "Number of decimal places",
            optional: true,
        }),
    ],
    resultType: coda.ValueType.String,
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([amount, decimals = 2]) {
            const contextFormatter = new helpers_1.NumberFormatContext(helpers_1.currencyFormatter);
            return contextFormatter.executeStrategy(amount, decimals);
        });
    },
});
// ... (continue with other formatting formulas)
// ------------------------------------------------------------
// Ratio Calculations
exports.pack.addFormula({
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
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, propertyValue, monthlyIncome, monthlyDebts, secondaryFinancing = 0, propertyTax, insurance, hoa = 0]) {
            // Calculate LTV ratios
            const ltv = (loanAmount / propertyValue) * 100;
            const cltv = ((loanAmount + secondaryFinancing) / propertyValue) * 100;
            // Calculate housing payment components
            const principalAndInterest = calculateMonthlyPayment(loanAmount, 0.05, 360); // Example rate
            const totalHousingPayment = principalAndInterest + propertyTax + insurance + hoa;
            // Calculate ratios
            const frontEndDTI = (totalHousingPayment / monthlyIncome) * 100;
            const backEndDTI = ((totalHousingPayment + monthlyDebts) / monthlyIncome) * 100;
            const housingRatio = (totalHousingPayment / monthlyIncome) * 100;
            const totalObligationsRatio = ((monthlyDebts + totalHousingPayment) / monthlyIncome) * 100;
            const loanToIncome = loanAmount / (monthlyIncome * 12);
            // Risk analysis
            const riskFactors = [];
            const recommendations = [];
            if (ltv > 80)
                riskFactors.push("High LTV - PMI Required");
            if (cltv > 90)
                riskFactors.push("High CLTV - Additional Risk");
            if (frontEndDTI > 28)
                riskFactors.push("High Housing Ratio");
            if (backEndDTI > 36)
                riskFactors.push("High Back-End DTI");
            if (loanToIncome > 3)
                riskFactors.push("High Loan-to-Income Ratio");
            // Generate recommendations
            if (ltv > 80)
                recommendations.push("Consider larger down payment to avoid PMI");
            if (backEndDTI > 36)
                recommendations.push("Focus on reducing monthly debts");
            if (housingRatio > 28)
                recommendations.push("Consider lower loan amount or higher down payment");
            // Determine qualification status
            let qualificationStatus = "Likely to Qualify";
            if (riskFactors.length >= 3) {
                qualificationStatus = "High Risk - May Not Qualify";
            }
            else if (riskFactors.length >= 1) {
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
        });
    },
});
// ------------------------------------------------------------
// ARM Analysis
exports.pack.addFormula({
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
            adjustmentScenarios: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
            rateProjections: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
            riskAssessment: { type: coda.ValueType.String },
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, initialRate, armType, margin, indexRate]) {
            // Parse ARM type
            const [fixedPeriod, adjustmentPeriod] = armType.split('/').map(Number);
            // Calculate initial payment
            const initialPayment = calculateMonthlyPayment(loanAmount, initialRate, 360);
            // Calculate worst case scenario (assuming max caps)
            const maxLifetimeCap = 0.05; // 5% lifetime cap example
            const worstCaseRate = initialRate + maxLifetimeCap;
            const worstCasePayment = calculateMonthlyPayment(loanAmount, worstCaseRate, 360);
            // Calculate payment shock
            const paymentShock = ((worstCasePayment - initialPayment) / initialPayment) * 100;
            // Calculate break-even rate compared to 30-year fixed
            const breakEvenRate = initialRate + 0.02; // Simplified example
            // Generate adjustment scenarios
            const adjustmentScenarios = [];
            let currentRate = initialRate;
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
            // Generate rate projections
            const rateProjections = [
                { scenario: "Best Case", rate: initialRate, payment: initialPayment },
                { scenario: "Expected Case", rate: indexRate + margin, payment: calculateMonthlyPayment(loanAmount, indexRate + margin, 360) },
                { scenario: "Worst Case", rate: worstCaseRate, payment: worstCasePayment },
            ];
            // Risk assessment
            let riskAssessment;
            const recommendations = [];
            if (paymentShock > 50) {
                riskAssessment = "High Risk";
                recommendations.push("Consider fixed-rate alternative");
                recommendations.push("Build significant payment reserves");
            }
            else if (paymentShock > 25) {
                riskAssessment = "Moderate Risk";
                recommendations.push("Plan for payment increases");
                recommendations.push("Consider extra payments during fixed period");
            }
            else {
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
        });
    },
});
// ------------------------------------------------------------
// HELOC Calculations
exports.pack.addFormula({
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
            name: "heloclRate",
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
            drawPeriodSchedule: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
            repaymentSchedule: { type: coda.ValueType.Array, items: { type: coda.ValueType.Object } },
            paymentShock: { type: coda.ValueType.Number },
            recommendations: { type: coda.ValueType.Array, items: { type: coda.ValueType.String } },
        },
    }),
    execute: function (_a) {
        return __awaiter(this, arguments, void 0, function* ([propertyValue, existingMortgageBalance, requestedLineAmount, helocRate, drawPeriodYears = 10]) {
            // Calculate available equity and max line amount
            const maxCLTV = 0.85; // 85% CLTV limit
            const availableEquity = propertyValue * maxCLTV - existingMortgageBalance;
            const maxLineAmount = Math.min(availableEquity, requestedLineAmount);
            // Calculate CLTV
            const combinedLTV = ((existingMortgageBalance + maxLineAmount) / propertyValue) * 100;
            // Calculate payments
            const interestOnlyPayment = (maxLineAmount * (helocRate / 12));
            const fullyAmortizedPayment = calculateMonthlyPayment(maxLineAmount, helocRate, (30 - drawPeriodYears) * 12);
            // Generate draw period schedule
            const drawPeriodSchedule = [];
            for (let year = 1; year <= drawPeriodYears; year++) {
                drawPeriodSchedule.push({
                    year,
                    payment: interestOnlyPayment,
                    type: "Interest Only",
                    balance: maxLineAmount,
                });
            }
            // Generate repayment schedule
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
            // Calculate payment shock
            const paymentShock = ((fullyAmortizedPayment - interestOnlyPayment) / interestOnlyPayment) * 100;
            // Generate recommendations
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
        });
    },
});
// Helper function for monthly payment calculation
function calculateMonthlyPayment(principal, annualRate, termMonths) {
    const monthlyRate = annualRate / 12;
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);
}
//# sourceMappingURL=pack.js.map