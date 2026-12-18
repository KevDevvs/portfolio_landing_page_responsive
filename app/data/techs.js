// Tecnologias: ícone (devicon com versão fixa) e, para as que giram em volta do personagem,
// uma descrição curta de onde são usadas (só o que aparece nos cards; sem nome de cliente).
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.18.0/icons/';
const icon = (name) => `${DEVICON}${name}/${name}-original.svg`;

export const techs = {
    python: {
        name: 'Python',
        icon: icon('python'),
        desc: {
            pt: 'RPA e automações: bots de RH, extração de documentos e integrações por API.',
            en: 'RPA and automations: HR bots, document extraction and API integrations.'
        }
    },
    java: {
        name: 'Java',
        icon: icon('java'),
        desc: {
            pt: 'Back-end com Spring Boot: APIs REST e banco PostgreSQL, num projeto pessoal em andamento.',
            en: 'Back-end with Spring Boot: REST APIs and a PostgreSQL database, in an ongoing personal project.'
        }
    },
    javascript: {
        name: 'JavaScript',
        icon: icon('javascript'),
        desc: {
            pt: 'Interfaces e widgets: este site, os Notion Widgets e o chatbot de atendimento.',
            en: 'Interfaces and widgets: this website, the Notion Widgets and the support chatbot.'
        }
    },
    react: {
        name: 'React',
        icon: icon('react'),
        desc: {
            pt: 'Este portfólio: componentes, carrossel de projetos, janela de detalhes e animações.',
            en: 'This portfolio: components, project carousel, details dialog and animations.'
        }
    },
    html5: {
        name: 'HTML',
        icon: icon('html5'),
        desc: {
            pt: 'Estrutura de sites e widgets, pensando em acessibilidade.',
            en: 'Structure for websites and widgets, with accessibility in mind.'
        }
    },
    css3: {
        name: 'CSS',
        icon: icon('css3'),
        desc: {
            pt: 'Layouts responsivos, modo escuro, Container Queries e animações.',
            en: 'Responsive layouts, dark mode, Container Queries and animations.'
        }
    },
    mysql: {
        name: 'MySQL',
        icon: icon('mysql'),
        desc: {
            pt: 'Banco das automações e do GLPI: logs de execução, consultas e relatórios.',
            en: 'Database for the automations and GLPI: execution logs, queries and reports.'
        }
    },
    php: {
        name: 'PHP',
        icon: icon('php'),
        desc: {
            pt: 'Plugins para o GLPI, como o controle de custos integrado ao ERP.',
            en: 'GLPI plugins, such as the cost control integrated with the ERP.'
        }
    },
    git: {
        name: 'Git',
        icon: icon('git'),
        desc: {
            pt: 'Versionamento de todos os projetos, no GitHub e no Azure DevOps.',
            en: 'Version control for every project, on GitHub and Azure DevOps.'
        }
    },
    azuredevops: {
        name: 'Azure DevOps',
        icon: icon('azuredevops'),
        desc: {
            pt: 'Repositórios e acompanhamento das automações no trabalho.',
            en: 'Repositories and tracking for the automations at work.'
        }
    },
    // Só nos cards (não giram em volta do personagem):
    sql: { name: 'SQL', icon: icon('mysql') },
    photoshop: { name: 'Photoshop', icon: icon('photoshop') },
    notion: { name: 'Notion', icon: icon('notion') },
    markdown: { name: 'Markdown', icon: icon('markdown') },
    vitejs: { name: 'Vite', icon: icon('vitejs') },
    spring: { name: 'Spring Boot', icon: icon('spring') },
    postgresql: { name: 'PostgreSQL', icon: icon('postgresql') }
};

// Ordem da órbita em volta do personagem (e da grade no celular).
export const orbitTechs = ['python', 'java', 'javascript', 'react', 'mysql', 'php', 'html5', 'css3', 'git', 'azuredevops'];
