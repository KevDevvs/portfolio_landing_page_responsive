import { useLang } from '../../i18n/LangContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import { reduceMotion } from '../../lib/prefs.js';

// Capa do projeto: vídeo curto em loop (quando houver a prévia gravada, com versão clara e
// escura), senão a imagem, senão um ícone sobre o degradê do site.
export function ProjectCover({ project, large = false }) {
    const { t } = useLang();
    const { theme } = useTheme();
    const className = large ? 'dish-media large' : 'dish-media';

    if (project.preview) {
        const src = theme === 'dark' && project.preview.dark ? project.preview.dark : project.preview.light;
        const still = reduceMotion();
        return (
            <video key={src} className={`${className} dish-image`} src={src} poster={project.image || undefined}
                   muted loop playsInline autoPlay={!still} controls={still} preload="metadata"
                   aria-label={t('preview_label')} />
        );
    }

    if (project.image) {
        return <img src={project.image} className={`${className} dish-image`} alt="" loading="lazy" />;
    }

    return (
        <div className={`${className} dish-cover`} aria-hidden="true">
            <i className={`fa-solid ${project.coverIcon || 'fa-code'}`} />
        </div>
    );
}
