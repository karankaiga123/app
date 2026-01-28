'use client';

import { useState, useEffect } from 'react';
import { CurrencyRates } from '@/types/types';

const FRANKFURTER_API = 'https://api.frankfurter.app/latest?base=EUR&symbols=USD,GBP,JPY,CAD';

interface UseCurrencyRatesResult {
    rates: CurrencyRates | null;
    loading: boolean;
    error: string | null;
}

export function useCurrencyRates(): UseCurrencyRatesResult {
    const [rates, setRates] = useState<CurrencyRates | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function fetchRates() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(FRANKFURTER_API);

                if (!response.ok) {
                    throw new Error('Failed to fetch currency rates');
                }

                const data = await response.json();

                if (!cancelled) {
                    setRates({
                        base: data.base,
                        date: data.date,
                        rates: data.rates,
                    });
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Unknown error');
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchRates();

        return () => {
            cancelled = true;
        };
    }, []);

    return { rates, loading, error };
}
