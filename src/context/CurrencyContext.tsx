import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Currency = 'KES' | 'USD';

interface CurrencyContextType {
    currency: Currency;
    setCurrency: (currency: Currency) => void;
    formatFromKes: (kes: number, plus?: boolean) => string;
    formatPriceString: (price: string) => string;
}

// Approximate conversion rate for display estimates
const KES_PER_USD = 130;

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

function convertKesNumber(kes: number): number {
    const raw = kes / KES_PER_USD;
    if (raw < 10) return Math.max(1, Math.round(raw));
    if (raw < 100) return Math.round(raw / 5) * 5;
    return Math.round(raw / 10) * 10;
}

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
    const [currency, setCurrencyState] = useState<Currency>(() => {
        if (typeof window === 'undefined') return 'KES';
        try {
            const saved = localStorage.getItem('currency');
            return saved === 'USD' ? 'USD' : 'KES';
        } catch {
            return 'KES';
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('currency', currency);
        } catch {
            // Storage may be unavailable in private browsing or restricted webviews
        }
    }, [currency]);

    const formatFromKes = (kes: number, plus = false) => {
        if (currency === 'USD') {
            const usd = convertKesNumber(kes);
            return `$${usd.toLocaleString()}${plus ? '+' : ''}`;
        }
        return `Ksh ${kes.toLocaleString()}${plus ? '+' : ''}`;
    };

    const formatPriceString = (price: string) => {
        if (currency === 'KES') return price;
        if (!/ksh/i.test(price)) return price;

        return price.replace(/Ksh\s*([\d,]+)(\+)?/gi, (_match, numStr: string, plus?: string) => {
            const kes = parseInt(numStr.replace(/,/g, ''), 10);
            if (Number.isNaN(kes)) return _match;
            const usd = convertKesNumber(kes);
            return `$${usd.toLocaleString()}${plus ?? ''}`;
        });
    };

    return (
        <CurrencyContext.Provider
            value={{
                currency,
                setCurrency: setCurrencyState,
                formatFromKes,
                formatPriceString,
            }}
        >
            {children}
        </CurrencyContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCurrency = () => {
    const context = useContext(CurrencyContext);
    if (!context) {
        throw new Error('useCurrency must be used within a CurrencyProvider');
    }
    return context;
};
