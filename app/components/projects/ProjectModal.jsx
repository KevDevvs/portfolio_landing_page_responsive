import { useEffect, useRef } from 'react';
import { useLang } from '../../i18n/LangContext.jsx';
import { categories } from '../../data/projects.js';
import { techs } from '../../data/techs.js';
import { root } from '../../lib/prefs.js';
import { ProjectCover } from './ProjectCover.jsx';
import { Metric } from './Metric.jsx';
import { FlowDiagram } from './FlowDiagram.jsx';

// Janela de detalhes do projeto (<dialog> nativo): fecha no X, no Esc ou clicando fora.
// O foco volta para o botão que abriu.
export function ProjectModal({ project, onClose }) {
    const { t, pick } = useLang();
    const dialog = useRef(null);

    useEffect(() => {
        const el = dialog.current;
        if (!el) return;
        if (project && !el.open) {
            el.showModal();
            root.classList.add('modal-open');
            el.scrollTop = 0;
        } else if (!project && el.open) {
            el.close();
        }
    }, [project]);

    useEffect(() => {
        const el = dialog.current;
        function handleClose() {
            root.classList.remove('modal-open');
            onClose();
        }
        el.addEventListener('close', handleClose);
        return () => el.removeEventListener('close', handleClose);
    }, [onClose]);

    function onDialogClick(event) {
        if (event.target === dialog.current) dialog.current.close();
    }

    const category = project && categories.find((c) => c.id === project.category);
    const title = project ? pick(project.title) : '';

    return (
        <dialog ref={dialog} className="project-modal" aria-labelledby="modal_title" onClick={onDialogClick}>
            {project && (
                <div className="modal-body">
                    <div className="modal-head">
                        <p className="modal-category">
                            <i className={`fa-solid ${category.icon}`} aria-hidden="true" /> {t(`tab_${category.id}`)}
                        </p>
                        <h2 id="modal_title" className="modal-title neon">{title}</h2>
                        <button type="button" className="modal-close" onClick={() => dialog.current.close()}
                                aria-label={t('close')} title={t('close')}>
                            <i className="fa-solid fa-xmark" aria-hidden="true" />
                        </button>
                    </div>

                    <ProjectCover project={project} large />
                    {project.metric && <Metric metric={project.metric} />}

                    <div className="modal-sections">
                        <section>
                            <h3>{t('lbl_problem')}</h3>
                            <p>{pick(project.problem)}</p>
                        </section>
                        <section>
                            <h3>{t('lbl_solution')}</h3>
                            <p>{pick(project.solution)}</p>
                        </section>
                        <section>
                            <h3>{t('lbl_result')}</h3>
                            <p>{pick(project.result)}</p>
                        </section>
                    </div>

                    {project.steps && <FlowDiagram steps={pick(project.steps)} title={title} slug={project.id} />}

                    <section className="modal-techs">
                        <h3>{t('lbl_tech')}</h3>
                        {project.techs.length > 0 && (
                            <div className="dish-tecs">
                                {project.techs.map((id) => (
                                    <img key={id} src={techs[id].icon} alt={techs[id].name} title={techs[id].name} width="36" height="36" />
                                ))}
                            </div>
                        )}
                        <p className="dish-tecs-text">{pick(project.techText)}</p>
                    </section>

                    {project.links && (
                        <section className="modal-links">
                            <h3>{t('lbl_links')}</h3>
                            {project.links.map((link) => (
                                <a key={link.href} className="dish-link" href={link.href} target="_blank" rel="noopener">
                                    <i className="fa-brands fa-github" aria-hidden="true" /> {pick(link.label)}
                                </a>
                            ))}
                        </section>
                    )}
                </div>
            )}
        </dialog>
    );
}
