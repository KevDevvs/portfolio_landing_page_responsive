import { describe, expect, it } from 'vitest';
import { buildFlowSvg, escapeXml, wrapText } from '../app/lib/flowSvg.js';

describe('wrapText', () => {
    it('quebra sem passar do limite nem cortar palavras', () => {
        const lines = wrapText('Envia por e-mail o relatório do que falta em cada admissão', 20);
        lines.forEach((line) => expect(line.length).toBeLessThanOrEqual(20));
        expect(lines.join(' ')).toBe('Envia por e-mail o relatório do que falta em cada admissão');
    });
});

describe('buildFlowSvg', () => {
    it('gera um SVG válido com todas as etapas', () => {
        const steps = ['Início', 'Valida com R&S <ativo>', 'Fim'];
        const svg = buildFlowSvg(steps, 'Teste & fluxo');
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
        expect(doc.getElementsByTagName('parsererror').length).toBe(0);
        expect(doc.documentElement.nodeName).toBe('svg');
        expect(doc.getElementsByTagName('rect').length).toBe(steps.length + 1); // + fundo
        expect(svg).toContain(escapeXml('Valida com R&S <ativo>'));
        expect(doc.documentElement.textContent).toContain('Teste & fluxo');
    });

    it('arredonda o início e o fim (terminais)', () => {
        const svg = buildFlowSvg(['A', 'B', 'C'], 'T');
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
        const rects = Array.from(doc.getElementsByTagName('rect')).slice(1);
        const radius = rects.map((r) => Number(r.getAttribute('rx')));
        expect(radius[0]).toBeGreaterThan(10);
        expect(radius[1]).toBe(10);
        expect(radius[2]).toBeGreaterThan(10);
    });
});
