import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { reduceMotion, root, store } from '../lib/prefs.js';

// Modo claro/escuro. toggleTheme(elemento) abre um círculo a partir do elemento clicado
// (botão do topo ou lâmpada do personagem), no mesmo ritmo nos dois sentidos.
// Navegador sem View Transitions, ou "reduzir movimento", troca na hora.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => root.getAttribute('data-theme') || 'light');

    const apply = useCallback((next) => {
        root.setAttribute('data-theme', next);
        store('kevdev-theme', next);
        flushSync(() => setTheme(next));
    }, []);

    const toggleTheme = useCallback((origin) => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

        if (!document.startViewTransition || reduceMotion()) {
            apply(next);
            return;
        }

        const rect = origin ? origin.getBoundingClientRect() : null;
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        root.classList.add('theme-switching');
        const transition = document.startViewTransition(() => apply(next));

        transition.ready.then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
            );
        }).catch(() => {});

        transition.finished.finally(() => root.classList.remove('theme-switching'));
    }, [apply]);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    return useContext(ThemeContext);
}
