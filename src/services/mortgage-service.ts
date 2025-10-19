import { createMortgage } from '@lib/mortgages';
import { MortgageInput, Mortgage } from '@lib/mortgages/types';

export class MortgageService {
  create(input: MortgageInput): Mortgage {
    return createMortgage(input);
  }
}

export const mortgageService = new MortgageService();
