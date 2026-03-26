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
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.pack = void 0;
const coda = __importStar(require("@codahq/packs-sdk"));
const formulas_1 = require("./formulas");
const sync_tables_1 = require("./sync-tables");
exports.pack = coda.newPack();
// Register formula groups (modular)
(0, formulas_1.registerFormattingFormulas)(exports.pack);
(0, formulas_1.registerCreationFormulas)(exports.pack);
(0, formulas_1.registerAnalysisFormulas)(exports.pack);
(0, formulas_1.registerPaymentFormulas)(exports.pack);
(0, formulas_1.registerMortgageFormulas)(exports.pack);
(0, formulas_1.registerQualificationFormulas)(exports.pack);
(0, formulas_1.registerRiskFormulas)(exports.pack);
(0, formulas_1.registerRefinanceFormulas)(exports.pack);
(0, formulas_1.registerPropertyFormulas)(exports.pack);
// Sync tables
(0, sync_tables_1.registerAmortizationSyncTable)(exports.pack);
(0, sync_tables_1.registerDealsSyncTable)(exports.pack);
// Column formats
exports.pack.addColumnFormat({ name: "Currency", instructions: "Format as currency with optional decimals", formulaName: "FormatCurrency" });
exports.pack.addColumnFormat({ name: "Percentage", instructions: "Format as percentage", formulaName: "FormatPercentage" });
exports.pack.addColumnFormat({ name: "Rate", instructions: "Format as interest rate", formulaName: "FormatRate" });
exports.pack.addColumnFormat({ name: "MonthlyPayment", instructions: "Format as monthly payment amount", formulaName: "FormatMonthlyPayment" });
exports.pack.addColumnFormat({ name: "LoanAmount", instructions: "Format as loan amount", formulaName: "FormatLoanAmount" });
// All formula implementations have been extracted to their respective modules
// This file now only orchestrates registration and configuration
