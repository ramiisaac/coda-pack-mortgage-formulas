"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NumberFormatContext = exports.standardNumberFormatter = exports.percentageFormatter = exports.currencyFormatter = exports.StandardNumberFormatter = exports.PercentageFormatter = exports.CurrencyFormatter = exports.NumberFormatterStrategy = void 0;
// Strategy Pattern for Number Formatting
class NumberFormatterStrategy {
    format(_value, _decimals) {
        throw new Error("This method should be overridden");
    }
}
exports.NumberFormatterStrategy = NumberFormatterStrategy;
class CurrencyFormatter extends NumberFormatterStrategy {
    format(value, decimals = 2) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    }
}
exports.CurrencyFormatter = CurrencyFormatter;
class PercentageFormatter extends NumberFormatterStrategy {
    format(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'percent',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value);
    }
}
exports.PercentageFormatter = PercentageFormatter;
class StandardNumberFormatter extends NumberFormatterStrategy {
    format(value, decimals = 2) {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    }
}
exports.StandardNumberFormatter = StandardNumberFormatter;
// Formatter Instances
exports.currencyFormatter = new CurrencyFormatter();
exports.percentageFormatter = new PercentageFormatter();
exports.standardNumberFormatter = new StandardNumberFormatter();
// Context class
class NumberFormatContext {
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    executeStrategy(value, decimals) {
        return this.strategy.format(value, decimals);
    }
}
exports.NumberFormatContext = NumberFormatContext;
//# sourceMappingURL=helpers.js.map