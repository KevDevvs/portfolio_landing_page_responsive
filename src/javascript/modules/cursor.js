// Cursor no estilo do iPad, só no Início (biblioteca ipad-cursor 0.5.2, MIT, de CatsJuice:
// https://github.com/CatsJuice/ipad-cursor).
//
// - Liga quando o mouse está sobre a seção Início (ou sobre o topo do site enquanto o Início
//   está na tela) e desliga fora dela, devolvendo o cursor normal.
// - A bolinha vira barra sobre texto e "abraça" os elementos com data-cursor="block"
//   (nome, Fullstack developer, PMO → gestão de produto, personagem, botões).
// - Só com mouse ou trackpad; no celular fica o toque normal.
// - Com "reduzir movimento" continua ligado, só sem "puxar" o elemento em direção ao cursor.
// - Se o CDN não responder, o cursor padrão do sistema continua.
(function () {
    var K = window.KevDev;
    if (!K.finePointer) return;

    var home = document.getElementById('home');
    var header = document.querySelector('header');
    var config = {
        enableAutoTextCursor: true,   // vira barra sobre qualquer texto
        enableAutoUpdateCursor: true, // acompanha troca de idioma e o texto que muda no hover
        adsorptionStrength: K.reduceMotion ? 0 : 6,
        blockStyle: { radius: 'auto' }
    };

    var lib = null;
    var active = false;
    var x = -1;
    var y = -1;
    var pending = false;

    function insideHome() {
        if (x < 0) return false;
        var el = document.elementFromPoint(x, y);
        if (!el) return false;
        if (el.closest('#home')) return true;
        // O topo (logo, PT/EN, tema) conta enquanto o Início ainda aparece abaixo dele.
        return !!el.closest('header') && home.getBoundingClientRect().bottom > header.offsetHeight + 120;
    }

    function sync() {
        pending = false;
        if (!lib) return;
        var want = insideHome();
        if (want && !active) {
            lib.initCursor(config);
            active = true;
            // A biblioteca começa a ouvir o mouse agora: passa a posição atual para ela
            // (disparado no elemento sob o mouse, porque ela lê o alvo do evento).
            var target = document.elementFromPoint(x, y) || document.body;
            target.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, bubbles: true }));
        } else if (!want && active) {
            lib.disposeCursor();
            active = false;
        }
    }

    function schedule() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(sync);
    }

    window.addEventListener('mousemove', function (event) {
        if (!event.isTrusted) return;
        x = event.clientX;
        y = event.clientY;
        schedule();
    }, { passive: true });

    window.addEventListener('scroll', schedule, { passive: true });

    document.documentElement.addEventListener('mouseleave', function () {
        x = -1;
        schedule();
    });

    import('https://cdn.jsdelivr.net/npm/ipad-cursor@0.5.2/index.mjs')
        .then(function (module) {
            lib = module;
            schedule();
        })
        .catch(function () { /* sem o efeito, segue o cursor normal */ });
})();
