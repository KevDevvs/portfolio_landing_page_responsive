// Setinha no fim da tela: aparece depois de 10 s sem rolar a página, com o nome da próxima
// seção (ex.: "Projetos ↓"). Some ao rolar e volta depois de mais 10 s parado.
// Não aparece na última seção nem com o menu do celular aberto. Mexer o mouse não conta como
// rolar: quem está lendo com o mouse parado ou mexendo continua "parado na página".
(function () {
    var K = window.KevDev;
    var hint = document.getElementById('scroll_hint');
    if (!hint) return;

    var IDLE_MS = 10000;
    var label = hint.querySelector('.scroll-hint-label');
    var header = document.querySelector('header');
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section'));
    var timer = null;

    function nextSection() {
        var top = window.scrollY + header.offsetHeight + 60;
        for (var i = 0; i < sections.length; i++) {
            if (sections[i].offsetTop > top) return sections[i];
        }
        return null;
    }

    function hide() {
        hint.classList.remove('show');
        hint.setAttribute('aria-hidden', 'true');
        hint.tabIndex = -1;
    }

    function show() {
        if (K.root.classList.contains('menu-open')) { restart(); return; }
        var next = nextSection();
        if (!next) return;

        var navLink = document.querySelector('#nav_list a[href="#' + next.id + '"]');
        var name = navLink ? navLink.textContent.trim() : '';
        label.textContent = name;
        hint.setAttribute('href', '#' + next.id);
        hint.setAttribute('aria-label', K.t('hint_next', 'Próxima seção') + ': ' + name);
        hint.removeAttribute('aria-hidden');
        hint.tabIndex = 0;
        hint.classList.add('show');
    }

    function restart() {
        clearTimeout(timer);
        timer = setTimeout(show, IDLE_MS);
    }

    function onActivity() {
        hide();
        restart();
    }

    ['scroll', 'wheel', 'touchmove'].forEach(function (type) {
        window.addEventListener(type, onActivity, { passive: true });
    });

    K.on('langchange', function () {
        if (hint.classList.contains('show')) show();
    });

    hide();
    restart();
})();
