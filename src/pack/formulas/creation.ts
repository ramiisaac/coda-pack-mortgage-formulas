import * as coda from '@codahq/packs-sdk';
import { createProperty } from '@lib/properties/createProperty';
import { createInvestor } from '@lib/investors/createInvestor';
import { createMortgage } from '@lib/mortgages/createMortgage';
import { createDeal } from '@lib/deals/createDeal';
import { DealSchema } from '../schemas';
import { PropertySchema, InvestorSchema, MortgageSchema } from '../schemas';
import { ValidationError } from '@lib/core/validation-error';
import type { MortgageProgram } from '@lib/mortgages';
import type { OccupancyType } from '@lib/common/types';
import type { Investor, InvestorInput } from '@lib/investors';
import type { Property } from '@lib/properties';

function wrapExec<T>(fn: () => T): T {
  try {
    return fn();
  } catch (e: unknown) {
    if (e instanceof ValidationError) {
      throw new coda.UserVisibleError(e.message);
    }
    throw e;
  }
}

export function registerCreationFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: 'CreateProperty',
    description: 'Create a Property domain object from raw inputs',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'id',
        description: 'Unique property id',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'street',
        description: 'Street address',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'city',
        description: 'City',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'state',
        description: 'State',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'zip',
        description: 'Zip code',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'askingPrice',
        description: 'Asking price',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'sqft',
        description: 'Square footage',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'annualTax',
        description: 'Annual property tax',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'annualInsurance',
        description: 'Annual insurance cost',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'monthlyRent',
        description: 'Expected monthly rent',
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: PropertySchema,
    execute: async ([
      id,
      street,
      city,
      state,
      zip,
      askingPrice,
      sqft,
      annualTax,
      annualInsurance,
      monthlyRent,
    ]) =>
      wrapExec(() =>
        createProperty({
          id,
          street,
          city,
          state,
          zipCode: zip,
          askingPrice,
          sqft,
          annualTax,
          annualInsurance,
          monthlyRent,
          type: 'Single-Family', // default assumption
          fairValue: askingPrice,
          bedrooms: null,
          bathrooms: null,
          monthlyHOA: null,
          annualAppreciation: 0.03,
          apt: undefined,
        })
      ),
  });

  pack.addFormula({
    name: 'CreateInvestor',
    description: 'Create an Investor domain object',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'name',
        description: 'Investor name',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'cash',
        description: 'Available cash',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'annualIncome',
        description: 'Annual gross income',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'taxRate',
        description: 'Effective tax rate (0-0.6)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'fixedExpense',
        description: 'Monthly fixed expense',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'variableExpense',
        description: 'Monthly variable expense',
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: InvestorSchema,
    execute: async ([
      name,
      cash,
      annualIncome,
      taxRate,
      fixedExpense,
      variableExpense,
    ]) =>
      wrapExec(() => {
        const input: InvestorInput = {
          name,
          cash,
          annualIncome,
          taxRate,
          monthlyFixedExpense: fixedExpense,
          monthlyVariableExpense: variableExpense,
          qualifiedMortgageRate: {},
        };
        return createInvestor(input);
      }),
  });

  pack.addFormula({
    name: 'CreateMortgage',
    description:
      'Create a Mortgage object given loan amount, rate, and program',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'loanAmount',
        description: 'Loan amount',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'interestRate',
        description: 'Annual interest rate (decimal)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'program',
        description: 'Mortgage program identifier',
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: MortgageSchema,
    execute: async ([loanAmount, interestRate, program]) =>
      wrapExec(() =>
        createMortgage({
          loanAmount,
          interestRate,
          mortgageProgram: program as MortgageProgram,
        })
      ),
  });

  pack.addFormula({
    name: 'CreateDeal',
    description:
      'Create a Deal by supplying Investor & Property JSON plus deal parameters',
    parameters: [
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'investorJson',
        description: 'JSON string of Investor (from CreateInvestor result)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'purchasePropertyJson',
        description: 'JSON string of purchase Property',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'collateralPropertyJson',
        description: 'JSON string of collateral Property',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'ltv',
        description: 'Loan to value (0-1)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'defaultInterestRate',
        description: 'Default interest rate (decimal)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'program',
        description: 'Mortgage program id',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'managementFeePct',
        description: 'Mgmt fee fraction (0-1)',
      }),
      coda.makeParameter({
        type: coda.ParameterType.Number,
        name: 'closingCost',
        description: 'Closing cost amount',
      }),
      coda.makeParameter({
        type: coda.ParameterType.String,
        name: 'occupancy',
        description: 'Occupancy type',
      }),
    ],
    resultType: coda.ValueType.Object,
    schema: DealSchema,
    execute: async ([
      investorJson,
      purchasePropertyJson,
      collateralPropertyJson,
      ltv,
      defaultRate,
      program,
      mgmtFee,
      closingCost,
      occupancy,
    ]) =>
      wrapExec(() => {
        let investor: Investor;
        let purchaseProperty: Property;
        let collateralProperty: Property;
        try {
          investor = JSON.parse(investorJson) as Investor;
          purchaseProperty = JSON.parse(purchasePropertyJson) as Property;
          collateralProperty = JSON.parse(collateralPropertyJson) as Property;
        } catch {
          throw new coda.UserVisibleError(
            'Invalid JSON input for investor or property'
          );
        }
        return createDeal({
          investor,
          purchaseProperty,
          collateralProperty,
          loanToValue: ltv,
          defaultInterestRate: defaultRate,
          mortgageProgram: program as MortgageProgram,
          managementPctFee: mgmtFee,
          closingCost,
          occupancy: occupancy as OccupancyType,
        });
      }),
  });
}
