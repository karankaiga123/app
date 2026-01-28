'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModeSelector, ConverterCore } from '@/components';
import { useCurrencyRates } from '@/hooks/useCurrencyRates';
import {
  lengthUnits,
  temperatureUnits,
  currencyUnits,
  convertLength,
  convertTemperature,
  convertCurrency,
  parseNumber,
  formatNumber,
} from '@/lib/conversions';
import { ConversionMode, Unit } from '@/types/types';

const modeConfig: Record<ConversionMode, { units: Unit[]; defaultTop: string; defaultBottom: string }> = {
  currency: { units: currencyUnits, defaultTop: 'USD', defaultBottom: 'EUR' },
  length: { units: lengthUnits, defaultTop: 'meters', defaultBottom: 'feet' },
  temperature: { units: temperatureUnits, defaultTop: 'celsius', defaultBottom: 'fahrenheit' },
};

export default function Home() {
  const [mode, setMode] = useState<ConversionMode>('currency');
  const [topValue, setTopValue] = useState('');
  const [bottomValue, setBottomValue] = useState('');
  const [topUnit, setTopUnit] = useState(modeConfig[mode].defaultTop);
  const [bottomUnit, setBottomUnit] = useState(modeConfig[mode].defaultBottom);
  const [isTopFocused, setIsTopFocused] = useState(true);
  const [isSwapped, setIsSwapped] = useState(false);

  const { rates, loading } = useCurrencyRates();

  const config = modeConfig[mode];

  // Convert based on mode
  const convert = useCallback((value: number, from: string, to: string): number => {
    switch (mode) {
      case 'length':
        return convertLength(value, from, to);
      case 'temperature':
        return convertTemperature(value, from, to);
      case 'currency':
        return convertCurrency(value, from, to, rates ?? undefined);
      default:
        return value;
    }
  }, [mode, rates]);

  // Handle top value change
  const handleTopValueChange = useCallback((value: string) => {
    setTopValue(value);
    setIsTopFocused(true);

    if (value === '' || value === '-') {
      setBottomValue('');
      return;
    }

    const numValue = parseNumber(value);
    const converted = convert(numValue, topUnit, bottomUnit);
    setBottomValue(formatNumber(converted));
  }, [topUnit, bottomUnit, convert]);

  // Handle bottom value change
  const handleBottomValueChange = useCallback((value: string) => {
    setBottomValue(value);
    setIsTopFocused(false);

    if (value === '' || value === '-') {
      setTopValue('');
      return;
    }

    const numValue = parseNumber(value);
    const converted = convert(numValue, bottomUnit, topUnit);
    setTopValue(formatNumber(converted));
  }, [topUnit, bottomUnit, convert]);

  // Handle unit changes
  const handleTopUnitChange = useCallback((unit: string) => {
    setTopUnit(unit);
    if (topValue && isTopFocused) {
      const numValue = parseNumber(topValue);
      const converted = convert(numValue, unit, bottomUnit);
      setBottomValue(formatNumber(converted));
    } else if (bottomValue) {
      const numValue = parseNumber(bottomValue);
      const converted = convert(numValue, bottomUnit, unit);
      setTopValue(formatNumber(converted));
    }
  }, [topValue, bottomValue, bottomUnit, isTopFocused, convert]);

  const handleBottomUnitChange = useCallback((unit: string) => {
    setBottomUnit(unit);
    if (topValue && isTopFocused) {
      const numValue = parseNumber(topValue);
      const converted = convert(numValue, topUnit, unit);
      setBottomValue(formatNumber(converted));
    } else if (bottomValue) {
      const numValue = parseNumber(bottomValue);
      const converted = convert(numValue, unit, topUnit);
      setTopValue(formatNumber(converted));
    }
  }, [topValue, bottomValue, topUnit, isTopFocused, convert]);

  // Handle swap
  const handleSwap = useCallback(() => {
    setIsSwapped((prev) => !prev);
    setTopValue(bottomValue);
    setBottomValue(topValue);
    setTopUnit(bottomUnit);
    setBottomUnit(topUnit);
  }, [topValue, bottomValue, topUnit, bottomUnit]);

  // Handle mode change
  const handleModeChange = useCallback((newMode: ConversionMode) => {
    setMode(newMode);
    setTopValue('');
    setBottomValue('');
    setTopUnit(modeConfig[newMode].defaultTop);
    setBottomUnit(modeConfig[newMode].defaultBottom);
    setIsSwapped(false);
  }, []);

  // Recalculate when rates are loaded for currency
  useEffect(() => {
    if (mode === 'currency' && rates && topValue && isTopFocused) {
      const numValue = parseNumber(topValue);
      const converted = convert(numValue, topUnit, bottomUnit);
      setBottomValue(formatNumber(converted));
    }
  }, [rates, mode]);

  return (
    <main className="min-h-screen bg-[#f5f5f5] py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
            UNIT CONVERTER
          </h1>
          <p className="text-sm font-mono text-gray-500 tracking-widest uppercase">
            Swiss Precision
          </p>
        </header>

        {/* Mode Selector */}
        <div className="mb-8">
          <ModeSelector mode={mode} onModeChange={handleModeChange} />
        </div>

        {/* Converter */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <ConverterCore
              units={config.units}
              topValue={topValue}
              bottomValue={bottomValue}
              topUnit={topUnit}
              bottomUnit={bottomUnit}
              onTopValueChange={handleTopValueChange}
              onBottomValueChange={handleBottomValueChange}
              onTopUnitChange={handleTopUnitChange}
              onBottomUnitChange={handleBottomUnitChange}
              onSwap={handleSwap}
              isSwapped={isSwapped}
              loading={loading && mode === 'currency'}
            />
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-12 text-center">
          <p className="text-xs font-mono text-gray-400 tracking-wide">
            {mode === 'currency' && rates?.date && (
              <>Rates from {rates.date}</>
            )}
          </p>
        </footer>
      </div>
    </main>
  );
}
