import { useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { orbitTechs, techs } from '../data/techs.js';

const RADIUS = 47; // % do quadrado da órbita

// Tecnologias em órbita em volta do personagem. Passar o mouse (ou focar pelo teclado) para a
// órbita, acende o ícone em neon e mostra uma descrição curta, sempre do lado de dentro
// (para não sair da tela). Com "reduzir movimento", os ícones ficam parados no lugar.
export function TechOrbit() {
    const { t, pick } = useLang();
    const [active, setActive] = useState(null);
    const orbit = useRef(null);

    function open(id, el) {
        const box = orbit.current.getBoundingClientRect();
        const rect = el.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - (box.left + box.width / 2);
        const dy = rect.top + rect.height / 2 - (box.top + box.height / 2);
        const h = dx < -box.width * 0.15 ? 'tip-right' : dx > box.width * 0.15 ? 'tip-left' : 'tip-center';
        const v = dy < 0 ? 'tip-below' : 'tip-above';
        setActive({ id, place: `${h} ${v}` });
    }

    function close(id) {
        setActive((current) => (current && current.id === id ? null : current));
    }

    return (
        <div className={active ? 'orbit paused' : 'orbit'} ref={orbit} role="group" aria-label={t('techs_orbit')}>
            <div className="orbit-ring" aria-hidden="true" />
            <ul className="orbit-track">
                {orbitTechs.map((id, i) => {
                    const tech = techs[id];
                    const angle = (i / orbitTechs.length) * Math.PI * 2 - Math.PI / 2;
                    const style = {
                        left: `${50 + RADIUS * Math.cos(angle)}%`,
                        top: `${50 + RADIUS * Math.sin(angle)}%`
                    };
                    const isOn = active && active.id === id;
                    return (
                        <li key={id} className="orbit-item" style={style}>
                            <div className="orbit-upright">
                                <button type="button" className={isOn ? 'orbit-btn on' : 'orbit-btn'}
                                        aria-describedby={`tech-tip-${id}`} data-cursor="block" data-cursor-style="radius: 50%"
                                        onMouseEnter={(e) => open(id, e.currentTarget)} onMouseLeave={() => close(id)}
                                        onFocus={(e) => open(id, e.currentTarget)} onBlur={() => close(id)}>
                                    <img src={tech.icon} alt="" width="30" height="30" />
                                    <span className="sr-only">{tech.name}</span>
                                </button>
                                <span id={`tech-tip-${id}`} role="tooltip" className={`orbit-tip ${isOn ? active.place : ''}`} hidden={!isOn}>
                                    <strong>{tech.name}</strong>
                                    {pick(tech.desc)}
                                </span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// No celular (sem o personagem): grade de ícones; tocar mostra onde a tecnologia é usada.
export function TechGrid() {
    const { t, pick } = useLang();
    const [selected, setSelected] = useState(null);
    const tech = selected ? techs[selected] : null;

    return (
        <div className="tech-grid">
            <p className="tech-grid-title">{t('techs_title')}</p>
            <ul>
                {orbitTechs.map((id) => (
                    <li key={id}>
                        <button type="button" aria-pressed={selected === id} className={selected === id ? 'on' : undefined}
                                onClick={() => setSelected(selected === id ? null : id)}>
                            <img src={techs[id].icon} alt="" width="28" height="28" />
                            <span>{techs[id].name}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <p className="tech-grid-desc" aria-live="polite">
                {tech ? <><strong>{tech.name}:</strong> {pick(tech.desc)}</> : t('techs_tap')}
            </p>
        </div>
    );
}
