import { useRef } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { useTheme } from '../theme/ThemeContext.jsx';

// Lâmpada flutuando sobre a cabeça do personagem: apagada no modo claro, acesa no escuro.
// Clicar nela troca o tema (o círculo da troca sai da própria lâmpada).
export function Lamp() {
    const { t } = useLang();
    const { theme, toggleTheme } = useTheme();
    const button = useRef(null);
    const on = theme === 'dark';
    const label = on ? t('lamp_off') : t('lamp_on');

    return (
        <button ref={button} type="button" className={on ? 'lamp on' : 'lamp'} onClick={() => toggleTheme(button.current)}
                aria-label={label} title={label} data-cursor="block" data-cursor-style="radius: 50%">
            <svg viewBox="-20 -20 104 128" aria-hidden="true" focusable="false">
                <defs>
                    <radialGradient id="lamp-halo-gradient">
                        <stop offset="0%" stopColor="#FFE680" stopOpacity="0.9" />
                        <stop offset="45%" stopColor="#FFD23F" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#FFD23F" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <circle className="lamp-halo" cx="32" cy="30" r="50" fill="url(#lamp-halo-gradient)" />
                <g className="lamp-rays" strokeLinecap="round">
                    <line x1="32" y1="-14" x2="32" y2="-6" />
                    <line x1="0" y1="-2" x2="6" y2="4" />
                    <line x1="64" y1="-2" x2="58" y2="4" />
                    <line x1="-12" y1="28" x2="-4" y2="28" />
                    <line x1="76" y1="28" x2="68" y2="28" />
                </g>
                <path className="lamp-glass"
                      d="M32 4C17.6 4 8 15.2 8 28.5c0 9.6 5.4 15.6 10.4 21.3 3 3.4 4.6 6.6 4.6 11.2h18c0-4.6 1.6-7.8 4.6-11.2C50.6 44.1 56 38.1 56 28.5 56 15.2 46.4 4 32 4z" />
                <path className="lamp-filament" d="M25 60V44l3.5 5 3.5-7 3.5 7 3.5-5v16" />
                <rect className="lamp-base" x="22" y="62" width="20" height="5" rx="2.5" />
                <rect className="lamp-base" x="22.5" y="68.5" width="19" height="5" rx="2.5" />
                <rect className="lamp-base" x="23.5" y="75" width="17" height="5" rx="2.5" />
                <path className="lamp-tip" d="M27 81.5h10l-2.5 5h-5z" />
            </svg>
        </button>
    );
}
