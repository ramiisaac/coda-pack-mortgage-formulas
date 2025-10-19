import { ERROR_MESSAGES } from '../config/error-messages';
import { ValidationError } from './validation-error';
import { VALIDATION_LIMITS } from '../config/constants';

export const requirePositive = (value: number, field: string): void => {
  if (value == null || value <= 0) throw new ValidationError(ERROR_MESSAGES.POSITIVE(field), field);
};

export const requireInRange = (value: number, field: string, min: number, max: number): void => {
  if (value < min || value > max) throw new ValidationError(ERROR_MESSAGES.RANGE(field, min, max), field);
};

export const requireDefined = <T>(value: T | undefined | null, field: string): void => {
  if (value === undefined || value === null) throw new ValidationError(ERROR_MESSAGES.REQUIRED(field), field);
};

export const requireValidCreditScore = (score: number, field: string = 'creditScore'): void => {
  requireInRange(score, field, VALIDATION_LIMITS.MIN_CREDIT_SCORE, VALIDATION_LIMITS.MAX_CREDIT_SCORE);
};

export const requireValidInterestRate = (rate: number, field: string = 'interestRate'): void => {
  requireInRange(rate, field, VALIDATION_LIMITS.MIN_INTEREST_RATE, VALIDATION_LIMITS.MAX_INTEREST_RATE);
};

export const requireValidLoanAmount = (amount: number, field: string = 'loanAmount'): void => {
  if (amount < VALIDATION_LIMITS.MIN_LOAN_AMOUNT) {
    throw new ValidationError(ERROR_MESSAGES.POSITIVE(field), field);
  }
};
