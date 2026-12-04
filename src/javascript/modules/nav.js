// Cabeçalho e rolagem: sombra no header ao rolar, item ativo do menu conforme a seção,
// entrada das seções ao aparecer na tela e ano do rodapé.
(function () {
    var K = window.KevDev;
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

    // Entrada das seções (com "reduzir movimento", já aparecem prontas).
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !K.reduceMotion) {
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

    document.getElementById('year').textContent = new Date().getFullYear();
})();
