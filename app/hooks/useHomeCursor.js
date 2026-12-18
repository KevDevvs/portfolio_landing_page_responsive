import { useEffect } from 'react';
import { disposeCursor, initCursor } from 'ipad-cursor';
import { finePointer, reduceMotion } from '../lib/prefs.js';

// Cursor no estilo do iPad, só no Início (biblioteca ipad-cursor, MIT, de CatsJuice:
// https://github.com/CatsJuice/ipad-cursor).
//
// - Liga quando o mouse está sobre a seção Início (ou sobre o topo enquanto o Início está na
//   tela) e desliga fora dela, devolvendo o cursor normal.
// - A bolinha vira barra sobre texto e "abraça" os elementos com data-cursor="block"
//   (nome, Fullstack developer, PMO → gestão de produto, ícones da órbita, botões). O personagem
//   saiu da lista em 18/12/2026: a caixa dele atrapalhava os ícones da órbita.
// - Só com mouse ou trackpad; no celular fica o toque normal.
// - Com "reduzir movimento" continua ligado, só sem "puxar" o elemento em direção ao cursor.
export function useHomeCursor() {
    useEffect(() => {
        if (!finePointer()) return undefined;

        const config = {
            enableAutoTextCursor: true,   // vira barra sobre qualquer texto
            enableAutoUpdateCursor: true, // acompanha o que o React troca na tela
            adsorptionStrength: reduceMotion() ? 0 : 6,
            blockStyle: { radius: 'auto' }
        };

        let active = false;
        let x = -1;
        let y = -1;
        let frame = 0;

        function insideHome() {
            if (x < 0) return false;
            const el = document.elementFromPoint(x, y);
            if (!el) return false;
            if (el.closest('#home')) return true;
            // O topo (logo, PT/EN, tema) conta enquanto o Início ainda aparece abaixo dele.
            const home = document.getElementById('home');
            const header = document.getElementById('site_header');
            if (el.closest('dialog')) return false;
            return !!el.closest('#site_header') && !!home && home.getBoundingClientRect().bottom > header.offsetHeight + 120;
        }

        function sync() {
            frame = 0;
            const want = insideHome();
            if (want && !active) {
                initCursor(config);
                active = true;
                // A biblioteca começa a ouvir o mouse agora: passa a posição atual para ela
                // (disparado no elemento sob o mouse, porque ela lê o alvo do evento).
                const target = document.elementFromPoint(x, y) || document.body;
                target.dispatchEvent(new MouseEvent('mousemove', { clientX: x, clientY: y, bubbles: true }));
            } else if (!want && active) {
                disposeCursor();
                active = false;
            }
        }

        function schedule() {
            if (!frame) frame = requestAnimationFrame(sync);
        }

        function onMove(event) {
            if (!event.isTrusted) return;
            x = event.clientX;
            y = event.clientY;
            schedule();
        }

        function onLeave() {
            x = -1;
            schedule();
        }

        window.addEventListener('mousemove', onMove, { passive: true });
        window.addEventListener('scroll', schedule, { passive: true });
        document.documentElement.addEventListener('mouseleave', onLeave);

        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('scroll', schedule);
            document.documentElement.removeEventListener('mouseleave', onLeave);
            if (frame) cancelAnimationFrame(frame);
            if (active) disposeCursor();
        };
    }, []);
}
