[**coda-mlo-i**](../../../../README.md)

***

Defined in: [src/lib/mortgages/types.ts:6](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L6)

Interface representing a Mortgage.

## Extends

- [`MortgageInput`](MortgageInput.md).[`MortgagePayments`](MortgagePayments.md)

## Properties

### loanAmount

> **loanAmount**: `number`

Defined in: [src/lib/mortgages/types.ts:12](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L12)

#### Inherited from

[`MortgageInput`](MortgageInput.md).[`loanAmount`](MortgageInput.md#loanamount)

***

### interestRate

> **interestRate**: `number`

Defined in: [src/lib/mortgages/types.ts:13](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L13)

#### Inherited from

[`MortgageInput`](MortgageInput.md).[`interestRate`](MortgageInput.md#interestrate)

***

### mortgageProgram

> **mortgageProgram**: [`MortgageProgram`](../type-aliases/MortgageProgram.md)

Defined in: [src/lib/mortgages/types.ts:14](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L14)

#### Inherited from

[`MortgageInput`](MortgageInput.md).[`mortgageProgram`](MortgageInput.md#mortgageprogram)

***

### initialPeriodicPayment

> **initialPeriodicPayment**: `number`

Defined in: [src/lib/mortgages/types.ts:47](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L47)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`initialPeriodicPayment`](MortgagePayments.md#initialperiodicpayment)

***

### initialAdjustedPeriodicPayment

> **initialAdjustedPeriodicPayment**: `number`

Defined in: [src/lib/mortgages/types.ts:48](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L48)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`initialAdjustedPeriodicPayment`](MortgagePayments.md#initialadjustedperiodicpayment)

***

### lifeCappedAdjustedPeriodicPayment

> **lifeCappedAdjustedPeriodicPayment**: `number`

Defined in: [src/lib/mortgages/types.ts:49](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L49)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`lifeCappedAdjustedPeriodicPayment`](MortgagePayments.md#lifecappedadjustedperiodicpayment)

***

### rateProgression

> **rateProgression**: `number`[]

Defined in: [src/lib/mortgages/types.ts:50](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L50)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`rateProgression`](MortgagePayments.md#rateprogression)

***

### periodicPaymentProgression

> **periodicPaymentProgression**: `number`[]

Defined in: [src/lib/mortgages/types.ts:51](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L51)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`periodicPaymentProgression`](MortgagePayments.md#periodicpaymentprogression)

***

### totalInterest

> **totalInterest**: `number`

Defined in: [src/lib/mortgages/types.ts:52](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L52)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`totalInterest`](MortgagePayments.md#totalinterest)

***

### interestToPrincipalRatio

> **interestToPrincipalRatio**: `number`

Defined in: [src/lib/mortgages/types.ts:53](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L53)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`interestToPrincipalRatio`](MortgagePayments.md#interesttoprincipalratio)

***

### amortizationTable

> **amortizationTable**: [`AmortizedPeriodicFlow`](AmortizedPeriodicFlow.md)[]

Defined in: [src/lib/mortgages/types.ts:54](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/mortgages/types.ts#L54)

#### Inherited from

[`MortgagePayments`](MortgagePayments.md).[`amortizationTable`](MortgagePayments.md#amortizationtable)
