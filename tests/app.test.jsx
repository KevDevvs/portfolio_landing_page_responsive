import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { LazyMotion, domAnimation } from 'motion/react';
import { LangProvider } from '../app/i18n/LangContext.jsx';
import { ThemeProvider } from '../app/theme/ThemeContext.jsx';
import { App } from '../app/App.jsx';
import { Metric } from '../app/components/projects/Metric.jsx';

function renderWithProviders(ui) {
    return render(
        <LangProvider>
            <ThemeProvider>
                <LazyMotion features={domAnimation} strict>{ui}</LazyMotion>
            </ThemeProvider>
        </LangProvider>
    );
}

const root = document.documentElement;

describe('site', () => {
    it('abre em português com o nome para leitores de tela', () => {
        renderWithProviders(<App />);
        expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Olá! Meu nome é Keven Silva');
        expect(screen.getByRole('button', { name: /Idioma: português/ }).textContent).toBe('PT');
        expect(screen.getByText('Fullstack developer').tagName).toBe('CODE');
    });

    it('a digitação termina com o nome completo', () => {
        vi.useFakeTimers();
        renderWithProviders(<App />);
        const name = document.querySelector('.name-text');
        expect(name.querySelector('.ghost')).not.toBeNull();
        act(() => { vi.advanceTimersByTime(5000); });
        expect(name.querySelector('.ghost')).toBeNull();
        expect(name.textContent).toBe('Keven Silva');
        expect(document.getElementById('cta').classList.contains('typing')).toBe(false);
        vi.useRealTimers();
    });

    it('troca para inglês e volta, com o CV certo', () => {
        renderWithProviders(<App />);
        fireEvent.click(screen.getByRole('button', { name: /Idioma: português/ }));
        expect(root.lang).toBe('en');
        expect(localStorage.getItem('kevdev-lang')).toBe('en');
        expect(screen.getByRole('button', { name: /Language: English/ }).textContent).toBe('EN');
        expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Hi! My name is');
        expect(screen.getByRole('link', { name: /Download resume/ }).getAttribute('href')).toBe('src/files/keven-silva-resume-en.pdf');

        fireEvent.click(screen.getByRole('button', { name: /Language: English/ }));
        expect(root.lang).toBe('pt-BR');
        expect(screen.getByRole('link', { name: /Baixar CV/ }).getAttribute('href')).toBe('src/files/keven-silva-cv.pdf');
    });

    it('troca o tema pelo botão e pela lâmpada', () => {
        root.setAttribute('data-theme', 'light');
        renderWithProviders(<App />);
        fireEvent.click(screen.getByRole('button', { name: 'Modo escuro' }));
        expect(root.getAttribute('data-theme')).toBe('dark');
        expect(localStorage.getItem('kevdev-theme')).toBe('dark');

        const lamp = screen.getByRole('button', { name: /Apagar a lâmpada/ });
        expect(lamp.classList.contains('on')).toBe(true);
        fireEvent.click(lamp);
        expect(root.getAttribute('data-theme')).toBe('light');
        expect(screen.getByRole('button', { name: /Acender a lâmpada/ }).classList.contains('on')).toBe(false);
    });

    it('as abas trocam os projetos (clique e setas do teclado)', () => {
        renderWithProviders(<App />);
        const tablist = screen.getByRole('tablist');
        const tabs = within(tablist).getAllByRole('tab');
        expect(tabs[0].getAttribute('aria-selected')).toBe('true');
        expect(screen.getByText('Verificação de Conformidade de Documentos')).toBeTruthy();

        fireEvent.click(tabs[1]);
        expect(screen.getByText('Notion Widgets')).toBeTruthy();
        expect(screen.queryByText('Verificação de Conformidade de Documentos')).toBeNull();

        fireEvent.keyDown(tabs[1], { key: 'ArrowRight' });
        expect(within(tablist).getAllByRole('tab')[2].getAttribute('aria-selected')).toBe('true');
        expect(screen.getByText('Chatbot de Atendimento no WhatsApp')).toBeTruthy();
    });

    it('a janela de detalhes mostra solução, fluxo e tecnologias e fecha', () => {
        renderWithProviders(<App />);
        fireEvent.click(screen.getAllByRole('button', { name: 'Ver detalhes' })[0]);

        const dialog = document.querySelector('dialog.project-modal');
        expect(dialog.open).toBe(true);
        expect(root.classList.contains('modal-open')).toBe(true);
        const modal = within(dialog);
        expect(modal.getByRole('heading', { level: 2 }).textContent).toBe('Verificação de Conformidade de Documentos');
        expect(modal.getByText(/envia um relatório por e-mail apontando o que falta/)).toBeTruthy();
        expect(dialog.querySelectorAll('.flow-step').length).toBe(4);
        expect(modal.getByRole('button', { name: /Baixar diagrama/ })).toBeTruthy();
        expect(modal.getByAltText('Python')).toBeTruthy();

        fireEvent.click(modal.getByRole('button', { name: 'Fechar' }));
        expect(dialog.open).toBe(false);
        expect(root.classList.contains('modal-open')).toBe(false);
    });

    it('o card do próprio site mostra "Você está aqui!" e o link do GitHub na janela', () => {
        renderWithProviders(<App />);
        fireEvent.click(screen.getByRole('tab', { name: /Sistemas e Sites/ }));
        expect(screen.getByText('Você está aqui!')).toBeTruthy();
        const card = screen.getByText('Portfólio - KevDev').closest('article');
        fireEvent.click(card);
        const dialog = document.querySelector('dialog.project-modal');
        expect(within(dialog).getByRole('link', { name: /Ver no GitHub/ }).getAttribute('href'))
            .toBe('https://github.com/KevDevvs/portfolio_landing_page_responsive');
    });

    it('o menu do celular abre e fecha no Esc', () => {
        renderWithProviders(<App />);
        const button = screen.getByRole('button', { name: 'Menu' });
        fireEvent.click(button);
        expect(button.getAttribute('aria-expanded')).toBe('true');
        expect(root.classList.contains('menu-open')).toBe(true);
        fireEvent.keyDown(document, { key: 'Escape' });
        expect(button.getAttribute('aria-expanded')).toBe('false');
        expect(root.classList.contains('menu-open')).toBe(false);
    });

    it('a órbita tem as tecnologias com descrição', () => {
        renderWithProviders(<App />);
        const orbit = screen.getByRole('group', { name: /Tecnologias que uso/ });
        const python = within(orbit).getByRole('button', { name: 'Python' });
        fireEvent.mouseEnter(python);
        expect(python.classList.contains('on')).toBe(true);
        expect(orbit.classList.contains('paused')).toBe(true);
        const tip = document.getElementById(python.getAttribute('aria-describedby'));
        expect(tip.hidden).toBe(false);
        expect(tip.textContent).toContain('RPA');
        fireEvent.mouseLeave(python);
        expect(orbit.classList.contains('paused')).toBe(false);
    });

    it('o telefone não aparece escrito na página', () => {
        renderWithProviders(<App />);
        expect(document.body.textContent).not.toMatch(/\d{4,5}[-\s]?\d{4}/);
    });
});

describe('Metric', () => {
    it('com "reduzir movimento" mostra o número final', () => {
        root.classList.add('reduce-motion');
        renderWithProviders(<Metric metric={{ value: 1200, suffix: { pt: ' h', en: ' h' }, label: { pt: 'horas por ano', en: 'hours a year' } }} />);
        expect(document.querySelector('.metric-value').textContent).toBe('1.200 h');
        expect(screen.getByText('1.200 h horas por ano')).toBeTruthy();
    });
});
