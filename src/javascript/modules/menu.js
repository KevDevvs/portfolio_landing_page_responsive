// Menu lateral (gaveta) no celular: abre no ☰, fecha no X, no fundo escuro, no Esc ou ao
// escolher um link. Trava a rolagem da página enquanto está aberto.
(function () {
    var K = window.KevDev;
    var button = document.getElementById('mobile_btn');
    var menu = document.getElementById('mobile_menu');
    var backdrop = document.getElementById('menu_backdrop');

    function setMenu(open) {
        menu.classList.toggle('active', open);
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        K.root.classList.toggle('menu-open', open);
        backdrop.hidden = !open;

        var icon = button.querySelector('i');
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-x', open);

        if (open) {
            var first = menu.querySelector('a');
            if (first) first.focus({ preventScroll: true });
        }
    }

    button.addEventListener('click', function () {
        setMenu(!menu.classList.contains('active'));
    });

    backdrop.addEventListener('click', function () { setMenu(false); });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.classList.contains('active')) {
            setMenu(false);
            button.focus();
        }
    });

    // Se a tela crescer com o menu aberto (girar o celular), fecha.
    window.matchMedia('(min-width: 1171px)').addEventListener('change', function (mq) {
        if (mq.matches) setMenu(false);
    });

    K.menu = { close: function () { setMenu(false); } };
})();
