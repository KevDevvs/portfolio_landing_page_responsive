import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';
import { SECTIONS, useScrollState } from '../hooks/useScrollState.js';
import { root } from '../lib/prefs.js';

// Topo: logo, menu, idioma (mostra o idioma da tela), tema e, no celular, o menu lateral
// (gaveta que fecha no X, no fundo escuro, no Esc ou ao escolher um link).
export function Header() {
    const { lang, toggleLang, t } = useLang();
    const { theme, toggleTheme } = useTheme();
    const { scrolled, active } = useScrollState();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);
    const themeButton = useRef(null);
    const drawer = useRef(null);

    useEffect(() => {
        root.classList.toggle('menu-open', menuOpen);
        if (menuOpen) {
            const first = drawer.current && drawer.current.querySelector('a');
            if (first) first.focus({ preventScroll: true });
        }
    }, [menuOpen]);

    useEffect(() => {
        function onKey(event) {
            if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false);
                menuButton.current && menuButton.current.focus();
            }
        }
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [menuOpen]);

    // Se a tela crescer com o menu aberto (girar o celular), fecha.
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1171px)');
        const onChange = (event) => { if (event.matches) setMenuOpen(false); };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const dark = theme === 'dark';
    const themeLabel = dark ? t('light_mode') : t('dark_mode');
    const en = lang === 'en';

    const links = (withCursor, onClick) => SECTIONS.map((section, i) => (
        <li key={section.id} className={i === active ? 'nav-item active' : 'nav-item'}>
            <a href={`#${section.id}`} data-cursor={withCursor ? 'block' : undefined} onClick={onClick}
               aria-current={i === active ? 'true' : undefined}>
                {t(section.label)}
            </a>
        </li>
    ));

    return (
        <header id="site_header" className={scrolled ? 'scrolled' : undefined}>
            <nav id="navbar">
                <a href="#home" id="nav_logo" data-cursor="block" aria-label="KevDev">
                    <i className="fa-solid fa-code"> KevDev</i>
                </a>

                <ul id="nav_list">{links(true)}</ul>

                <div id="nav_tools">
                    <button className="tool-btn" id="lang_btn" data-cursor="block" type="button" onClick={toggleLang}
                            aria-label={t(en ? 'lang_button_en' : 'lang_button_pt')}
                            title={t(en ? 'lang_title_en' : 'lang_title_pt')}>
                        {en ? 'EN' : 'PT'}
                    </button>
                    <button className="tool-btn" id="theme_btn" data-cursor="block" type="button" ref={themeButton}
                            onClick={() => toggleTheme(themeButton.current)} aria-label={themeLabel} title={themeLabel}>
                        <i className={dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} />
                    </button>
                    <button id="mobile_btn" type="button" ref={menuButton} aria-label={t('menu')}
                            aria-expanded={menuOpen} aria-controls="mobile_menu" onClick={() => setMenuOpen((o) => !o)}>
                        <i className={menuOpen ? 'fa-solid fa-x' : 'fa-solid fa-bars'} />
                    </button>
                </div>
            </nav>

            <div id="mobile_menu" ref={drawer} className={menuOpen ? 'active' : undefined} aria-hidden={!menuOpen}>
                <ul id="mobile_nav_list">{links(false, () => setMenuOpen(false))}</ul>
            </div>
            <div id="menu_backdrop" hidden={!menuOpen} onClick={() => setMenuOpen(false)} />
        </header>
    );
}
