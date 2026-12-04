import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { strings } from './strings.js';
import { root, store } from '../lib/prefs.js';

// Idioma (PT / EN). t('chave', {n: 1}) devolve o texto da interface; pick({pt, en}) escolhe
// o idioma de um texto dos dados (projetos, tecnologias).
const LangContext = createContext(null);

export function LangProvider({ children }) {
    const [lang, setLang] = useState(() => (root.getAttribute('data-lang') === 'en' ? 'en' : 'pt'));

    useEffect(() => {
        root.lang = lang === 'en' ? 'en' : 'pt-BR';
        if (lang === 'en') root.setAttribute('data-lang', 'en');
        else root.removeAttribute('data-lang');
    }, [lang]);

    const toggleLang = useCallback(() => {
        const next = lang === 'en' ? 'pt' : 'en';
        store('kevdev-lang', next);
        setLang(next);
    }, [lang]);

    const t = useCallback((key, vars) => {
        const entry = strings[key];
        let text = entry ? (entry[lang] ?? entry.pt) : key;
        if (vars) {
            Object.keys(vars).forEach((name) => {
                text = text.replace(`{${name}}`, vars[name]);
            });
        }
        return text;
    }, [lang]);

    const pick = useCallback((value) => {
        if (value == null || typeof value === 'string') return value;
        return value[lang] ?? value.pt;
    }, [lang]);

    const value = useMemo(() => ({ lang, toggleLang, t, pick }), [lang, toggleLang, t, pick]);
    return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
    return useContext(LangContext);
}
