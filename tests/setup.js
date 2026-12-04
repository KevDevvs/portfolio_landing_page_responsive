import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// O jsdom não tem algumas APIs do navegador: versões mínimas para os testes.
afterEach(() => {
    cleanup();
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-lang');
    localStorage.clear();
});

if (!window.matchMedia) {
    window.matchMedia = (query) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener() {},
        removeEventListener() {},
        addListener() {},
        removeListener() {},
        dispatchEvent() { return false; }
    });
}

class FakeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
}

if (!window.IntersectionObserver) window.IntersectionObserver = FakeObserver;
if (!window.ResizeObserver) window.ResizeObserver = FakeObserver;

// <dialog>: o jsdom tem a propriedade "open", mas não showModal()/close().
if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() {
        this.open = true;
    };
    HTMLDialogElement.prototype.close = function close() {
        if (!this.open) return;
        this.open = false;
        this.dispatchEvent(new Event('close'));
    };
}
