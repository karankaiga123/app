'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Unit, CurrencyRates } from '@/types/types';
import { UnitDropdown } from './UnitDropdown';
import { SwapButton } from './SwapButton';

interface ConverterCoreProps {
    units: Unit[];
    topValue: string;
    bottomValue: string;
    topUnit: string;
    bottomUnit: string;
    onTopValueChange: (value: string) => void;
    onBottomValueChange: (value: string) => void;
    onTopUnitChange: (unit: string) => void;
    onBottomUnitChange: (unit: string) => void;
    onSwap: () => void;
    isSwapped: boolean;
    loading?: boolean;
}

export function ConverterCore({
    units,
    topValue,
    bottomValue,
    topUnit,
    bottomUnit,
    onTopValueChange,
    onBottomValueChange,
    onTopUnitChange,
    onBottomUnitChange,
    onSwap,
    isSwapped,
    loading = false,
}: ConverterCoreProps) {
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        setter: (value: string) => void
    ) => {
        const value = e.target.value;
        // Allow empty, numbers, decimal point, and negative
        if (value === '' || /^-?\d*\.?\d*$/.test(value)) {
            setter(value);
        }
    };

    return (
        <div className="relative w-full max-w-lg mx-auto">
            {/* Top Panel */}
            <motion.div
                layout
                className="bg-white border-2 border-black p-6"
                initial={false}
                transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                }}
            >
                <div className="flex items-start justify-between gap-4 mb-4">
                    <UnitDropdown
                        units={units}
                        value={topUnit}
                        onChange={onTopUnitChange}
                        position="top"
                    />
                </div>

                <input
                    type="text"
                    inputMode="decimal"
                    value={topValue}
                    onChange={(e) => handleInputChange(e, onTopValueChange)}
                    placeholder="0"
                    className="
            w-full bg-transparent
            text-6xl md:text-7xl font-bold font-mono
            tracking-tight
            border-none outline-none
            placeholder:text-gray-300
          "
                />
            </motion.div>

            {/* Swap Button */}
            <SwapButton onSwap={onSwap} isSwapped={isSwapped} />

            {/* Bottom Panel */}
            <motion.div
                layout
                className="bg-black text-white border-2 border-black p-6"
                initial={false}
                transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                }}
            >
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="relative">
                        <select
                            value={bottomUnit}
                            onChange={(e) => onBottomUnitChange(e.target.value)}
                            className="
                appearance-none
                w-full min-w-[140px]
                bg-transparent
                border-2 border-white
                text-white
                px-4 py-2 pr-10
                font-mono font-bold text-sm tracking-wide uppercase
                cursor-pointer
                hover:bg-white/10
                transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2 focus:ring-offset-black
              "
                        >
                            {units.map((unit) => (
                                <option key={unit.id} value={unit.id} className="bg-black text-white">
                                    {unit.symbol} {unit.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {loading && (
                        <span className="text-xs font-mono text-gray-400 animate-pulse">
                            Loading rates...
                        </span>
                    )}
                </div>

                <input
                    type="text"
                    inputMode="decimal"
                    value={bottomValue}
                    onChange={(e) => handleInputChange(e, onBottomValueChange)}
                    placeholder="0"
                    className="
            w-full bg-transparent
            text-6xl md:text-7xl font-bold font-mono
            tracking-tight text-white
            border-none outline-none
            placeholder:text-gray-600
          "
                />
            </motion.div>
        </div>
    );
}
