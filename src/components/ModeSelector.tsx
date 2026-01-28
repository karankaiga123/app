'use client';

import { motion } from 'framer-motion';
import { ConversionMode } from '@/types/types';

interface ModeSelectorProps {
    mode: ConversionMode;
    onModeChange: (mode: ConversionMode) => void;
}

const modes: { id: ConversionMode; label: string }[] = [
    { id: 'currency', label: 'Currency' },
    { id: 'length', label: 'Length' },
    { id: 'temperature', label: 'Temperature' },
];

export function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
    return (
        <div className="relative flex w-full max-w-md mx-auto border-2 border-black bg-white">
            {/* Animated background indicator */}
            <motion.div
                className="absolute top-0 bottom-0 bg-black"
                initial={false}
                animate={{
                    left: `${modes.findIndex((m) => m.id === mode) * (100 / modes.length)}%`,
                    width: `${100 / modes.length}%`,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                }}
            />

            {modes.map((m) => (
                <button
                    key={m.id}
                    onClick={() => onModeChange(m.id)}
                    className={`
            relative z-10 flex-1 py-3 px-4
            font-mono font-bold text-sm tracking-widest uppercase
            transition-colors duration-200
            ${mode === m.id ? 'text-white' : 'text-black hover:bg-gray-100'}
          `}
                >
                    {m.label}
                </button>
            ))}
        </div>
    );
}
