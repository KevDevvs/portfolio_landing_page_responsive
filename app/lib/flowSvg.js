// Gera o SVG do fluxo de um projeto (para o botão "Baixar diagrama").
// Mesmo desenho da janela de detalhes: início e fim arredondados, etapas em caixas, setas para baixo.

const COLORS = { bg: '#F2F2F2', box: '#FFFFFF', line: '#00008B', text: '#1E2026', title: '#00008B' };

export function escapeXml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Quebra o texto em linhas de até `max` caracteres, sem cortar palavras.
export function wrapText(text, max = 32) {
    const lines = [];
    let line = '';
    String(text).split(/\s+/).filter(Boolean).forEach((word) => {
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length > max && line) {
            lines.push(line);
            line = word;
        } else {
            line = candidate;
        }
    });
    if (line) lines.push(line);
    return lines.length ? lines : [''];
}

export function buildFlowSvg(steps, title) {
    const width = 440;
    const boxWidth = 360;
    const boxX = (width - boxWidth) / 2;
    const center = width / 2;
    const lineHeight = 20;
    const padY = 14;
    const gap = 40;
    const parts = [];

    const titleLines = wrapText(title, 38);
    titleLines.forEach((text, i) => {
        parts.push(`<text x="${center}" y="${36 + i * 24}" text-anchor="middle" font-size="18" font-weight="700" fill="${COLORS.title}">${escapeXml(text)}</text>`);
    });

    let y = 36 + titleLines.length * 24 + 12;

    steps.forEach((step, i) => {
        const lines = wrapText(step);
        const height = lines.length * lineHeight + padY * 2;
        const terminal = i === 0 || i === steps.length - 1;
        const radius = terminal ? height / 2 : 10;

        parts.push(`<rect x="${boxX}" y="${y}" width="${boxWidth}" height="${height}" rx="${radius}" fill="${COLORS.box}" stroke="${COLORS.line}" stroke-width="2"/>`);
        lines.forEach((text, j) => {
            const baseline = y + padY + lineHeight * j + 15;
            parts.push(`<text x="${center}" y="${baseline}" text-anchor="middle" font-size="15" fill="${COLORS.text}">${escapeXml(text)}</text>`);
        });
        y += height;

        if (i < steps.length - 1) {
            parts.push(`<line x1="${center}" y1="${y}" x2="${center}" y2="${y + gap - 10}" stroke="${COLORS.line}" stroke-width="2"/>`);
            parts.push(`<path d="M${center - 6} ${y + gap - 11} L${center + 6} ${y + gap - 11} L${center} ${y + gap - 1} Z" fill="${COLORS.line}"/>`);
            y += gap;
        }
    });

    const height = y + 28;
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Poppins, Arial, sans-serif">`,
        `<rect width="${width}" height="${height}" fill="${COLORS.bg}"/>`,
        ...parts,
        '</svg>'
    ].join('\n');
}

// Baixa o SVG no navegador.
export function downloadSvg(svg, fileName) {
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
