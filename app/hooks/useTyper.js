import { useCallback, useEffect, useRef, useState } from 'react';

// Digitação em partes (ex.: "Olá! Meu nome é" → pausa → "Keven Silva"), uma vez só, parando
// com o cursor piscando no fim. Devolve quantas letras de cada parte já aparecem.
// Roda mesmo com "reduzir movimento": é texto aparecendo, sem nada se deslocando.
export function useTyper(texts, { speed = 55, pauses = [350, 0], startDelay = 300, pauseAfter = '!', pauseMs = 400 } = {}) {
    const textsRef = useRef(texts);
    textsRef.current = texts;

    const [state, setState] = useState({ part: 0, pos: 0, done: false });
    const timer = useRef(0);

    const finish = useCallback(() => {
        clearTimeout(timer.current);
        setState((s) => (s.done ? s : { part: textsRef.current.length - 1, pos: Infinity, done: true }));
    }, []);

    useEffect(() => {
        let part = 0;
        let pos = 0;

        function step() {
            const list = textsRef.current;
            const text = list[part];
            if (pos < text.length) {
                pos += 1;
                setState({ part, pos, done: false });
                // "Olá!" ganha uma pausa antes de seguir
                const delay = part === 0 && text.charAt(pos - 1) === pauseAfter ? pauseMs : speed;
                timer.current = setTimeout(step, delay);
                return;
            }
            const pause = pauses[part] || 0;
            part += 1;
            pos = 0;
            if (part >= list.length) {
                timer.current = setTimeout(() => setState({ part: list.length - 1, pos: Infinity, done: true }), 250);
                return;
            }
            setState({ part, pos: 0, done: false });
            timer.current = setTimeout(step, pause);
        }

        setState({ part: 0, pos: 0, done: false });
        timer.current = setTimeout(step, startDelay);
        return () => clearTimeout(timer.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Letras visíveis de cada parte.
    const counts = texts.map((text, i) => {
        if (state.done || i < state.part) return text.length;
        if (i === state.part) return Math.min(state.pos, text.length);
        return 0;
    });

    return { counts, caretPart: state.part, done: state.done, finish };
}
