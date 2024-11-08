import { Indices } from '../common/types';

/**
 * Interface representing a Mortgage.
 */
export interface Mortgage extends MortgageInput, MortgagePayments { }

/**
 * Interface representing input data for a Mortgage.
 */
export interface MortgageInput {
    loanAmount: number;
    interestRate: number;
    mortgageProgram: MortgageProgram;
}

/**
 * Interface representing properties of a Mortgage Program.
 */
export interface MortgageProgramProps {
    loanLifeInMonths: number;
    paymentFreqPerYear: number;
    initialRateMonths: number | null;
    adjustFreq: number | null;
    interestOnly: boolean;
    benchMark: Indices | null;
    capStructure: number[] | null;
    floor: number | null;
}

/**
 * Interface representing an entry in the Amortization Table.
 */
export interface AmortizedPeriodicFlow {
    period: number;
    payment: number;
    rate: number;
    interest: number;
    principal: number;
    periodEndingBalance: number;
}

/**
 * Interface representing Mortgage Payment details.
 */
export interface MortgagePayments {
    initialPeriodicPayment: number;
    initialAdjustedPeriodicPayment: number;
    lifeCappedAdjustedPeriodicPayment: number;
    rateProgression: number[];
    periodicPaymentProgression: number[];
    totalInterest: number;
    interestToPrincipalRatio: number;
    amortizationTable: AmortizedPeriodicFlow[];
}

/**
 * Type representing various Mortgage Programs.
 */
export type MortgageProgram =
    | "30_Year_Fixed"
    | "15_Year_Fixed"
    | "3_1_ARM"
    | "5_1_ARM"
    | "7_1_ARM"
    | "10_1_ARM"
    | "3_1_InterestOnly"
    | "5_1_InterestOnly"
    | "7_1_InterestOnly"
    | "10_1_InterestOnly";