// Modo claro/escuro. O tema inicial é aplicado no <head> (sem piscar); aqui fica o botão.
// A troca abre um círculo a partir do botão (View Transitions API), no mesmo ritmo nos dois
// sentidos. Navegador sem suporte, ou "reduzir movimento", troca na hora.
(function () {
    var K = window.KevDev;
    var root = K.root;
    var button = document.getElementById('theme_btn');

    function paint() {
        var dark = root.getAttribute('data-theme') === 'dark';
        button.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        var label = dark ? K.t('light_mode', 'Modo claro') : K.t('dark_mode', 'Modo escuro');
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
    }

    function apply(theme) {
        root.setAttribute('data-theme', theme);
        K.store('kevdev-theme', theme);
        paint();
    }

    button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

        if (!document.startViewTransition || K.reduceMotion) {
            apply(next);
            return;
        }

        var rect = button.getBoundingClientRect();
        var x = rect.left + rect.width / 2;
        var y = rect.top + rect.height / 2;
        var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        root.classList.add('theme-switching');
        var transition = document.startViewTransition(function () { apply(next); });

        transition.ready.then(function () {
            root.animate(
                { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
                { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
            );
        });

        transition.finished.finally(function () {
            root.classList.remove('theme-switching');
        });
    });

    K.on('langchange', paint);
    paint();
})();
