// Strategy Pattern for Number Formatting
export class NumberFormatterStrategy {
    format(_value: number, _decimals?: number): string {
        throw new Error("This method should be overridden");
    }
}

export class CurrencyFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    }
}

export class PercentageFormatter extends NumberFormatterStrategy {
    format(value: number): string {
        return new Intl.NumberFormat('en-US', {
            style: 'percent',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value);
    }
}

export class StandardNumberFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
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