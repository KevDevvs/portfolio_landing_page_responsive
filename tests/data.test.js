import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { categories, projects } from '../app/data/projects.js';
import { orbitTechs, techs } from '../app/data/techs.js';
import { cvFiles, strings } from '../app/i18n/strings.js';

const publicFile = (path) => resolve(__dirname, '../public', path);
const both = (value) => value && typeof value.pt === 'string' && value.pt.trim() && typeof value.en === 'string' && value.en.trim();

describe('projetos', () => {
    it('têm id único e categoria válida', () => {
        const ids = projects.map((p) => p.id);
        expect(new Set(ids).size).toBe(ids.length);
        const valid = categories.map((c) => c.id);
        projects.forEach((p) => expect(valid).toContain(p.category));
    });

    it('têm todos os textos em PT e EN', () => {
        projects.forEach((p) => {
            ['title', 'problem', 'solution', 'result'].forEach((field) => {
                expect(both(p[field]), `${p.id}.${field}`).toBeTruthy();
            });
            if (typeof p.techText !== 'string') expect(both(p.techText), `${p.id}.techText`).toBeTruthy();
        });
    });

    it('têm capa: imagem que existe ou ícone', () => {
        projects.forEach((p) => {
            if (p.image) expect(existsSync(publicFile(p.image)), p.image).toBe(true);
            else expect(p.coverIcon, p.id).toMatch(/^fa-/);
        });
    });

    it('usam só tecnologias cadastradas', () => {
        projects.forEach((p) => p.techs.forEach((id) => expect(techs[id], `${p.id}: ${id}`).toBeTruthy()));
    });

    it('têm o fluxo com as mesmas etapas em PT e EN', () => {
        projects.filter((p) => p.steps).forEach((p) => {
            expect(p.steps.pt.length, p.id).toBeGreaterThanOrEqual(3);
            expect(p.steps.en.length, p.id).toBe(p.steps.pt.length);
        });
    });

    it('não mostram número de telefone escrito', () => {
        const text = JSON.stringify(projects);
        expect(text).not.toMatch(/\d{4,5}[-\s]?\d{4}/);
    });

    it('cada aba tem pelo menos um projeto', () => {
        categories.forEach((c) => expect(projects.some((p) => p.category === c.id), c.id).toBe(true));
    });
});

describe('tecnologias da órbita', () => {
    it('têm ícone e descrição em PT e EN', () => {
        orbitTechs.forEach((id) => {
            expect(techs[id].icon, id).toMatch(/devicon@2\.18\.0/);
            expect(both(techs[id].desc), id).toBeTruthy();
        });
    });
});

describe('textos da interface', () => {
    it('todas as chaves têm PT e EN', () => {
        Object.entries(strings).forEach(([key, value]) => expect(both(value), key).toBeTruthy());
    });

    it('os CVs em PT e EN existem', () => {
        Object.values(cvFiles).forEach((file) => expect(existsSync(publicFile(file.href)), file.href).toBe(true));
    });
});
