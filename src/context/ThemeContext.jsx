import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() =>
        document.documentElement.dataset.theme === "light" ? "light" : "dark",
    );

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        root.classList.add("theme-transition");

        try {
            window.localStorage.setItem("portfolio-theme", theme);
        } catch {
            // The selected theme still works for this session if storage is unavailable.
        }

        const timeout = window.setTimeout(() => {
            root.classList.remove("theme-transition");
        }, 250);

        return () => window.clearTimeout(timeout);
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
    }, []);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
