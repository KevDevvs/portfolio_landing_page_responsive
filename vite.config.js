import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O site gerado (dist/) também abre direto do disco, para revisar sem servidor.
// Para isso o pacote sai como script comum (IIFE, sem type="module"), porque o navegador
// bloqueia módulos ES em file://. No GitHub Pages funciona igual.
function classicScript() {
    return {
        name: 'kevdev-classic-script',
        apply: 'build',
        enforce: 'post',
        transformIndexHtml: {
            order: 'post',
            handler(html) {
                let tag = '';
                html = html.replace(/\s*<script type="module" crossorigin src="([^"]+)"><\/script>/, (match, src) => {
                    tag = `<script defer src="${src}"></script>`;
                    return '';
                });
                // Tira o "crossorigin" só dos arquivos do próprio site (./assets); os das fontes
                // e da Font Awesome ficam como estão.
                html = html.replace(/<link([^>]*?) crossorigin([^>]*?href="\.\/assets\/)/g, '<link$1$2');
                return html.replace('</head>', `    ${tag}\n</head>`);
            }
        }
    };
}

export default defineConfig({
    // Caminhos relativos: serve em /portfolio_landing_page_responsive/ (GitHub Pages) e em file://.
    base: './',
    plugins: [react(), classicScript()],
    build: {
        outDir: 'dist',
        modulePreload: false,
        cssCodeSplit: false,
        rolldownOptions: {
            // Um arquivo só, como script clássico (abre também por file://).
            output: { format: 'iife', codeSplitting: false }
        }
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./tests/setup.js'],
        css: false
    }
});
