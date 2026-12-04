# KevDev: portfólio de Keven Silva

Site: https://kevdevvs.github.io/portfolio_landing_page_responsive/

Portfólio em **React + Vite**, com versão em português e inglês e modo claro/escuro.

## O que tem

- Início com digitação, cursor no estilo do iPad ([ipad-cursor](https://github.com/CatsJuice/ipad-cursor)), personagem flutuando com as tecnologias em órbita e uma lâmpada que troca o tema.
- Projetos por categoria em carrossel ([Embla](https://www.embla-carousel.com/)), com janela de detalhes, fluxo do processo e download do diagrama em SVG.
- Animações ao rolar com [Motion](https://motion.dev/), respeitando "reduzir movimento" do sistema.
- Neon nos títulos e destaques no modo escuro.

## Rodar

```bash
npm install
npm run dev      # servidor local com recarga
npm test         # testes (Vitest + Testing Library)
npm run build    # gera dist/ (também abre direto do disco: dist/index.html)
```

`?motion=1` no fim do endereço liga as animações mesmo com "reduzir movimento" ativo no sistema.

## Estrutura

```
app/
  components/   Header, Hero, Character (personagem, Lamp, TechOrbit), projects/, About, Footer, ScrollHint
  data/         projects.js (projetos em PT e EN) e techs.js
  i18n/         textos da interface e idioma
  theme/        modo claro/escuro
  hooks/        digitação, cursor, rolagem
  styles/
public/src/     imagens e CVs (mesmos endereços da versão anterior)
tests/
```

Publicação: GitHub Actions (`.github/workflows/deploy.yml`) a cada push na `main`.
