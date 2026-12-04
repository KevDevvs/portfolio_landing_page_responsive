import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';

export const EMAIL = 'keven_alves@hotmail.com';

// Telefone não aparece escrito no site: o WhatsApp fica só no link.
const SOCIAL = [
    { href: 'https://www.linkedin.com/in/silvakeven/', label: 'LinkedIn', icon: 'fa-linkedin' },
    { href: 'https://github.com/KevDevvs', label: 'GitHub', icon: 'fa-github' },
    { href: 'https://wa.me/5511954217969', label: 'WhatsApp', icon: 'fa-whatsapp' }
];

export function SocialLinks() {
    return (
        <div className="social-media-buttons">
            {SOCIAL.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener" data-cursor="block" aria-label={item.label}>
                    <i className={`fa-brands ${item.icon}`} />
                </a>
            ))}
        </div>
    );
}

// E-mail com botão de copiar (o ícone vira ✓ por 1,5 s).
export function EmailButton() {
    const { t } = useLang();
    const [copied, setCopied] = useState(false);
    const timer = useRef(0);

    useEffect(() => () => clearTimeout(timer.current), []);

    function copy() {
        if (!navigator.clipboard || !navigator.clipboard.writeText) return;
        navigator.clipboard.writeText(EMAIL).then(() => {
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 1500);
        }, () => {});
    }

    return (
        <div className="contact-button" data-cursor="block">
            <a href={`mailto:${EMAIL}`} className="contact-link">
                <span className="contact-icon"><i className="fa-solid fa-envelope" /></span>
                <span className="contact-text">{EMAIL}</span>
            </a>
            <button type="button" className={copied ? 'copy-btn copied' : 'copy-btn'} onClick={copy}
                    aria-label={t('copy_email')} title={t('copy_email')}>
                <i className={copied ? 'fa-solid fa-check' : 'fa-solid fa-copy'} />
            </button>
            <span className="sr-only" role="status">{copied ? t('copied') : ''}</span>
        </div>
    );
}
