import { m } from 'motion/react';
import { useLang } from '../../i18n/LangContext.jsx';
import { reduceMotion } from '../../lib/prefs.js';
import { buildFlowSvg, downloadSvg } from '../../lib/flowSvg.js';

// Fluxo do processo na janela de detalhes: início e fim arredondados, etapas em caixas
// (o mesmo desenho do "PMO → gestão de produto" do Início). O botão baixa o diagrama em SVG.
export function FlowDiagram({ steps, title, slug }) {
    const { t } = useLang();
    const still = reduceMotion();

    function download() {
        downloadSvg(buildFlowSvg(steps, title), `${t('flow_file')}-${slug}.svg`);
    }

    return (
        <section className="modal-flow">
            <h3>{t('flow_title')}</h3>
            <ol className="flow-diagram">
                {steps.map((step, i) => {
                    const terminal = i === 0 || i === steps.length - 1;
                    return (
                        <m.li key={`${slug}-${i}`} className={terminal ? 'flow-step terminal' : 'flow-step'}
                                   initial={still ? false : { opacity: 0, y: -10 }}
                                   animate={{ opacity: 1, y: 0 }}
                                   transition={{ duration: 0.3, delay: 0.15 + i * 0.12 }}>
                            {step}
                        </m.li>
                    );
                })}
            </ol>
            <button type="button" className="read-more" onClick={download}>
                <i className="fa-solid fa-download" aria-hidden="true" />
                {t('flow_download')}
            </button>
        </section>
    );
}
