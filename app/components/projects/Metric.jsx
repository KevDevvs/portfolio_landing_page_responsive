import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

const DURATION = 1400;

// Sobe de 0 até o valor, desacelerando no fim. Devolve a função que para.
function countUp(to, onUpdate) {
    let frame = 0;
    const start = performance.now();
    function tick(now) {
        const progress = Math.min((now - start) / DURATION, 1);
        onUpdate(to * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
}
import { useLang } from '../../i18n/LangContext.jsx';
import { reduceMotion } from '../../lib/prefs.js';

// Número do projeto (ex.: horas economizadas) com contador que sobe ao aparecer na tela.
// Leitores de tela recebem só o número final.
export function Metric({ metric }) {
    const { lang, pick } = useLang();
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const still = reduceMotion();
    const [value, setValue] = useState(still ? metric.value : 0);

    useEffect(() => {
        if (still) {
            setValue(metric.value);
            return undefined;
        }
        if (!inView) return undefined;
        return countUp(metric.value, setValue);
    }, [inView, metric.value, still]);

    const format = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-BR', { maximumFractionDigits: 0 });
    const suffix = pick(metric.suffix) || '';
    const label = pick(metric.label);

    return (
        <p className="metric" ref={ref}>
            <span className="metric-value neon" aria-hidden="true">{format.format(Math.round(value))}{suffix}</span>
            <span className="metric-label" aria-hidden="true">{label}</span>
            <span className="sr-only">{`${format.format(metric.value)}${suffix} ${label}`}</span>
        </p>
    );
}
