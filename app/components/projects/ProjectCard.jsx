import { useLang } from '../../i18n/LangContext.jsx';
import { categories } from '../../data/projects.js';
import { ProjectCover } from './ProjectCover.jsx';
import { Metric } from './Metric.jsx';

// Card resumido: capa, título, problema e resultado. Solução, fluxo e tecnologias ficam na
// janela de detalhes (clique no card ou em "Ver detalhes").
export function ProjectCard({ project, onOpen }) {
    const { t, pick } = useLang();
    const category = categories.find((c) => c.id === project.category);

    function onCardClick(event) {
        if (event.target.closest('a, button')) return;
        onOpen(project);
    }

    return (
        <article className="dish" onClick={onCardClick}>
            <div className="dish-heart" aria-hidden="true"><i className={`fa-solid ${category.icon}`} /></div>
            {project.here && <div className="dish-here">{t('here')}</div>}
            <ProjectCover project={project} />
            <h3 className="dish-title">{pick(project.title)}</h3>
            {project.metric && <Metric metric={project.metric} />}
            <div className="dish-description">
                <p><strong>{t('lbl_problem')}</strong>{pick(project.problem)}</p>
                <p><strong>{t('lbl_result')}</strong>{pick(project.result)}</p>
            </div>
            <button type="button" className="read-more" aria-haspopup="dialog" onClick={() => onOpen(project)}>
                {t('details')}
                <i className="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true" />
            </button>
        </article>
    );
}
