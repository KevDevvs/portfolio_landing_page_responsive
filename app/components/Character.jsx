import { useLang } from '../i18n/LangContext.jsx';
import { Lamp } from './Lamp.jsx';
import { TechOrbit } from './TechOrbit.jsx';

// Personagem do Início (ilustração atual), flutuando, com a lâmpada sobre a cabeça e as
// tecnologias em órbita. Só aparece em telas largas; no celular as tecnologias viram grade.
//
// Camadas: personagem → órbita → lâmpada. A lâmpada fica numa camada própria por cima dos ícones
// (senão eles passariam na frente dela), com a mesma flutuação do personagem, em sincronia.
export function Character() {
    const { t } = useLang();

    return (
        <div id="banner">
            <div className="stage">
                <div className="float">
                    <img src="src/images/young-mystic.webp" alt={t('character_alt')} width="900" height="900"
                         data-cursor="block" data-cursor-style="radius: 32px" />
                </div>
                <TechOrbit />
                <div className="float float-top">
                    <Lamp />
                </div>
            </div>
            <div className="shape" />
        </div>
    );
}
