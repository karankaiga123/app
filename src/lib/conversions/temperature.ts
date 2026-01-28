import { Unit, ConversionLogic } from '@/types/types';
import { roundTo } from './utils';

export const temperatureUnits: Unit[] = [
    { id: 'celsius', name: 'Celsius', symbol: '°C' },
    { id: 'fahrenheit', name: 'Fahrenheit', symbol: '°F' },
    { id: 'kelvin', name: 'Kelvin', symbol: 'K' },
];

/**
 * Convert temperature from one unit to another
 */
export function convertTemperature(value: number, from: string, to: string): number {
    if (from === to) return value;

    // Convert to Celsius first (as base)
    let celsius: number;

    switch (from) {
        case 'celsius':
            celsius = value;
            break;
        case 'fahrenheit':
            celsius = (value - 32) * 5 / 9;
            break;
        case 'kelvin':
            celsius = value - 273.15;
            break;
        default:
            return value;
    }

    // Convert from Celsius to target
    let result: number;

    switch (to) {
        case 'celsius':
            result = celsius;
            break;
        case 'fahrenheit':
            result = celsius * 9 / 5 + 32;
            break;
        case 'kelvin':
            result = celsius + 273.15;
            break;
        default:
            return value;
    }

    return roundTo(result, 2);
}

export const temperatureConversion: ConversionLogic = {
    mode: 'temperature',
    units: temperatureUnits,
    convert: convertTemperature,
};
