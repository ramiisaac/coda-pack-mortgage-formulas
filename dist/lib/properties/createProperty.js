"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProperty = void 0;
const utils_1 = require("../common/utils");
const createProperty = (propertyInput) => {
    const { street, apt, city, state, zipCode, annualTax, askingPrice, sqft, fairValue, annualInsurance, } = propertyInput;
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