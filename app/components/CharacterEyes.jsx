import { useEffect, useRef } from 'react';
import { finePointer } from '../lib/prefs.js';

// Olhos do personagem que seguem o ponteiro. A ilustração é uma imagem, então os olhos são
// redesenhados por cima dela em SVG (mesmas coordenadas da imagem, 900 × 900): contorno e branco
// do olho cobrem os originais e a pupila anda dentro do olho, sem sair dele.
// Sem mouse (celular) ou com o ponteiro fora da janela, ele volta a olhar para cima, como no desenho.
const EYES = [
    { cx: 244.3, cy: 263.5, rx: 16.2, ry: 12.8, rot: 42 }, // olho da esquerda (mais baixo)
    { cx: 283.3, cy: 233, rx: 15.8, ry: 12.3, rot: 48 }    // olho da direita (mais alto)
];
const PUPIL = 7.5;            // raio da pupila
const REACH = 6.5;            // quanto a pupila anda a partir do centro
const REST = { x: 1.5, y: -5.5 }; // olhando para cima, como na ilustração original
const NEAR = 160;             // px de tela: mais perto que isso, a pupila anda menos (foco no ponteiro)

export function CharacterEyes() {
    const svg = useRef(null);
    const pupils = useRef([]);

    useEffect(() => {
        const current = EYES.map(() => ({ ...REST }));
        let targets = EYES.map(() => ({ ...REST }));
        let pointer = null;
        let frame = 0;

        function draw() {
            pupils.current.forEach((g, i) => {
                if (g) g.setAttribute('transform', `translate(${current[i].x.toFixed(2)} ${current[i].y.toFixed(2)})`);
            });
        }

        function aim() {
            const el = svg.current;
            if (!pointer || !el) {
                targets = EYES.map(() => ({ ...REST }));
                return;
            }
            const box = el.getBoundingClientRect();
            const scale = box.width / 900;
            targets = EYES.map((eye) => {
                const dx = pointer.x - (box.left + eye.cx * scale);
                const dy = pointer.y - (box.top + eye.cy * scale);
                const dist = Math.hypot(dx, dy);
                if (!dist) return { x: 0, y: 0 };
                const reach = REACH * Math.min(1, dist / NEAR);
                return { x: (dx / dist) * reach, y: (dy / dist) * reach };
            });
        }

        function tick() {
            frame = 0;
            aim();
            let moving = false;
            current.forEach((c, i) => {
                const t = targets[i];
                c.x += (t.x - c.x) * 0.3;
                c.y += (t.y - c.y) * 0.3;
                if (Math.abs(t.x - c.x) > 0.05 || Math.abs(t.y - c.y) > 0.05) moving = true;
                else { c.x = t.x; c.y = t.y; }
            });
            draw();
            if (moving) schedule();
        }

        function schedule() {
            if (!frame) frame = requestAnimationFrame(tick);
        }

        function onMove(event) {
            pointer = { x: event.clientX, y: event.clientY };
            schedule();
        }

        function onLeave() {
            pointer = null;
            schedule();
        }

        draw();
        if (!finePointer()) return undefined;

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('scroll', schedule, { passive: true });
        document.documentElement.addEventListener('mouseleave', onLeave);
        return () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('scroll', schedule);
            document.documentElement.removeEventListener('mouseleave', onLeave);
            cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <svg ref={svg} className="character-eyes" viewBox="0 0 900 900" aria-hidden="true" focusable="false">
            <defs>
                {EYES.map((eye, i) => (
                    <clipPath key={i} id={`eye-clip-${i}`}>
                        <ellipse cx={eye.cx} cy={eye.cy} rx={eye.rx} ry={eye.ry} transform={`rotate(${eye.rot} ${eye.cx} ${eye.cy})`} />
                    </clipPath>
                ))}
            </defs>
            {EYES.map((eye, i) => (
                <g key={i}>
                    <ellipse className="eye-white" cx={eye.cx} cy={eye.cy} rx={eye.rx} ry={eye.ry}
                             transform={`rotate(${eye.rot} ${eye.cx} ${eye.cy})`} />
                    <g clipPath={`url(#eye-clip-${i})`}>
                        <g ref={(el) => { pupils.current[i] = el; }}>
                            <circle className="eye-pupil" cx={eye.cx} cy={eye.cy} r={PUPIL} />
                            <circle className="eye-shine" cx={eye.cx + 2.6} cy={eye.cy - 2.8} r={1.9} />
                        </g>
                    </g>
                    <ellipse className="eye-line" cx={eye.cx} cy={eye.cy} rx={eye.rx} ry={eye.ry}
                             transform={`rotate(${eye.rot} ${eye.cx} ${eye.cy})`} />
                </g>
            ))}
        </svg>
    );
}
