// Abas de projetos (Automações / Sistemas e Sites / Integrações).
(function () {
    var tabs = document.querySelectorAll('.tab-btn');
    if (!tabs.length) return;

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
})();
