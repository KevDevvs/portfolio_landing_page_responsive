import { useEffect, useRef } from 'react';
import { useLang } from '../i18n/LangContext.jsx';
import { useTyper } from '../hooks/useTyper.js';
import { Reveal } from './Reveal.jsx';
import { EmailButton, SocialLinks } from './ContactLinks.jsx';
import { Character } from './Character.jsx';
import { TechGrid } from './TechOrbit.jsx';

const NAME = 'Keven Silva.';

// "Fullstack developer" como trecho de código: <Fullstack developer /> (os sinais vêm do CSS).
function Code({ children }) {
    return <code className="code-chip neon-chip" data-cursor="block">{children}</code>;
}

// "PMO e gestão de produto": um bloco só que, ao passar o mouse, se divide em dois blocos de
// fluxograma ligados por uma seta (no celular, assim que a digitação termina).
function Flow({ a, e, b }) {
    return (
        <span className="flow" data-cursor="block">
            <span className="flow-node">{a}</span>
            <span className="flow-e">{e}</span>
            <span className="flow-arrow" aria-hidden="true" />
            <span className="flow-node">{b}</span>
        </span>
    );
}

const INTRO = {
    pt: (
        <>
            Atuo como <Code>Fullstack developer</Code>, transformando processos manuais em automações e sistemas.
            {' '}Também com <Flow a="PMO" e=" e " b="gestão de produto" />, da descoberta do problema e mapeamento à entrega da solução.
        </>
    ),
    en: (
        <>
            I work as a <Code>Fullstack developer</Code>, turning manual processes into automations and systems.
            {' '}I also work with <Flow a="PMO" e=" and " b="product management" />, from problem discovery and mapping to solution delivery.
        </>
    )
};

// Pedaço digitado: as letras que faltam ficam reservadas (invisíveis), então nada pula na tela.
function Typed({ text, count, caret }) {
    return (
        <>
            {text.slice(0, count)}
            {caret && <span className="caret" aria-hidden="true" />}
            {count < text.length && <span className="ghost">{text.slice(count)}</span>}
        </>
    );
}

export function Hero() {
    const { lang, t } = useLang();
    const hello = t('hero_hello');
    const { counts, caretPart, done, finish } = useTyper([hello, NAME]);

    // Trocar de idioma ou a largura da tela no meio mostra o texto pronto.
    const firstLang = useRef(lang);
    useEffect(() => {
        if (lang !== firstLang.current) finish();
    }, [lang, finish]);

    useEffect(() => {
        let lastWidth = window.innerWidth;
        function onResize() {
            if (window.innerWidth !== lastWidth) finish();
            lastWidth = window.innerWidth;
        }
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [finish]);

    return (
        <section id="home">
            <Character />

            <Reveal from="right" id="cta" className={done ? undefined : 'typing'}>
                <h1 className="title" id="hero_title">
                    <span className="sr-only">{`${hello} ${NAME}`}</span>
                    <span className="hello" aria-hidden="true">
                        <Typed text={hello} count={counts[0]} caret={caretPart === 0} />
                    </span>
                    <span className="name" aria-hidden="true">
                        <span className="name-text" data-cursor="block">
                            <Typed text={NAME} count={counts[1]} caret={caretPart === 1} />
                        </span>
                    </span>
                </h1>

                <p className="description">
                    {INTRO[lang]}
                    <br /><br />
                    {t('hero_p2')}
                </p>

                <div id="cta_buttons">
                    <EmailButton />
                </div>

                <SocialLinks />
                <TechGrid />
            </Reveal>
        </section>
    );
}
