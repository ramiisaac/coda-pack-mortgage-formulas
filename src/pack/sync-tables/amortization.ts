import * as coda from '@codahq/packs-sdk';
import { createMortgage } from '@lib/mortgages';
import { MortgageProgram } from '@lib/mortgages/types';
import { ValidationError } from '@lib/core/validation-error';

// Amortization Schedule Sync Table Schema
const AmortizationRowSchema = coda.makeObjectSchema({
  properties: {
    scheduleId: { type: coda.ValueType.String },
    period: { type: coda.ValueType.Number },
    payment: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency },
    rate: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Percent },
    interest: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency },
    principal: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency },
    periodEndingBalance: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency },
    loanAmount: { type: coda.ValueType.Number, codaType: coda.ValueHintType.Currency },
    mortgageProgram: { type: coda.ValueType.String },
    createdAt: { type: coda.ValueType.String, codaType: coda.ValueHintType.DateTime },
  },
  displayProperty: 'period',
  idProperty: 'scheduleId',
});

export function registerAmortizationSyncTable(pack: coda.PackDefinitionBuilder) {
  pack.addSyncTable({
    name: 'AmortizationSchedules',
    description: 'Detailed amortization schedules for mortgages',
    identityName: 'AmortizationSchedule',
    schema: AmortizationRowSchema,
    formula: {
      name: 'SyncAmortizationSchedules',
      description: 'Sync amortization schedule data',
      parameters: [
        coda.makeParameter({
          type: coda.ParameterType.Number,
          name: 'loanAmount',
          description: 'Loan amount to generate schedule for',
        }),
        coda.makeParameter({
          type: coda.ParameterType.Number,
          name: 'interestRate',
          description: 'Interest rate (decimal)',
        }),
        coda.makeParameter({
          type: coda.ParameterType.String,
          name: 'mortgageProgram',
          description: 'Mortgage program type',
        }),
      ],
      execute: async function ([loanAmount, interestRate, mortgageProgram], _context) {
        try {
          const mortgage = createMortgage({
            loanAmount,
            interestRate,
            mortgageProgram: mortgageProgram as MortgageProgram,
          });

          const scheduleId = `${loanAmount}-${interestRate}-${mortgageProgram}`;
          const createdAt = new Date().toISOString();

          return {
            result: mortgage.amortizationTable.map(row => ({
              scheduleId: `${scheduleId}-${row.period}`,
              period: row.period,
              payment: row.payment,
              rate: row.rate,
              interest: row.interest,
              principal: row.principal,
              periodEndingBalance: row.periodEndingBalance,
              loanAmount,
              mortgageProgram,
              createdAt,
            })),
          };
        } catch (e) {
          if (e instanceof ValidationError) {
            throw new coda.UserVisibleError(e.message);
          }
          throw e;
        }
      },
    },
  });
}
