import { Unit, ConversionLogic } from '@/types/types';
import { roundTo } from './utils';

export const lengthUnits: Unit[] = [
    { id: 'meters', name: 'Meters', symbol: 'm' },
    { id: 'feet', name: 'Feet', symbol: 'ft' },
    { id: 'inches', name: 'Inches', symbol: 'in' },
    { id: 'miles', name: 'Miles', symbol: 'mi' },
    { id: 'kilometers', name: 'Kilometers', symbol: 'km' },
];

// Conversion factors to meters (base unit)
const toMeters: Record<string, number> = {
    meters: 1,
    feet: 0.3048,
    inches: 0.0254,
    miles: 1609.344,
    kilometers: 1000,
};

/**
 * Convert length from one unit to another
 */
export function convertLength(value: number, from: string, to: string): number {
    if (from === to) return value;

    const fromFactor = toMeters[from];
    const toFactor = toMeters[to];

    if (!fromFactor || !toFactor) return value;

    // Convert to meters, then to target unit
    const inMeters = value * fromFactor;
    const result = inMeters / toFactor;

    return roundTo(result, 6);
}

export const lengthConversion: ConversionLogic = {
    mode: 'length',
    units: lengthUnits,
    convert: convertLength,
};
