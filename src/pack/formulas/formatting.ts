import * as coda from '@codahq/packs-sdk';
import { NumberFormatContext, currencyFormatter, percentageFormatter } from '../helpers';
import { FORMATTING_CONSTANTS } from '@lib/config/constants';

export function registerFormattingFormulas(pack: coda.PackDefinitionBuilder) {
  pack.addFormula({
    name: 'FormatCurrency',
    description: 'Format as currency with optional decimals',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'amount', description: 'Amount to format' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'decimals', description: 'Decimals', optional: true }),
    ],
    resultType: coda.ValueType.String,
    execute: async ([amount, decimals = FORMATTING_CONSTANTS.CURRENCY_DECIMALS]) => 
      new NumberFormatContext(currencyFormatter).executeStrategy(amount, decimals)
  });

  pack.addFormula({
    name: 'FormatPercentage',
    description: 'Format decimal as percentage',
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'value', description: 'Decimal value (0.12)' }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'decimals', description: 'Decimals', optional: true }),
    ],
    resultType: coda.ValueType.String,
    execute: async ([value, decimals = FORMATTING_CONSTANTS.PERCENTAGE_DECIMALS]) =>
      new NumberFormatContext(percentageFormatter).executeStrategy(value, decimals)
  });

  pack.addFormula({
    name: 'FormatRate',
    description: 'Format interest rate with precision',
    parameters: [ 
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'rate', description: 'Rate decimal' }) 
    ],
    resultType: coda.ValueType.String,
    execute: async ([rate]) => `${(rate * 100).toFixed(FORMATTING_CONSTANTS.RATE_DECIMALS)}%`
  });

  pack.addFormula({
    name: 'FormatMonthlyPayment',
    description: 'Format monthly payment as currency',
    parameters: [ 
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'payment', description: 'Payment' }) 
    ],
    resultType: coda.ValueType.String,
    execute: async ([payment]) => new NumberFormatContext(currencyFormatter).executeStrategy(payment)
  });

  pack.addFormula({
    name: 'FormatLoanAmount',
    description: 'Format loan amount as currency (no cents)',
    parameters: [ 
      coda.makeParameter({ type: coda.ParameterType.Number, name: 'amount', description: 'Loan amount' }) 
    ],
    resultType: coda.ValueType.String,
    execute: async ([amount]) => new NumberFormatContext(currencyFormatter).executeStrategy(amount, 0)
  });
}
