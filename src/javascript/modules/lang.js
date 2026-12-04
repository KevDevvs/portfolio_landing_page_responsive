// Idioma (PT / EN). O português fica no HTML; o inglês vem do i18n.js.
// Elementos com data-i18n trocam o texto; com data-i18n-html trocam o HTML (texto com marcação).
// O botão mostra o idioma que está na tela; o clique troca para o outro.
(function () {
    var K = window.KevDev;
    var root = K.root;
    var dict = K.dict;
    var button = document.getElementById('lang_btn');
    var cvButton = document.getElementById('cv_button');
    var textNodes = document.querySelectorAll('[data-i18n]');
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');

    var cv = {
        pt: { href: 'src/files/keven-silva-cv.pdf', name: 'Keven-Silva-CV.pdf' },
        en: { href: 'src/files/keven-silva-resume-en.pdf', name: 'Keven-Silva-Resume.pdf' }
    };

    // Guarda o português que está no HTML.
    textNodes.forEach(function (el) { el.setAttribute('data-pt', el.textContent); });
    htmlNodes.forEach(function (el) { el.setAttribute('data-pt', el.innerHTML); });

    function apply(lang) {
        var en = lang === 'en';
        K.emit('beforelangchange', { lang: lang });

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

        button.textContent = en ? 'EN' : 'PT';
        button.setAttribute('aria-label', en ? 'Language: English. Switch to Portuguese' : 'Idioma: português. Mudar para inglês');
        button.setAttribute('title', en ? 'Language: English (click for Português)' : 'Idioma: português (clique para English)');

        var file = en ? cv.en : cv.pt;
        cvButton.setAttribute('href', file.href);
        cvButton.setAttribute('download', file.name);

        K.emit('langchange', { lang: lang });
    }

    button.addEventListener('click', function () {
        var next = K.isEnglish() ? 'pt' : 'en';
        K.store('kevdev-lang', next);
        apply(next);
    });

    K.lang = {
        init: function () { apply(K.isEnglish() ? 'en' : 'pt'); }
    };
})();
