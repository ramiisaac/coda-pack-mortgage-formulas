import { Property } from '@lib/properties/types';
import { Investor } from '@lib/investors/types';
import { Mortgage } from '@lib/mortgages/types';
import { Deal } from '@lib/deals/types';

interface BaseRepo<T> { all(): T[]; add(entity: T): void; clear(): void; }

class InMemoryRepo<T> implements BaseRepo<T> {
  private list: T[] = [];
  all() { return [...this.list]; }
  add(entity: T) { this.list.push(entity); }
  clear() { this.list = []; }
}

export const propertyRepo = new InMemoryRepo<Property>();
export const investorRepo = new InMemoryRepo<Investor>();
export const mortgageRepo = new InMemoryRepo<Mortgage>();
export const dealRepo = new InMemoryRepo<Deal>();
