import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { m } from 'motion/react';
import { useLang } from '../../i18n/LangContext.jsx';
import { reduceMotion } from '../../lib/prefs.js';
import { ProjectCard } from './ProjectCard.jsx';

// Carrossel de cards (Embla): arrastar no celular, setas e bolinhas no computador.
// Dois cards por vez em telas largas, um no celular.
export function ProjectCarousel({ items, label, onOpen }) {
    const { t } = useLang();
    const [viewportRef, api] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });
    const [nav, setNav] = useState({ prev: false, next: false, selected: 0, snaps: [] });

    useEffect(() => {
        if (!api) return undefined;
        const update = () => setNav({
            prev: api.canScrollPrev(),
            next: api.canScrollNext(),
            selected: api.selectedScrollSnap(),
            snaps: api.scrollSnapList()
        });
        update();
        api.on('select', update).on('reInit', update);
        return () => {
            api.off('select', update);
            api.off('reInit', update);
        };
    }, [api]);

    const still = reduceMotion();
    const single = nav.snaps.length <= 1;

    return (
        <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
            <div className="carousel-viewport" ref={viewportRef}>
                <div className="carousel-container">
                    {items.map((project, i) => (
                        <div className="carousel-slide" key={project.id} role="group" aria-roledescription="slide"
                             aria-label={t('slide_of', { n: i + 1, total: items.length })}>
                            <m.div className="carousel-slide-inner"
                                        initial={still ? false : { opacity: 0, y: 28 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.45, delay: i * 0.08, ease: 'easeOut' }}>
                                <ProjectCard project={project} onOpen={onOpen} />
                            </m.div>
                        </div>
                    ))}
                </div>
            </div>

            {!single && (
                <div className="carousel-controls">
                    <button type="button" className="carousel-arrow" onClick={() => api && api.scrollPrev()}
                            disabled={!nav.prev} aria-label={t('prev')}>
                        <i className="fa-solid fa-chevron-left" aria-hidden="true" />
                    </button>
                    <div className="carousel-dots">
                        {nav.snaps.map((_, i) => (
                            <button key={i} type="button" className={i === nav.selected ? 'carousel-dot active' : 'carousel-dot'}
                                    aria-label={t('goto', { n: i + 1 })} aria-current={i === nav.selected ? 'true' : undefined}
                                    onClick={() => api && api.scrollTo(i)} />
                        ))}
                    </div>
                    <button type="button" className="carousel-arrow" onClick={() => api && api.scrollNext()}
                            disabled={!nav.next} aria-label={t('next')}>
                        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
                    </button>
                </div>
            )}
        </div>
    );
}
