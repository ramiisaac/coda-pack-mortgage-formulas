import * as coda from "@codahq/packs-sdk";

// Strategy Pattern for Number Formatting
class NumberFormatterStrategy {
    format(value: number, decimals?: number): string {
        throw new Error("This method should be overridden");
    }
}

class CurrencyFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    }
}

class PercentageFormatter extends NumberFormatterStrategy {
    format(value: number): string {
        return new Intl.NumberFormat('en-US', {
            style: 'percent',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value);
    }
}

class StandardNumberFormatter extends NumberFormatterStrategy {
    format(value: number, decimals: number = 2): string {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    }
}

// Context class
class NumberFormatContext {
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

// Usage of Strategy Pattern
const currencyFormatter = new CurrencyFormatter();
const percentageFormatter = new PercentageFormatter();
const standardNumberFormatter = new StandardNumberFormatter();

export const formatCurrency = (amount: number, decimals: number = 2): string => {
    const context = new NumberFormatContext(currencyFormatter);
    return context.executeStrategy(amount, decimals);
}

export const formatPercentage = (value: number): string => {
    const context = new NumberFormatContext(percentageFormatter);
    return context.executeStrategy(value);
}

export const formatNumber = (value: number, decimals: number = 2): string => {
    const context = new NumberFormatContext(standardNumberFormatter);
    return context.executeStrategy(value, decimals);
}