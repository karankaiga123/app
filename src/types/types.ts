// Type definitions for the Unit Converter

export type ConversionMode = 'currency' | 'length' | 'temperature';

export interface Unit {
    id: string;
    name: string;
    symbol: string;
}

export interface ConversionLogic {
    mode: ConversionMode;
    units: Unit[];
    convert: (value: number, from: string, to: string, rates?: CurrencyRates) => number;
}

export interface CurrencyRates {
    base: string;
    date: string;
    rates: Record<string, number>;
}

export interface ConverterState {
    mode: ConversionMode;
    topValue: string;
    bottomValue: string;
    topUnit: string;
    bottomUnit: string;
    isTopFocused: boolean;
}
