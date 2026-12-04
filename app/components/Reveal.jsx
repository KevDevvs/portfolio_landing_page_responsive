import { useState } from 'react';
import { m } from 'motion/react';
import { reduceMotion } from '../lib/prefs.js';

const OFFSETS = {
    left: { x: '-20%' },
    right: { x: '20%' },
    up: { y: 40 }
};

// Entrada ao rolar (Motion). Quando aparece, marca data-shown: é o sinal para o neon do modo
// escuro "acender" com uma piscada. Com "reduzir movimento", já aparece pronto.
export function Reveal({ from = 'up', as = 'div', delay = 0, children, ...rest }) {
    const [shown, setShown] = useState(false);
    const Comp = m[as];
    const still = reduceMotion();

    return (
        <Comp
            initial={still ? false : { opacity: 0, ...OFFSETS[from] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay }}
            onViewportEnter={() => setShown(true)}
            data-shown={shown ? '' : undefined}
            {...rest}
        >
            {children}
        </Comp>
    );
}
