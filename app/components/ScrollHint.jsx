import { useEffect, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { SECTIONS } from '../hooks/useScrollState.js';
import { root } from '../lib/prefs.js';

export const IDLE_MS = 10000;

// Setinha no fim da tela: aparece depois de 10 s sem rolar a página, com o nome da próxima
// seção (ex.: "Projetos ↓"). Some ao rolar e volta depois de mais 10 s parado.
// Não aparece na última seção nem com o menu do celular ou a janela de um projeto abertos.
// Mexer o mouse não conta como rolar.
export function ScrollHint() {
    const { t } = useLang();
    const [visible, setVisible] = useState(false);
    const [target, setTarget] = useState(SECTIONS[1]);

    useEffect(() => {
        let timer = 0;

        function nextSection() {
            const header = document.getElementById('site_header');
            const top = window.scrollY + (header ? header.offsetHeight : 0) + 60;
            return SECTIONS.find((section) => {
                const el = document.getElementById(section.id);
                return el && el.offsetTop > top;
            });
        }

        function restart() {
            clearTimeout(timer);
            timer = setTimeout(show, IDLE_MS);
        }

        function show() {
            if (root.classList.contains('menu-open') || root.classList.contains('modal-open')) {
                restart();
                return;
            }
            const next = nextSection();
            if (!next) return;
            setTarget(next);
            setVisible(true);
        }

        function onActivity() {
            setVisible(false);
            restart();
        }

        const events = ['scroll', 'wheel', 'touchmove'];
        events.forEach((type) => window.addEventListener(type, onActivity, { passive: true }));
        restart();

        return () => {
            clearTimeout(timer);
            events.forEach((type) => window.removeEventListener(type, onActivity));
        };
    }, []);

    const name = t(target.label);

    return (
        <a id="scroll_hint" className={visible ? 'scroll-hint show' : 'scroll-hint'} href={`#${target.id}`}
           aria-hidden={visible ? undefined : 'true'} tabIndex={visible ? 0 : -1}
           aria-label={visible ? `${t('hint_next')}: ${name}` : undefined}>
            <span className="scroll-hint-label">{name}</span>
            <i className="fa-solid fa-chevron-down" aria-hidden="true" />
        </a>
    );
}
