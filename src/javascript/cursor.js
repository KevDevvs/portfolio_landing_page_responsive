// Cursor no estilo do iPad (biblioteca ipad-cursor, MIT, de CatsJuice: https://github.com/CatsJuice/ipad-cursor).
// A bolinha vira barra sobre texto e "abraça" os elementos com data-cursor="block".
// Só carrega com mouse ou trackpad e sem "reduzir movimento"; no celular fica o toque normal.
// Se o CDN não responder, o cursor padrão do sistema continua.

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (finePointer && !reduceMotion) {
    import('https://cdn.jsdelivr.net/npm/ipad-cursor@0.5.2/index.mjs')
        .then(({ initCursor }) => {
            initCursor({
                enableAutoTextCursor: true,   // vira barra sobre qualquer texto
                enableAutoUpdateCursor: true, // acompanha troca de idioma, abas e "Ler mais"
                adsorptionStrength: 6,        // o elemento "puxa" o cursor de leve
                blockStyle: { radius: 'auto' }
            });
        })
        .catch(() => { /* sem o efeito, segue o cursor normal */ });
}
