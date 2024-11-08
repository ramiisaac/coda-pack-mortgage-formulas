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
const properties_1 = require("@lib/properties");
const deals_1 = require("@lib/deals");
const schemas_1 = require("./schemas");
const helpers_1 = require("./helpers");
exports.pack = coda.newPack();
// Mortgage Calculation Formulas
exports.pack.addFormula({
    name: "CalculateMonthlyPayment",
    description: "Calculate the monthly payment for a mortgage",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The total loan amount",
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
            autocomplete: ["30_Year_Fixed", "15_Year_Fixed", "3_1_ARM", "5_1_ARM", "7_1_ARM", "10_1_ARM"],
        }),
    ],
    resultType: coda.ValueType.Number,
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram], context) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            return mortgage.initialPeriodicPayment;
        });
    },
});
exports.pack.addFormula({
    name: "GenerateAmortizationSchedule",
    description: "Generate a complete amortization schedule",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "loanAmount",
            description: "The total loan amount",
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
    resultType: coda.ValueType.Array,
    items: coda.makeObjectSchema({
        properties: {
            period: { type: coda.ValueType.Number },
            payment: { type: coda.ValueType.Number },
            principal: { type: coda.ValueType.Number },
            interest: { type: coda.ValueType.Number },
            balance: { type: coda.ValueType.Number },
        },
    }),
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([loanAmount, interestRate, mortgageProgram], context) {
            const mortgage = (0, mortgages_1.createMortgage)({
                loanAmount,
                interestRate,
                mortgageProgram: mortgageProgram,
            });
            return mortgage.amortizationTable;
        });
    },
});
// Property Analysis Formulas
exports.pack.addFormula({
    name: "AnalyzeProperty",
    description: "Analyze a property's metrics",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "property",
            description: "Property details as JSON string",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: schemas_1.PropertySchema,
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([propertyJson], context) {
            const propertyInput = JSON.parse(propertyJson);
            return (0, properties_1.createProperty)(propertyInput);
        });
    },
});
// Deal Analysis Formulas
exports.pack.addFormula({
    name: "AnalyzeDeal",
    description: "Analyze a real estate deal",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.String,
            name: "dealInput",
            description: "Deal details as JSON string",
        }),
    ],
    resultType: coda.ValueType.Object,
    schema: schemas_1.DealSchema,
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([dealJson], context) {
            const dealInput = JSON.parse(dealJson);
            return (0, deals_1.createDeal)(dealInput);
        });
    },
});
// Sync Tables
exports.pack.addSyncTable({
    name: "Properties",
    schema: schemas_1.PropertySchema,
    identityName: "Property",
    formula: {
        name: "SyncProperties",
        description: "Sync property data",
        parameters: [],
        execute: function (_a, context_1) {
            return __awaiter(this, arguments, void 0, function* ([], context) {
                return {
                    result: [], // Your property data would go here
                };
            });
        },
    },
});
exports.pack.addSyncTable({
    name: "Deals",
    schema: schemas_1.DealSchema,
    identityName: "Deal",
    formula: {
        name: "SyncDeals",
        description: "Sync deal data",
        parameters: [],
        execute: function (_a, context_1) {
            return __awaiter(this, arguments, void 0, function* ([], context) {
                return {
                    result: [], // Your deal data would go here
                };
            });
        },
    },
});
// Column Formats
exports.pack.addColumnFormat({
    name: "Currency",
    instructions: "Format as currency with optional decimals",
    formulaName: "FormatCurrency",
});
exports.pack.addColumnFormat({
    name: "Percentage",
    formulaName: "FormatPercentage",
    instructions: "Format as percentage",
});
// Formulas for Column Formats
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
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([amount, decimals = 2], context) {
            const contextFormatter = new helpers_1.NumberFormatContext(helpers_1.currencyFormatter);
            return contextFormatter.executeStrategy(amount, decimals);
        });
    },
});
exports.pack.addFormula({
    name: "FormatPercentage",
    description: "Format as percentage",
    parameters: [
        coda.makeParameter({
            type: coda.ParameterType.Number,
            name: "value",
            description: "Value to format as percentage",
        }),
    ],
    resultType: coda.ValueType.String,
    execute: function (_a, context_1) {
        return __awaiter(this, arguments, void 0, function* ([value], context) {
            const contextFormatter = new helpers_1.NumberFormatContext(helpers_1.percentageFormatter);
            return contextFormatter.executeStrategy(value);
        });
    },
});
//# sourceMappingURL=pack.js.map