/**
 * Round a number to a specified number of decimal places
 * Handles floating point precision errors
 */
export function roundTo(value: number, decimals: number = 2): number {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}

/**
 * Safely parse a number from string input
 */
export function parseNumber(value: string): number {
    const parsed = parseFloat(value);
    return isNaN(parsed) ? 0 : parsed;
}

/**
 * Format a number for display (removes trailing zeros)
 */
export function formatNumber(value: number, maxDecimals: number = 6): string {
    if (value === 0) return '0';

    // Handle very large or very small numbers
    if (Math.abs(value) >= 1e10 || (Math.abs(value) < 1e-6 && value !== 0)) {
        return value.toExponential(2);
    }

    const rounded = roundTo(value, maxDecimals);
    return rounded.toString();
}
