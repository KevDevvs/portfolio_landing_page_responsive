document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function store(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
    }

    function isEnglish() {
        return root.getAttribute('data-lang') === 'en';
    }

    // ---------- Menu lateral (celular) ----------
    var mobileBtn = document.getElementById('mobile_btn');
    var mobileMenu = document.getElementById('mobile_menu');
    var backdrop = document.getElementById('menu_backdrop');

    function setMenu(open) {
        mobileMenu.classList.toggle('active', open);
        mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        root.classList.toggle('menu-open', open);
        backdrop.hidden = !open;

        var icon = mobileBtn.querySelector('i');
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-x', open);

        if (open) {
            var first = mobileMenu.querySelector('a');
            if (first) first.focus({ preventScroll: true });
        }
    }

    mobileBtn.addEventListener('click', function () {
        setMenu(!mobileMenu.classList.contains('active'));
    });

    backdrop.addEventListener('click', function () { setMenu(false); });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileMenu.classList.contains('active')) {
            setMenu(false);
            mobileBtn.focus();
        }
    });

    // Se a tela crescer com o menu aberto (girar o celular), fecha.
    window.matchMedia('(min-width: 1171px)').addEventListener('change', function (mq) {
        if (mq.matches) setMenu(false);
    });

    // ---------- Item ativo do menu e sombra do header ----------
    var header = document.querySelector('header');
    var sections = document.querySelectorAll('main section');
    var navLists = [document.getElementById('nav_list'), document.getElementById('mobile_nav_list')];

    function onScroll() {
        header.classList.toggle('scrolled', window.scrollY > 0);

        var position = window.scrollY + header.offsetHeight + 40;
        var activeIndex = 0;
        sections.forEach(function (section, i) {
            if (position >= section.offsetTop) activeIndex = i;
        });

        navLists.forEach(function (list) {
            list.querySelectorAll('.nav-item').forEach(function (item, i) {
                item.classList.toggle('active', i === activeIndex);
            });
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Animação de entrada ----------
    var reveals = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !reduceMotion) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        reveals.forEach(function (el) { observer.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('visible'); });
    }

    // ---------- Abas de projetos ----------
    var tabs = document.querySelectorAll('.tab-btn');

    function showTab(tab) {
        tabs.forEach(function (t) {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        document.querySelectorAll('.dishes').forEach(function (panel) {
            panel.classList.remove('show');
        });
        document.getElementById(tab.getAttribute('content-id')).classList.add('show');
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () { showTab(tab); });
    });
    showTab(document.querySelector('.tab-btn.active') || tabs[0]);

    // ---------- "Ler mais" nos cards ----------
    // O card mostra problema e resultado; solução e tecnologias abrem no botão.
    // Sem JavaScript, tudo continua visível.
    var readMoreButtons = [];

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
        button.setAttribute('data-cursor', 'block');
        button.innerHTML = '<span></span> <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>';

        var anchor = dish.querySelector('.dish-tecs-text') || dish.querySelector('.dish-description');
        anchor.after(button);
        dish.classList.add('collapsible');

        button.addEventListener('click', function () {
            var open = !dish.classList.contains('open');
            dish.classList.toggle('open', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            paintReadMore(button);
        });

        readMoreButtons.push(button);
    });

    function paintReadMore(button) {
        var open = button.getAttribute('aria-expanded') === 'true';
        var key = open ? 'read_less' : 'read_more';
        var pt = open ? 'Ler menos' : 'Ler mais';
        button.querySelector('span').textContent = isEnglish() && dict[key] ? dict[key] : pt;
    }

    // ---------- Copiar e-mail ----------
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
        btn.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            var text = btn.getAttribute('data-copy');
            var done = function () {
                btn.classList.add('copied');
                btn.querySelector('i').className = 'fa-solid fa-check';
                setTimeout(function () {
                    btn.classList.remove('copied');
                    btn.querySelector('i').className = 'fa-solid fa-copy';
                }, 1500);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done, function () {});
            }
        });
    });

    // ---------- Ano do rodapé ----------
    document.getElementById('year').textContent = new Date().getFullYear();

    // ---------- Modo escuro ----------
    // A troca abre um círculo a partir do botão (View Transitions API), no mesmo ritmo
    // para os dois lados. Navegador sem suporte, ou "reduzir movimento", troca na hora.
    var themeBtn = document.getElementById('theme_btn');

    function paintThemeButton() {
        var dark = root.getAttribute('data-theme') === 'dark';
        themeBtn.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        var en = isEnglish();
        var label = dark ? (en ? 'Light mode' : 'Modo claro') : (en ? 'Dark mode' : 'Modo escuro');
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        store('kevdev-theme', theme);
        paintThemeButton();
    }

    themeBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

        if (!document.startViewTransition || reduceMotion) {
            applyTheme(next);
            return;
        }

        var rect = themeBtn.getBoundingClientRect();
        var x = rect.left + rect.width / 2;
        var y = rect.top + rect.height / 2;
        var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        root.classList.add('theme-switching');
        var transition = document.startViewTransition(function () { applyTheme(next); });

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

    // ---------- Digitação no Início ----------
    // Digita as partes marcadas com data-type, uma depois da outra, e para no fim
    // com o cursor piscando. Leitores de tela recebem o texto inteiro desde o começo.
    var typer = (function () {
        var title = document.getElementById('hero_title');
        var role = document.getElementById('hero_role');
        var parts = Array.prototype.slice.call(document.querySelectorAll('#cta [data-type]'));
        var caret = document.createElement('span');
        caret.className = 'caret';
        caret.setAttribute('aria-hidden', 'true');

        var timer = null;
        var running = false;
        var texts = [];

        // Pausa (ms) depois de cada parte: depois do "Olá!" vem uma pausa curta no meio.
        var SPEED = 45;
        var PAUSE_AFTER = [350, 500, 150, 0];

        function lockHeight() {
            [title, role].forEach(function (el) { el.style.minHeight = ''; });
            [title, role].forEach(function (el) { el.style.minHeight = el.offsetHeight + 'px'; });
        }

        function finish() {
            if (!running) return;
            clearTimeout(timer);
            parts.forEach(function (el, i) { el.textContent = texts[i]; });
            role.appendChild(caret); // no fim, o cursor fica piscando depois do <PMO />
            [title, role].forEach(function (el) {
                el.style.minHeight = '';
                el.removeAttribute('aria-label');
                el.querySelectorAll('[data-type]').forEach(function (p) { p.removeAttribute('aria-hidden'); });
            });
            running = false;
        }

        function start() {
            if (reduceMotion || !parts.length) return;

            texts = parts.map(function (el) { return el.textContent; });
            lockHeight();
            title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());
            role.setAttribute('aria-label', role.textContent.replace(/\s+/g, ' ').trim());
            var nodes = parts.map(function (el) {
                el.setAttribute('aria-hidden', 'true');
                el.textContent = '';
                var node = document.createTextNode('');
                el.appendChild(node);
                return node;
            });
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
                    // "Olá!" ganha uma pausa antes de seguir, como no oooo.so
                    var delay = (part === 0 && text.charAt(pos - 1) === '!') ? 400 : SPEED;
                    timer = setTimeout(step, delay);
                    return;
                }
                var pause = PAUSE_AFTER[part] || 0;
                part += 1;
                pos = 0;
                if (part >= parts.length) {
                    finish();
                    return;
                }
                parts[part].appendChild(caret);
                timer = setTimeout(step, pause);
            }

            timer = setTimeout(step, 300);
        }

        // Mudou a largura da tela no meio da digitação: mostra tudo de uma vez.
        // (No celular a barra de endereço muda só a altura ao rolar; isso é ignorado.)
        var lastWidth = window.innerWidth;
        window.addEventListener('resize', function () {
            if (window.innerWidth !== lastWidth) finish();
            lastWidth = window.innerWidth;
        });

        return { start: start, finish: finish };
    })();

    // ---------- Idioma (PT / EN) ----------
    var langBtn = document.getElementById('lang_btn');
    var dict = (window.KEVDEV_I18N && window.KEVDEV_I18N.en) || {};
    var textNodes = document.querySelectorAll('[data-i18n]');
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');

    // Guarda o português que está no HTML.
    textNodes.forEach(function (el) { el.setAttribute('data-pt', el.textContent); });
    htmlNodes.forEach(function (el) { el.setAttribute('data-pt', el.innerHTML); });

    var cvButton = document.getElementById('cv_button');
    var cv = {
        pt: { href: 'src/files/keven-silva-cv.pdf', name: 'Keven-Silva-CV.pdf' },
        en: { href: 'src/files/keven-silva-resume-en.pdf', name: 'Keven-Silva-Resume.pdf' }
    };

    function applyLang(lang) {
        var en = lang === 'en';

        // Trocar de idioma no meio da digitação mostra o texto inteiro.
        typer.finish();

        textNodes.forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            el.textContent = en && dict[key] ? dict[key] : el.getAttribute('data-pt');
        });
        htmlNodes.forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            el.innerHTML = en && dict[key] ? dict[key] : el.getAttribute('data-pt');
        });

        root.lang = en ? 'en' : 'pt-BR';
        if (en) root.setAttribute('data-lang', 'en'); else root.removeAttribute('data-lang');

        // O botão mostra o idioma que está na tela; o clique troca para o outro.
        langBtn.textContent = en ? 'EN' : 'PT';
        langBtn.setAttribute('aria-label', en ? 'Language: English. Switch to Portuguese' : 'Idioma: português. Mudar para inglês');
        langBtn.setAttribute('title', en ? 'Language: English (click for Português)' : 'Idioma: português (clique para English)');

        var file = en ? cv.en : cv.pt;
        cvButton.setAttribute('href', file.href);
        cvButton.setAttribute('download', file.name);

        document.querySelectorAll('.copy-btn').forEach(function (btn) {
            var label = en ? 'Copy email' : 'Copiar e-mail';
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
        });

        readMoreButtons.forEach(paintReadMore);
        paintThemeButton();
    }

    langBtn.addEventListener('click', function () {
        var next = isEnglish() ? 'pt' : 'en';
        store('kevdev-lang', next);
        applyLang(next);
    });

    applyLang(isEnglish() ? 'en' : 'pt');
    typer.start();
});
