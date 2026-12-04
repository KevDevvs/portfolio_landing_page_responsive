// Botão de copiar o e-mail (ícone vira ✓ por 1,5 s).
(function () {
    var K = window.KevDev;
    var buttons = document.querySelectorAll('.copy-btn');

    buttons.forEach(function (btn) {
        btn.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            var done = function () {
                btn.classList.add('copied');
                btn.querySelector('i').className = 'fa-solid fa-check';
                setTimeout(function () {
                    btn.classList.remove('copied');
                    btn.querySelector('i').className = 'fa-solid fa-copy';
                }, 1500);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(done, function () {});
            }
        });
    });

    K.on('langchange', function () {
        var label = K.t('copy_email', 'Copiar e-mail');
        buttons.forEach(function (btn) {
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
        });
    });
})();
