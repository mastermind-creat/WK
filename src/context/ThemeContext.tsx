import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            const saved = localStorage.getItem('theme') as Theme;
            if (saved && (saved === 'dark' || saved === 'light' || saved === 'system')) return saved;
        } catch {
            // Storage may be unavailable in private browsing or restricted webviews
        }
        return 'system';
    });

    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const root = window.document.documentElement;
        const mediaQuery =
            typeof window.matchMedia === 'function'
                ? window.matchMedia('(prefers-color-scheme: dark)')
                : null;

        const updateTheme = () => {
            const actualTheme = theme === 'system'
                ? (mediaQuery?.matches ?? true ? 'dark' : 'light')
                : theme;

            setResolvedTheme(actualTheme);

            if (actualTheme === 'dark') {
                root.classList.add('dark');
                root.classList.remove('light');
            } else {
                root.classList.add('light');
                root.classList.remove('dark');
            }
        };

        updateTheme();

        if (mediaQuery) {
            if (typeof mediaQuery.addEventListener === 'function') {
                mediaQuery.addEventListener('change', updateTheme);
            } else {
                mediaQuery.addListener(updateTheme);
            }
        }

        try {
            localStorage.setItem('theme', theme);
        } catch {
            // Ignore storage write errors
        }

        return () => {
            if (mediaQuery) {
                if (typeof mediaQuery.removeEventListener === 'function') {
                    mediaQuery.removeEventListener('change', updateTheme);
                } else {
                    mediaQuery.removeListener(updateTheme);
                }
            }
        };
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
