import { useLang } from '../i18n/LangContext.jsx';
import { cvFiles } from '../i18n/strings.js';
import { Reveal } from './Reveal.jsx';

export function About() {
    const { lang, t } = useLang();
    const cv = cvFiles[lang];

    return (
        <section id="aboutme">
            <Reveal as="img" from="left" src="src/images/avatar.webp" id="aboutme_image" alt={t('about_photo')} width="600" height="600" />
            <div className="aboutme_content">
                <Reveal from="up" className="section-head">
                    <h2 className="section-title neon">{t('about_title')}</h2>
                    <h3 className="section-subtitle">{t('about_subtitle')}</h3>
                </Reveal>

                <div id="textofmes">
                    <Reveal from="right" className="textofme">
                        <img src="src/images/avatar.webp" className="textofme-avatar" alt="" width="600" height="600" />
                        <div className="textofme-content">
                            <p id="myname">
                                Keven Alves da Silva
                                <span aria-hidden="true">
                                    <i className="fa-solid fa-quote-left" />
                                    <i className="fa-solid fa-quote-right" />
                                </span>
                            </p>
                            <p>{t('about_p1')}</p>
                            <p>{t('about_p2')}</p>
                            <p>{t('about_p3')}</p>
                            <p>{t('about_p4')}</p>
                        </div>
                    </Reveal>

                    <a href={cv.href} download={cv.name} className="btn-default" id="cv_button" data-cursor="block">
                        <i className="fa-solid fa-file-lines" aria-hidden="true" />
                        <span>{t('cv_button')}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
