import { createMortgage } from '../mortgages/createMortgage';
import { Mortgage } from '../mortgages';
import { Deal, DealInput } from './types';
import { DEAL_CONSTANTS, PAYMENT_CALCULATION_CONSTANTS } from '../config/constants';
import { requirePositive } from '../core/validators';
import { ValidationError } from '../core/validation-error';



export const createDeal = (dealInput: DealInput): Deal => {
    const {
        investor,
        purchaseProperty,
        collateralProperty,
        loanToValue,
        defaultInterestRate,
        mortgageProgram,
        managementPctFee,
        closingCost,
        occupancy,
    } = dealInput;

    try {
        requirePositive(loanToValue, 'loanToValue');
        requirePositive(defaultInterestRate, 'defaultInterestRate');
        requirePositive(managementPctFee >= 0 ? managementPctFee + 1 : -1, 'managementPctFee');
    } catch (e) { if (e instanceof ValidationError) throw e; else throw new ValidationError('Invalid deal input'); }

    const loanAmount = collateralProperty.askingPrice * loanToValue;
    const downPayment = purchaseProperty.askingPrice - loanAmount;

    const investorInterestRate: number | undefined =
        investor.qualifiedMortgageRate?.[occupancy]?.[mortgageProgram]?.interestRate;

    const interestRate: number = investorInterestRate ? investorInterestRate : defaultInterestRate;

    const mortgage: Mortgage = createMortgage({
        loanAmount,
        interestRate,
        mortgageProgram,
    });

    const monthlyHOA: number = purchaseProperty.monthlyHOA ? purchaseProperty.monthlyHOA : 0;
    const monthlyTax: number = purchaseProperty.monthlyTax;
    const monthlyInsurance: number = purchaseProperty.monthlyInsurance;
    const monthlyEscrow: number = mortgage.initialPeriodicPayment + monthlyTax + monthlyInsurance;
    const monthlyPropertyExpense: number = monthlyEscrow + monthlyHOA;
    const monthlyPropertyIncome: number = purchaseProperty.monthlyRent * (1 - managementPctFee);
    const discountedPropertyIncome: number = (monthlyPropertyIncome * DEAL_CONSTANTS.DISCOUNTED_INCOME_FACTOR_NUMERATOR) / DEAL_CONSTANTS.DISCOUNTED_INCOME_FACTOR_DENOMINATOR;
    const postDealOverallFixedExpense: number = investor.monthlyFixedExpense + monthlyPropertyExpense;
    const postDealOverallMonthlyIncome: number = investor.monthlyPostTaxIncome + discountedPropertyIncome;
    const postDealOverallMonthlySavings: number =
        postDealOverallMonthlyIncome - postDealOverallFixedExpense - investor.monthlyVariableExpense;
    const postDealCash: number = investor.cash - downPayment - closingCost;
    const postDealCashPerEscrowInMonths: number = postDealCash / monthlyEscrow;
    const annualPercentRate: number =
        ((closingCost + mortgage.totalInterest) / loanAmount) / (mortgage.amortizationTable.length / PAYMENT_CALCULATION_CONSTANTS.MONTHS_PER_YEAR) * 100;
    const noIncomePaymentSurvivingMonths: number = postDealCash / postDealOverallFixedExpense;
    const noIncomeLifeSurvivingMonths: number =
        postDealCash / (postDealOverallFixedExpense + investor.monthlyVariableExpense);

    return {
        mortgage,
        downPayment,
        annualPercentRate,
        monthlyPropertyIncome,
        discountedPropertyIncome,
        monthlyPropertyExpense,
        postDealOverallFixedExpense,
        postDealOverallMonthlyIncome,
        postDealOverallMonthlySavings,
        postDealCash,
        postDealCashPerEscrowInMonths,
        noIncomePaymentSurvivingMonths,
        noIncomeLifeSurvivingMonths,
        ...dealInput,
    };
};