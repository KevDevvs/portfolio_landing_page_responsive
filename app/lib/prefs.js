// Preferências lidas do navegador. O <head> do index.html já aplica tema, idioma e a classe
// "reduce-motion" antes de pintar; aqui só se lê o que ficou.

export const root = document.documentElement;

export function store(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        /* armazenamento indisponível (modo privado, file://) */
    }
}

// "Reduzir movimento" do sistema (no Windows: animações desligadas). ?motion=1 na URL ignora.
export function reduceMotion() {
    return root.classList.contains('reduce-motion');
}

// Mouse ou trackpad (no celular é false).
export function finePointer() {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
