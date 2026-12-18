import { useLang } from '../i18n/LangContext.jsx';
import { TechOrbit } from './TechOrbit.jsx';
import { CharacterEyes } from './CharacterEyes.jsx';

// Personagem do Início (ilustração atual), flutuando, de olho no ponteiro, com as tecnologias em órbita à volta dele
// (passam por trás e pela frente). Só aparece em telas largas; no celular as tecnologias viram grade.
export function Character() {
    const { t } = useLang();

    return (
        <div id="banner">
            <div className="stage">
                <div className="float">
                    {/* Sem data-cursor="block" (pedido de 18/12/2026): o cursor do iPad envolvia a caixa
                        inteira do personagem e atrapalhava os ícones da órbita que passam por cima dele. */}
                    <div className="character">
                        <img src="src/images/young-mystic.webp" alt={t('character_alt')} width="900" height="900" />
                        <CharacterEyes />
                    </div>
                </div>
                <TechOrbit />
            </div>
            <div className="shape" />
        </div>
    );
}
