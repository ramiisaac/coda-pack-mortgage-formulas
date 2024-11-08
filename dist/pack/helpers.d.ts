export declare class NumberFormatterStrategy {
    format(_value: number, _decimals?: number): string;
}
export declare class CurrencyFormatter extends NumberFormatterStrategy {
    format(value: number, decimals?: number): string;
}
export declare class PercentageFormatter extends NumberFormatterStrategy {
    format(value: number): string;
}
export declare class StandardNumberFormatter extends NumberFormatterStrategy {
    format(value: number, decimals?: number): string;
}
export declare const currencyFormatter: CurrencyFormatter;
export declare const percentageFormatter: PercentageFormatter;
export declare const standardNumberFormatter: StandardNumberFormatter;
export declare class NumberFormatContext {
    private strategy;
    constructor(strategy: NumberFormatterStrategy);
    setStrategy(strategy: NumberFormatterStrategy): void;
    executeStrategy(value: number, decimals?: number): string;
}
//# sourceMappingURL=helpers.d.ts.map