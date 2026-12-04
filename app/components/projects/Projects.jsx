import { useCallback, useRef, useState } from 'react';
import { useLang } from '../../i18n/LangContext.jsx';
import { categories, projects } from '../../data/projects.js';
import { Reveal } from '../Reveal.jsx';
import { ProjectCarousel } from './ProjectCarousel.jsx';
import { ProjectModal } from './ProjectModal.jsx';

// Projetos por tipo (abas só com ícone; o nome aparece na ativa e no hover), cada aba com um
// carrossel de cards; "Ver detalhes" abre a janela do projeto.
export function Projects() {
    const { t } = useLang();
    const [tab, setTab] = useState(categories[0].id);
    const [open, setOpen] = useState(null);
    const tabRefs = useRef({});

    const list = projects.filter((p) => p.category === tab);
    const closeModal = useCallback(() => setOpen(null), []);

    // Setas do teclado trocam de aba (padrão de abas acessíveis).
    function onTabKey(event, index) {
        const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        const next = categories[(index + step + categories.length) % categories.length].id;
        setTab(next);
        tabRefs.current[next] && tabRefs.current[next].focus();
    }

    return (
        <section id="projects">
            <Reveal from="up" className="section-head">
                <h2 className="section-title neon">{t('projects_title')}</h2>
                <h3 className="section-subtitle">{t('projects_subtitle')}</h3>
            </Reveal>

            <Reveal from="left" id="container">
                <div className="tab-buttons" role="tablist">
                    {categories.map((cat, i) => (
                        <button key={cat.id} ref={(el) => { tabRefs.current[cat.id] = el; }} data-cursor="block"
                                className={tab === cat.id ? 'tab-btn active' : 'tab-btn'} type="button" role="tab"
                                id={`tab-${cat.id}`} aria-selected={tab === cat.id} aria-controls={`panel-${cat.id}`}
                                tabIndex={tab === cat.id ? 0 : -1}
                                onClick={() => setTab(cat.id)} onKeyDown={(e) => onTabKey(e, i)}>
                            <i className={`fa-solid ${cat.icon}`} aria-hidden="true" />
                            <span>{t(`tab_${cat.id}`)}</span>
                        </button>
                    ))}
                </div>

                <div className="tab-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
                    <ProjectCarousel key={tab} items={list} label={t('carousel', { tab: t(`tab_${tab}`) })} onOpen={setOpen} />
                </div>
            </Reveal>

            <ProjectModal project={open} onClose={closeModal} />
        </section>
    );
}
