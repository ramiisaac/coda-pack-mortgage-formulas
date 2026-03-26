import * as coda from "@codahq/packs-sdk";
import {
  registerFormattingFormulas,
  registerCreationFormulas,
  registerAnalysisFormulas,
  registerPaymentFormulas,
  registerMortgageFormulas,
  registerQualificationFormulas,
  registerRiskFormulas,
  registerRefinanceFormulas,
  registerPropertyFormulas
} from './formulas';
import { registerAmortizationSyncTable, registerDealsSyncTable } from './sync-tables';

export const pack = coda.newPack();

// Register formula groups (modular)
registerFormattingFormulas(pack);
registerCreationFormulas(pack);
registerAnalysisFormulas(pack);
registerPaymentFormulas(pack);
registerMortgageFormulas(pack);
registerQualificationFormulas(pack);
registerRiskFormulas(pack);
registerRefinanceFormulas(pack);
registerPropertyFormulas(pack);

// Sync tables
registerAmortizationSyncTable(pack);
registerDealsSyncTable(pack);

// Column formats
pack.addColumnFormat({ name: "Currency", instructions: "Format as currency with optional decimals", formulaName: "FormatCurrency" });
pack.addColumnFormat({ name: "Percentage", instructions: "Format as percentage", formulaName: "FormatPercentage" });
pack.addColumnFormat({ name: "Rate", instructions: "Format as interest rate", formulaName: "FormatRate" });
pack.addColumnFormat({ name: "MonthlyPayment", instructions: "Format as monthly payment amount", formulaName: "FormatMonthlyPayment" });
pack.addColumnFormat({ name: "LoanAmount", instructions: "Format as loan amount", formulaName: "FormatLoanAmount" });

// All formula implementations have been extracted to their respective modules
// This file now only orchestrates registration and configuration
