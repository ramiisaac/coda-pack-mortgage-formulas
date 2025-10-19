// Strategy Pattern for Number Formatting
export class NumberFormatterStrategy {
    format(_value: number, _decimals?: number): string {
        throw new Error("This method should be overridden");
    }
}

export class CurrencyFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        if (Number.isNaN(value)) return '';
        return value.toLocaleString(undefined, {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        });
    }
}

export class PercentageFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        if (Number.isNaN(value)) return '';
        return `${(value * 100).toFixed(decimals)}%`;
    }
}

export class StandardNumberFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        if (Number.isNaN(value)) return '';
        return Number(value).toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        });
    }
}

// Formatter Instances
export const currencyFormatter = new CurrencyFormatter();
export const percentageFormatter = new PercentageFormatter();
export const standardNumberFormatter = new StandardNumberFormatter();

// Context class
export class NumberFormatContext {
    private strategy: NumberFormatterStrategy;

    constructor(strategy: NumberFormatterStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: NumberFormatterStrategy) {
        this.strategy = strategy;
    }

    executeStrategy(value: number, decimals?: number): string {
        return this.strategy.format(value, decimals);
    }
}