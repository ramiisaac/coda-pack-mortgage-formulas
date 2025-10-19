import { VALIDATION_LIMITS } from './constants';

export const ValidationRules = Object.freeze({
  loanAmount: { min: VALIDATION_LIMITS.MIN_LOAN_AMOUNT },
  interestRate: { min: VALIDATION_LIMITS.MIN_INTEREST_RATE, max: VALIDATION_LIMITS.MAX_INTEREST_RATE },
});
