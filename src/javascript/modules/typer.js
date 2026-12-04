// Digitação no Início: "Olá! Meu nome é" → pausa → "Keven Silva" (partes com data-type),
// e para no fim com o cursor piscando. Inspirado no oooo.so (CatsJuice).
//
// Roda mesmo com "reduzir movimento": é texto aparecendo, sem nada se deslocando na tela
// (nesse caso o cursor da digitação só não pisca). Leitores de tela recebem o título inteiro
// desde o começo. Trocar de idioma ou a largura da tela no meio mostra o texto pronto.
(function () {
    var K = window.KevDev;
    var cta = document.getElementById('cta');
    var title = document.getElementById('hero_title');
    if (!cta || !title) return;

    var parts = Array.prototype.slice.call(title.querySelectorAll('[data-type]'));
    var caret = document.createElement('span');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');

    var SPEED = 55;             // ms por letra
    var PAUSE_AFTER = [350, 0]; // pausa depois de cada parte
    var timer = null;
    var running = false;
    var texts = [];

    function finish() {
        if (!running) return;
        clearTimeout(timer);
        parts.forEach(function (el, i) {
            el.textContent = texts[i];
            el.removeAttribute('aria-hidden');
        });
        parts[parts.length - 1].appendChild(caret); // fica piscando depois do nome
        title.style.minHeight = '';
        title.removeAttribute('aria-label');
        cta.classList.remove('typing');
        running = false;
        K.emit('typed');
    }

    function start() {
        if (!parts.length) return;

        texts = parts.map(function (el) { return el.textContent; });
        title.style.minHeight = title.offsetHeight + 'px'; // reserva o espaço: nada pula
        title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());
        var nodes = parts.map(function (el) {
            el.setAttribute('aria-hidden', 'true');
            el.textContent = '';
            var node = document.createTextNode('');
            el.appendChild(node);
            return node;
        });
        cta.classList.add('typing');
        running = true;

        var part = 0;
        var pos = 0;
        parts[0].appendChild(caret);

        function step() {
            if (!running) return;
            var text = texts[part];
            if (pos < text.length) {
                pos += 1;
                nodes[part].data = text.slice(0, pos);
                // "Olá!" ganha uma pausa antes de seguir
                var delay = (part === 0 && text.charAt(pos - 1) === '!') ? 400 : SPEED;
                timer = setTimeout(step, delay);
                return;
            }
            var pause = PAUSE_AFTER[part] || 0;
            part += 1;
            pos = 0;
            if (part >= parts.length) {
                timer = setTimeout(finish, 250);
                return;
            }
            parts[part].appendChild(caret);
            timer = setTimeout(step, pause);
        }

        timer = setTimeout(step, 300);
    }

    // No celular a barra de endereço muda só a altura ao rolar; isso é ignorado.
    var lastWidth = window.innerWidth;
    window.addEventListener('resize', function () {
        if (window.innerWidth !== lastWidth) finish();
        lastWidth = window.innerWidth;
    });

    K.on('beforelangchange', finish);

    K.typer = { start: start, finish: finish };
})();
