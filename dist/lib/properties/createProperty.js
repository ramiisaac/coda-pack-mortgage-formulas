"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProperty = void 0;
const utils_1 = require("../common/utils");
const validators_1 = require("../core/validators");
const validation_error_1 = require("../core/validation-error");
const createProperty = (propertyInput) => {
    const { street, apt, city, state, zipCode, annualTax, askingPrice, sqft, fairValue, annualInsurance, } = propertyInput;
    // Basic validation (lightweight, throws ValidationError on failure)
    try {
        [street, city, state, zipCode].forEach((v, i) => (0, validators_1.requireDefined)(v, ['street', 'city', 'state', 'zipCode'][i]));
        (0, validators_1.requirePositive)(annualTax, 'annualTax');
        (0, validators_1.requirePositive)(askingPrice, 'askingPrice');
        (0, validators_1.requirePositive)(sqft, 'sqft');
        (0, validators_1.requirePositive)(annualInsurance, 'annualInsurance');
    }
    catch (e) {
        if (e instanceof validation_error_1.ValidationError)
            throw e;
        else
            throw new validation_error_1.ValidationError('Invalid property input');
    }
    const address = (0, utils_1.formatAddress)(street, apt, city, state, zipCode);
    const monthlyTax = annualTax / 12;
    const pricePerSqft = askingPrice / sqft;
    const monthlyInsurance = annualInsurance / 12;
    return Object.assign(Object.assign({ address,
        monthlyTax,
        pricePerSqft,
        monthlyInsurance }, propertyInput), { fairValue: fairValue !== null && fairValue !== void 0 ? fairValue : askingPrice });
};
exports.createProperty = createProperty;
//# sourceMappingURL=createProperty.js.map