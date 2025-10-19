import { createInvestor } from '@lib/investors/createInvestor';
import { Investor, InvestorInput } from '@lib/investors/types';

export class InvestorService {
  create(input: InvestorInput): Investor { return createInvestor(input); }
}

export const investorService = new InvestorService();
