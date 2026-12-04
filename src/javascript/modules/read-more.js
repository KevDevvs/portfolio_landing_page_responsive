// "Ler mais" nos cards: o card mostra problema e resultado; solução e tecnologias abrem no botão.
// Sem JavaScript, tudo continua visível.
(function () {
    var K = window.KevDev;
    var buttons = [];

    function paint(button) {
        var open = button.getAttribute('aria-expanded') === 'true';
        button.querySelector('span').textContent = open
            ? K.t('read_less', 'Ler menos')
            : K.t('read_more', 'Ler mais');
    }

    document.querySelectorAll('.dish').forEach(function (dish, index) {
        var extras = [];
        var solution = dish.querySelector('.dish-description p:nth-child(2)');
        if (solution) extras.push(solution);
        dish.querySelectorAll('.dish-tecs-title, .dish-tecs, .dish-tecs-text').forEach(function (el) {
            extras.push(el);
        });
        if (!extras.length) return;

        var groupId = 'dish_extra_' + (index + 1);
        extras.forEach(function (el, i) {
            el.classList.add('dish-extra');
            if (i === 0) el.id = groupId;
        });

        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'read-more';
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', groupId);
        button.innerHTML = '<span></span> <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';

        var anchor = dish.querySelector('.dish-tecs-text') || dish.querySelector('.dish-description');
        anchor.after(button);
        dish.classList.add('collapsible');

        button.addEventListener('click', function () {
            var open = !dish.classList.contains('open');
            dish.classList.toggle('open', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            paint(button);
        });

        buttons.push(button);
        paint(button);
    });

    K.on('langchange', function () { buttons.forEach(paint); });
})();
