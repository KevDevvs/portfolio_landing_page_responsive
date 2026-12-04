import { useEffect, useState } from 'react';

export const SECTIONS = [
    { id: 'home', label: 'nav_home' },
    { id: 'projects', label: 'nav_projects' },
    { id: 'aboutme', label: 'nav_about' }
];

// Sombra no topo ao rolar e qual seção está na tela (para marcar o item do menu).
export function useScrollState() {
    const [state, setState] = useState({ scrolled: false, active: 0 });

    useEffect(() => {
        function onScroll() {
            const header = document.getElementById('site_header');
            const position = window.scrollY + (header ? header.offsetHeight : 0) + 40;
            let active = 0;
            SECTIONS.forEach((section, i) => {
                const el = document.getElementById(section.id);
                if (el && position >= el.offsetTop) active = i;
            });
            const scrolled = window.scrollY > 0;
            setState((s) => (s.active === active && s.scrolled === scrolled ? s : { scrolled, active }));
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return state;
}
