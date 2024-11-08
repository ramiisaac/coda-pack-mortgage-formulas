"use strict";
// Path: src/lib/common/utils.ts
// Description: Common utility functions
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatAddress = void 0;
/**
 * Formats an address string.
 * @param street - Street address
 * @param apt - Apartment number (optional)
 * @param city - City name
 * @param state - State abbreviation
 * @param zipCode - ZIP code
 * @returns Formatted address string
 */
const formatAddress = (street, apt, city, state, zipCode) => {
    return `${street}${apt ? ` ${apt}` : ''}, ${city}, ${state} ${zipCode}`;
};
exports.formatAddress = formatAddress;
//# sourceMappingURL=utils.js.map