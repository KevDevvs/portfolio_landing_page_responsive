document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;

    function store(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
    }

    // ---------- Menu mobile ----------
    var mobileBtn = document.getElementById('mobile_btn');
    var mobileMenu = document.getElementById('mobile_menu');

    mobileBtn.addEventListener('click', function () {
        mobileMenu.classList.toggle('active');
        var icon = mobileBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-x');
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            mobileMenu.classList.remove('active');
            var icon = mobileBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-x');
        });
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
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    var themeBtn = document.getElementById('theme_btn');

    function paintThemeButton() {
        var dark = root.getAttribute('data-theme') === 'dark';
        themeBtn.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        var en = root.getAttribute('data-lang') === 'en';
        var label = dark ? (en ? 'Light mode' : 'Modo claro') : (en ? 'Dark mode' : 'Modo escuro');
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
    }

    themeBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        store('kevdev-theme', next);
        paintThemeButton();
    });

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

        paintThemeButton();
    }

    langBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-lang') === 'en' ? 'pt' : 'en';
        store('kevdev-lang', next);
        applyLang(next);
    });

    applyLang(root.getAttribute('data-lang') === 'en' ? 'en' : 'pt');
});
