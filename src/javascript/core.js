// Núcleo compartilhado pelos módulos do site (window.KevDev).
//
// Os módulos são scripts comuns (não "type=module") para o site abrir também direto do disco
// (file://), onde o navegador bloqueia módulos ES. Cada arquivo cuida de uma parte da página
// e conversa com os outros por eventos:
//   KevDev.on('langchange', fn)      depois de trocar o idioma
//   KevDev.on('beforelangchange', fn) antes de trocar (ex.: terminar a digitação)
// A ordem de carregamento está no fim do index.html; main.js dá a partida.
(function () {
    var root = document.documentElement;
    var dict = (window.KEVDEV_I18N && window.KEVDEV_I18N.en) || {};

    function isEnglish() {
        return root.getAttribute('data-lang') === 'en';
    }

    window.KevDev = {
        root: root,
        dict: dict,

        // "Reduzir movimento" do sistema (no Windows: animações desligadas).
        reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,

        // Mouse ou trackpad (no celular é false).
        finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,

        isEnglish: isEnglish,

        // Texto no idioma da tela: o inglês do dicionário ou o português informado.
        t: function (key, pt) {
            return isEnglish() && dict[key] ? dict[key] : pt;
        },

        store: function (key, value) {
            try { localStorage.setItem(key, value); } catch (e) { /* armazenamento indisponível */ }
        },

        on: function (name, fn) {
            document.addEventListener('kevdev:' + name, function (event) { fn(event.detail || {}); });
        },

        emit: function (name, detail) {
            document.dispatchEvent(new CustomEvent('kevdev:' + name, { detail: detail || {} }));
        }
    };
})();
