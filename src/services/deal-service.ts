import { createDeal } from '@lib/deals/createDeal';
import { Deal, DealInput } from '@lib/deals/types';

export class DealService {
  create(input: DealInput): Deal { return createDeal(input); }
}

export const dealService = new DealService();
