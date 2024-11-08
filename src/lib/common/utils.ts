// Path: src/lib/common/utils.ts
// Description: Common utility functions

/**
 * Formats an address string.
 * @param street - Street address
 * @param apt - Apartment number (optional)
 * @param city - City name
 * @param state - State abbreviation
 * @param zipCode - ZIP code
 * @returns Formatted address string
 */
export const formatAddress = (
    street: string,
    apt: string | undefined,
    city: string,
    state: string,
    zipCode: string
): string => {
    return `${street}${apt ? ` ${apt}` : ''}, ${city}, ${state} ${zipCode}`;
};