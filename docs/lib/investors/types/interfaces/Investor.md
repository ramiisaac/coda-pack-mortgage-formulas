[**coda-mlo-i**](../../../../README.md)

***

Defined in: [src/lib/investors/types.ts:10](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L10)

Interface representing an Investor.

## Extends

- [`InvestorInput`](InvestorInput.md)

## Properties

### monthlyPreTaxIncome

> **monthlyPreTaxIncome**: `number`

Defined in: [src/lib/investors/types.ts:11](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L11)

***

### monthlyPostTaxIncome

> **monthlyPostTaxIncome**: `number`

Defined in: [src/lib/investors/types.ts:12](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L12)

***

### name

> **name**: `string`

Defined in: [src/lib/investors/types.ts:19](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L19)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`name`](InvestorInput.md#name)

***

### cash

> **cash**: `number`

Defined in: [src/lib/investors/types.ts:20](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L20)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`cash`](InvestorInput.md#cash)

***

### annualIncome

> **annualIncome**: `number`

Defined in: [src/lib/investors/types.ts:21](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L21)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`annualIncome`](InvestorInput.md#annualincome)

***

### taxRate

> **taxRate**: `number`

Defined in: [src/lib/investors/types.ts:22](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L22)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`taxRate`](InvestorInput.md#taxrate)

***

### monthlyFixedExpense

> **monthlyFixedExpense**: `number`

Defined in: [src/lib/investors/types.ts:23](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L23)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`monthlyFixedExpense`](InvestorInput.md#monthlyfixedexpense)

***

### monthlyVariableExpense

> **monthlyVariableExpense**: `number`

Defined in: [src/lib/investors/types.ts:24](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L24)

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`monthlyVariableExpense`](InvestorInput.md#monthlyvariableexpense)

***

### qualifiedMortgageRate

> **qualifiedMortgageRate**: `object`

Defined in: [src/lib/investors/types.ts:25](https://github.com/ramiisaac/coda_mlo-i/blob/387b2293d9c94b0053e09495808e714f0c516640/src/lib/investors/types.ts#L25)

#### Primary?

> `optional` **Primary**: `object`

##### Primary.30\_Year\_Fixed?

> `optional` **30\_Year\_Fixed**: `object`

##### Primary.30\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Primary.15\_Year\_Fixed?

> `optional` **15\_Year\_Fixed**: `object`

##### Primary.15\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Primary.3\_1\_ARM?

> `optional` **3\_1\_ARM**: `object`

##### Primary.3\_1\_ARM.interestRate

> **interestRate**: `number`

##### Primary.5\_1\_ARM?

> `optional` **5\_1\_ARM**: `object`

##### Primary.5\_1\_ARM.interestRate

> **interestRate**: `number`

##### Primary.7\_1\_ARM?

> `optional` **7\_1\_ARM**: `object`

##### Primary.7\_1\_ARM.interestRate

> **interestRate**: `number`

##### Primary.10\_1\_ARM?

> `optional` **10\_1\_ARM**: `object`

##### Primary.10\_1\_ARM.interestRate

> **interestRate**: `number`

##### Primary.3\_1\_InterestOnly?

> `optional` **3\_1\_InterestOnly**: `object`

##### Primary.3\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Primary.5\_1\_InterestOnly?

> `optional` **5\_1\_InterestOnly**: `object`

##### Primary.5\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Primary.7\_1\_InterestOnly?

> `optional` **7\_1\_InterestOnly**: `object`

##### Primary.7\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Primary.10\_1\_InterestOnly?

> `optional` **10\_1\_InterestOnly**: `object`

##### Primary.10\_1\_InterestOnly.interestRate

> **interestRate**: `number`

#### Secondary?

> `optional` **Secondary**: `object`

##### Secondary.30\_Year\_Fixed?

> `optional` **30\_Year\_Fixed**: `object`

##### Secondary.30\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Secondary.15\_Year\_Fixed?

> `optional` **15\_Year\_Fixed**: `object`

##### Secondary.15\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Secondary.3\_1\_ARM?

> `optional` **3\_1\_ARM**: `object`

##### Secondary.3\_1\_ARM.interestRate

> **interestRate**: `number`

##### Secondary.5\_1\_ARM?

> `optional` **5\_1\_ARM**: `object`

##### Secondary.5\_1\_ARM.interestRate

> **interestRate**: `number`

##### Secondary.7\_1\_ARM?

> `optional` **7\_1\_ARM**: `object`

##### Secondary.7\_1\_ARM.interestRate

> **interestRate**: `number`

##### Secondary.10\_1\_ARM?

> `optional` **10\_1\_ARM**: `object`

##### Secondary.10\_1\_ARM.interestRate

> **interestRate**: `number`

##### Secondary.3\_1\_InterestOnly?

> `optional` **3\_1\_InterestOnly**: `object`

##### Secondary.3\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Secondary.5\_1\_InterestOnly?

> `optional` **5\_1\_InterestOnly**: `object`

##### Secondary.5\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Secondary.7\_1\_InterestOnly?

> `optional` **7\_1\_InterestOnly**: `object`

##### Secondary.7\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Secondary.10\_1\_InterestOnly?

> `optional` **10\_1\_InterestOnly**: `object`

##### Secondary.10\_1\_InterestOnly.interestRate

> **interestRate**: `number`

#### Investment?

> `optional` **Investment**: `object`

##### Investment.30\_Year\_Fixed?

> `optional` **30\_Year\_Fixed**: `object`

##### Investment.30\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Investment.15\_Year\_Fixed?

> `optional` **15\_Year\_Fixed**: `object`

##### Investment.15\_Year\_Fixed.interestRate

> **interestRate**: `number`

##### Investment.3\_1\_ARM?

> `optional` **3\_1\_ARM**: `object`

##### Investment.3\_1\_ARM.interestRate

> **interestRate**: `number`

##### Investment.5\_1\_ARM?

> `optional` **5\_1\_ARM**: `object`

##### Investment.5\_1\_ARM.interestRate

> **interestRate**: `number`

##### Investment.7\_1\_ARM?

> `optional` **7\_1\_ARM**: `object`

##### Investment.7\_1\_ARM.interestRate

> **interestRate**: `number`

##### Investment.10\_1\_ARM?

> `optional` **10\_1\_ARM**: `object`

##### Investment.10\_1\_ARM.interestRate

> **interestRate**: `number`

##### Investment.3\_1\_InterestOnly?

> `optional` **3\_1\_InterestOnly**: `object`

##### Investment.3\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Investment.5\_1\_InterestOnly?

> `optional` **5\_1\_InterestOnly**: `object`

##### Investment.5\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Investment.7\_1\_InterestOnly?

> `optional` **7\_1\_InterestOnly**: `object`

##### Investment.7\_1\_InterestOnly.interestRate

> **interestRate**: `number`

##### Investment.10\_1\_InterestOnly?

> `optional` **10\_1\_InterestOnly**: `object`

##### Investment.10\_1\_InterestOnly.interestRate

> **interestRate**: `number`

#### Inherited from

[`InvestorInput`](InvestorInput.md).[`qualifiedMortgageRate`](InvestorInput.md#qualifiedmortgagerate)
