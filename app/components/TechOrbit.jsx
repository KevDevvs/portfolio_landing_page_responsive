import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { orbitTechs, techs } from '../data/techs.js';
import { reduceMotion } from '../lib/prefs.js';

// Forma da órbita, em frações da largura do palco (o quadrado do personagem)
const RX = 0.47;                     // meia largura da elipse
const RY = 0.15;                     // meia altura: achatada, como vista de lado
const TILT = (-14 * Math.PI) / 180;  // inclinação (lado direito mais alto)
const PERIOD = 150000;               // uma volta completa em 2 min e meio
const START = 0.35;                  // posição inicial (radianos), para não começar com um ícone escondido no meio

// Tecnologias em órbita em volta do personagem: passam por trás dele (menores e mais apagadas)
// e pela frente. Passar o mouse (ou focar pelo teclado) para a órbita, acende o ícone em neon e
// mostra uma descrição curta, sempre do lado de dentro (para não sair da tela).
// Com "reduzir movimento", os ícones ficam parados nas posições iniciais.
export function TechOrbit() {
    const { t, pick } = useLang();
    const [active, setActive] = useState(null);
    const orbit = useRef(null);
    const items = useRef([]);
    const paused = useRef(false);

    useEffect(() => {
        paused.current = active !== null;
    }, [active]);

    useEffect(() => {
        const box = orbit.current;
        const n = orbitTechs.length;
        const cosT = Math.cos(TILT);
        const sinT = Math.sin(TILT);
        let phase = START;
        let last = 0;
        let frame = 0;

        function place() {
            const w = box.offsetWidth;
            if (!w) return;
            items.current.forEach((el, i) => {
                if (!el) return;
                const a = phase + (i / n) * Math.PI * 2;
                const x = RX * w * Math.cos(a);
                const y = RY * w * Math.sin(a);
                const depth = (Math.sin(a) + 1) / 2; // 0 = bem atrás, 1 = bem na frente
                el.style.transform = `translate(${(x * cosT - y * sinT).toFixed(1)}px, ${(x * sinT + y * cosT).toFixed(1)}px) scale(${(0.7 + 0.3 * depth).toFixed(3)})`;
                el.style.opacity = (0.5 + 0.5 * depth).toFixed(3);
                el.style.zIndex = Math.sin(a) > 0 ? '3' : '1';
            });
        }

        function tick(now) {
            if (last && !paused.current) phase += ((now - last) / PERIOD) * Math.PI * 2;
            last = now;
            place();
            frame = requestAnimationFrame(tick);
        }

        function start() {
            if (frame) return;
            last = 0;
            frame = requestAnimationFrame(tick);
        }

        function stop() {
            cancelAnimationFrame(frame);
            frame = 0;
        }

        // Reposiciona quando o palco muda de tamanho; só gira enquanto está na tela.
        const resize = new ResizeObserver(place);
        resize.observe(box);
        place();

        let visible = null;
        if (!reduceMotion()) {
            visible = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
            visible.observe(box);
        }

        return () => {
            resize.disconnect();
            if (visible) visible.disconnect();
            stop();
        };
    }, []);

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
            <ul className="orbit-track">
                {orbitTechs.map((id, i) => {
                    const tech = techs[id];
                    const isOn = active !== null && active.id === id;
                    return (
                        <li key={id} ref={(el) => { items.current[i] = el; }} className={isOn ? 'orbit-item active' : 'orbit-item'}>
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
