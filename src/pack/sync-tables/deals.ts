import * as coda from '@codahq/packs-sdk';
import { createDeal } from '@lib/deals';
import type { DealInput } from '@lib/deals/types';
import { ValidationError } from '@lib/core/validation-error';

// Deal Sync Table Schema
const DealRowSchema = coda.makeObjectSchema({
  properties: {
    dealId: { type: coda.ValueType.String },
    investorName: { type: coda.ValueType.String },
    propertyAddress: { type: coda.ValueType.String },
    loanAmount: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    downPayment: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    monthlyPayment: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    monthlyPropertyIncome: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    monthlyPropertyExpense: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    postDealCash: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Currency,
    },
    annualPercentRate: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Percent,
    },
    mortgageProgram: { type: coda.ValueType.String },
    occupancy: { type: coda.ValueType.String },
    loanToValue: {
      type: coda.ValueType.Number,
      codaType: coda.ValueHintType.Percent,
    },
    createdAt: {
      type: coda.ValueType.String,
      codaType: coda.ValueHintType.DateTime,
    },
    status: { type: coda.ValueType.String },
  },
  displayProperty: 'dealId',
  idProperty: 'dealId',
});

export function registerDealsSyncTable(pack: coda.PackDefinitionBuilder) {
  pack.addSyncTable({
    name: 'Deals',
    description: 'Investment deal analysis records',
    identityName: 'Deal',
    schema: DealRowSchema,
    formula: {
      name: 'SyncDeals',
      description: 'Sync deal records from external source or manual input',
      parameters: [
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'dealDataJson',
          description: 'JSON array of deal input objects',
        }),
      ],
      execute: async function ([dealDataJson], _context) {
        try {
          const dealInputs = JSON.parse(dealDataJson) as unknown;

          if (!Array.isArray(dealInputs)) {
            throw new coda.UserVisibleError('Deal data must be a JSON array');
          }

          const deals = (dealInputs as DealInput[]).map(
            (input: DealInput, index: number) => {
              try {
                const deal = createDeal(input);
                const dealId = `deal-${Date.now()}-${index}`;

                return {
                  dealId,
                  investorName: deal.investor.name,
                  propertyAddress: deal.purchaseProperty.address,
                  loanAmount: deal.mortgage.loanAmount,
                  downPayment: deal.downPayment,
                  monthlyPayment: deal.mortgage.initialPeriodicPayment,
                  monthlyPropertyIncome: deal.monthlyPropertyIncome,
                  monthlyPropertyExpense: deal.monthlyPropertyExpense,
                  postDealCash: deal.postDealCash,
                  annualPercentRate: deal.annualPercentRate / 100,
                  mortgageProgram: deal.mortgageProgram,
                  occupancy: deal.occupancy,
                  loanToValue: deal.loanToValue,
                  createdAt: new Date().toISOString(),
                  status: 'Generated',
                };
              } catch (e) {
                if (e instanceof ValidationError) {
                  throw new coda.UserVisibleError(
                    `Deal ${index + 1}: ${e.message}`
                  );
                }
                throw e;
              }
            }
          );

          return { result: deals };
        } catch (e: unknown) {
          if (e instanceof coda.UserVisibleError) throw e;
          throw new coda.UserVisibleError(
            `Failed to parse deal data: ${e instanceof Error ? e.message : String(e)}`
          );
        }
      },
    },
  });
}
