import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { LangProvider } from './i18n/LangContext.jsx';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import { reduceMotion } from './lib/prefs.js';
import { App } from './App.jsx';

import './styles/base.css';
import './styles/header.css';
import './styles/home.css';
import './styles/character.css';
import './styles/projects.css';
import './styles/modal.css';
import './styles/about.css';
import './styles/footer.css';
import './styles/scroll-hint.css';
import './styles/neon.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <LangProvider>
            <ThemeProvider>
                {/* Motion no modo leve (componentes "m" + só os recursos de animação usados) */}
                <LazyMotion features={domAnimation} strict>
                    <MotionConfig reducedMotion={reduceMotion() ? 'always' : 'never'}>
                        <App />
                    </MotionConfig>
                </LazyMotion>
            </ThemeProvider>
        </LangProvider>
    </StrictMode>
);
