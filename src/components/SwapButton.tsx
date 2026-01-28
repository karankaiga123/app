'use client';

import { motion } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';

interface SwapButtonProps {
    onSwap: () => void;
    isSwapped: boolean;
}

export function SwapButton({ onSwap, isSwapped }: SwapButtonProps) {
    return (
        <motion.button
            onClick={onSwap}
            className="
        absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
        w-14 h-14 rounded-full
        bg-[#0066FF] hover:bg-[#0052CC]
        border-4 border-white
        shadow-xl
        flex items-center justify-center
        transition-colors duration-200
        z-20
      "
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <motion.div
                animate={{ rotate: isSwapped ? 180 : 0 }}
                transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 25,
                }}
            >
                <ArrowUpDown className="w-6 h-6 text-white" strokeWidth={2.5} />
            </motion.div>
        </motion.button>
    );
}
