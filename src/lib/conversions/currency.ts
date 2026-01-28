import { Unit, ConversionLogic, CurrencyRates } from '@/types/types';
import { roundTo } from './utils';

export const currencyUnits: Unit[] = [
    { id: 'USD', name: 'US Dollar', symbol: '$' },
    { id: 'EUR', name: 'Euro', symbol: '€' },
    { id: 'GBP', name: 'British Pound', symbol: '£' },
    { id: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { id: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
];

/**
 * Convert currency using provided rates
 * Rates are relative to EUR (base currency from Frankfurter API)
 */
export function convertCurrency(
    value: number,
    from: string,
    to: string,
    rates?: CurrencyRates
): number {
    if (from === to) return value;
    if (!rates) return value;

    // Get rates relative to EUR
    const allRates: Record<string, number> = { EUR: 1, ...rates.rates };

    const fromRate = allRates[from];
    const toRate = allRates[to];

    if (!fromRate || !toRate) return value;

    // Convert: value in FROM -> EUR -> TO
    const inEur = value / fromRate;
    const result = inEur * toRate;

    return roundTo(result, 2);
}

export const currencyConversion: ConversionLogic = {
    mode: 'currency',
    units: currencyUnits,
    convert: convertCurrency,
};
