'use client';

import { ChevronDown } from 'lucide-react';
import { Unit } from '@/types/types';

interface UnitDropdownProps {
    units: Unit[];
    value: string;
    onChange: (value: string) => void;
    position: 'top' | 'bottom';
}

export function UnitDropdown({ units, value, onChange, position }: UnitDropdownProps) {
    const selectedUnit = units.find((u) => u.id === value);

    return (
        <div className="relative">
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="
          appearance-none
          w-full min-w-[140px]
          bg-transparent
          border-2 border-black
          px-4 py-2 pr-10
          font-mono font-bold text-sm tracking-wide uppercase
          cursor-pointer
          hover:bg-gray-100
          transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2
        "
            >
                {units.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                        {unit.symbol} {unit.name}
                    </option>
                ))}
            </select>

            <ChevronDown
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                strokeWidth={2.5}
            />
        </div>
    );
}
