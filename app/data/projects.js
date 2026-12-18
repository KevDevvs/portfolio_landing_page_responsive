// Projetos do portfólio: cada item tem PT e EN juntos e um único componente desenha todos.
//
// Regras (30-pessoal/CLAUDE.md): sem nome de cliente nem dado interno; a empresa do CLT aparece
// como "empresa de RH"; sem cards do trabalho de PMO na Athenas.
//
// Campos opcionais:
//   image      imagem de capa (em public/src/images); sem ela, a capa é um ícone (coverIcon)
//   steps      etapas do fluxo do processo (diagrama na janela de detalhes, com botão de baixar SVG)
//   metric     { value, suffix: {pt,en}, label: {pt,en} }  número com contador animado no card
//              (ex.: horas economizadas; pendente da tarefa de KPI no To-do)
//   preview    { light, dark }  vídeo curto (MP4/WebM) da automação rodando, em loop, no lugar da capa
//              (pendente: gravar as telas sem dados de cliente)
//   links      [{ href, label }]  label pode ser texto ou {pt,en}
//   here       true no card deste site ("Você está aqui!")

export const categories = [
    { id: 'automacoes', icon: 'fa-robot' },
    { id: 'sistemas', icon: 'fa-window-restore' },
    { id: 'integracoes', icon: 'fa-plug' }
];

const repoLabel = { pt: 'Ver no GitHub', en: 'View on GitHub' };

export const projects = [
    // ===================== AUTOMAÇÕES =====================
    {
        id: 'conformidade-documentos',
        category: 'automacoes',
        image: 'src/images/sg3-print.webp',
        title: { pt: 'Verificação de Conformidade de Documentos', en: 'Document Compliance Check' },
        problem: {
            pt: 'Na admissão, a equipe conferia à mão se cada candidato tinha entregado todos os documentos obrigatórios.',
            en: 'During onboarding, the team manually checked whether each candidate had submitted every required document.'
        },
        solution: {
            pt: 'Automação que verifica a documentação de cada admissão, envia um relatório por e-mail apontando o que falta e grava os logs de execução no banco de dados.',
            en: 'An automation that checks the documents of each hiring process, emails a report with what is missing and stores execution logs in the database.'
        },
        result: {
            pt: 'A equipe recebe pronto o que falta em cada admissão, sem conferir documento por documento.',
            en: 'The team gets a ready list of what is missing for each hire, with no document-by-document checking.'
        },
        steps: {
            pt: ['Admissões em andamento', 'Confere os documentos obrigatórios de cada uma', 'Envia por e-mail o relatório do que falta', 'Grava os logs de execução no banco'],
            en: ['Ongoing hiring processes', 'Checks the required documents of each one', 'Emails a report of what is missing', 'Stores the execution logs in the database']
        },
        techs: ['python', 'mysql', 'azuredevops', 'git'],
        techText: 'Python · MySQL · Azure DevOps · Git'
    },
    {
        id: 'documentos-assinados',
        category: 'automacoes',
        image: 'src/images/d4sign.webp',
        title: { pt: 'Extração de Documentos Assinados', en: 'Signed Document Extraction' },
        problem: {
            pt: 'Todo mês, os termos assinados precisavam ser baixados da plataforma de assinatura digital e organizados à mão.',
            en: 'Every month, signed agreements had to be downloaded from the e-signature platform and filed by hand.'
        },
        solution: {
            pt: 'Automação mensal que extrai todos os termos enviados, salva cada um no lugar certo e envia um relatório de assinaturas por e-mail.',
            en: 'A monthly automation that extracts every sent agreement, files each one in the right place and emails a signature report.'
        },
        result: {
            pt: 'Termos arquivados e status das assinaturas num só relatório, sem download manual.',
            en: 'Agreements filed and signature status in a single report, with no manual downloads.'
        },
        steps: {
            pt: ['Execução mensal', 'Extrai os termos enviados na plataforma de assinatura', 'Salva cada termo no lugar certo', 'Envia o relatório de assinaturas por e-mail'],
            en: ['Monthly run', 'Extracts the sent agreements from the e-signature platform', 'Files each agreement in the right place', 'Emails the signature report']
        },
        techs: ['python', 'mysql', 'azuredevops', 'git'],
        techText: 'Python · MySQL · Azure DevOps · Git'
    },
    {
        id: 'abertura-vagas',
        category: 'automacoes',
        image: 'src/images/zeev.webp',
        title: { pt: 'Extração e Abertura de Vagas', en: 'Job Opening Extraction and Creation' },
        problem: {
            pt: 'Antes de abrir uma vaga, era preciso cruzar à mão as vagas liberadas com as admissões em andamento e o banco de talentos.',
            en: 'Before opening a position, released openings had to be cross-checked by hand against ongoing hiring processes and the talent pool.'
        },
        solution: {
            pt: 'O bot extrai as vagas liberadas para recrutamento, valida com os processos de admissão ativos e o banco de talentos e abre a vaga no sistema do time de R&S.',
            en: 'The bot extracts openings released for recruitment, validates them against active hiring processes and the talent pool, and opens the position in the recruiting team\'s system.'
        },
        result: {
            pt: 'Vagas abertas no sistema já validadas, sem o cruzamento manual.',
            en: 'Positions opened already validated, with no manual cross-checking.'
        },
        steps: {
            pt: ['Extrai as vagas liberadas para recrutamento', 'Valida com as admissões ativas', 'Valida com o banco de talentos', 'Abre a vaga no sistema de R&S'],
            en: ['Extracts the openings released for recruitment', 'Validates against active hiring processes', 'Validates against the talent pool', 'Opens the position in the recruiting system']
        },
        techs: ['python', 'mysql', 'azuredevops', 'git'],
        techText: 'Python · MySQL · Azure DevOps · Git'
    },
    {
        id: 'homologacao-rescisao',
        category: 'automacoes',
        image: 'src/images/ginfor.webp',
        title: { pt: 'Homologação de Rescisão Trabalhista', en: 'Employment Termination Processing' },
        problem: {
            pt: 'Para homologar cada desligamento, era preciso extrair os documentos rescisórios de um sistema legado e reunir toda a documentação legal.',
            en: 'Each termination required pulling the termination documents from a legacy system and gathering all the legal paperwork.'
        },
        solution: {
            pt: 'Automação que extrai os documentos rescisórios do sistema legado e agrupa os documentos legais que validam o fim do vínculo, seja por iniciativa do empregador ou do colaborador.',
            en: 'An automation that extracts termination documents from the legacy system and bundles the legal documents that close the employment relationship, whether initiated by the employer or the employee.'
        },
        result: {
            pt: 'Documentação de homologação montada por colaborador, pronta para o processo.',
            en: 'Termination paperwork assembled per employee, ready for the process.'
        },
        steps: {
            pt: ['Desligamento a homologar', 'Extrai os documentos rescisórios do sistema legado', 'Reúne os documentos legais do fim do vínculo', 'Documentação pronta por colaborador'],
            en: ['Termination to process', 'Extracts the termination documents from the legacy system', 'Gathers the legal documents that close the relationship', 'Paperwork ready per employee']
        },
        techs: ['python', 'mysql', 'azuredevops', 'git'],
        techText: 'Python · MySQL · Azure DevOps · Git'
    },
    {
        id: 'fechamento-ponto',
        category: 'automacoes',
        coverIcon: 'fa-user-clock',
        title: { pt: 'Fechamento Automático da Folha de Ponto', en: 'Automated Timesheet Closing' },
        problem: {
            pt: 'O fechamento de ponto era feito à mão na plataforma de ponto, cliente por cliente e equipe por equipe, com relatório e chamado montados no fim.',
            en: 'Timesheet closing was done by hand in the time-tracking platform, client by client and team by team, with the report and ticket put together at the end.'
        },
        solution: {
            pt: 'Bot que faz o pré-fechamento e o fechamento por cliente e centro de custo, baixa o espelho de ponto e o relatório de jornada, abre o chamado com os anexos e avisa por e-mail o que foi processado e o que deu erro.',
            en: 'A bot that runs the pre-closing and closing per client and cost center, downloads the timesheet and working-hours report, opens the ticket with the attachments and emails what was processed and what failed.'
        },
        result: {
            pt: 'Fechamentos rodando no calendário de cada cliente; uma inconsistência vira aviso por e-mail em vez de parar o processo.',
            en: 'Closings run on each client\'s schedule; an inconsistency becomes an email alert instead of stopping the process.'
        },
        steps: {
            pt: ['Calendário de fechamento de cada cliente', 'Pré-fechamento e fechamento por centro de custo', 'Baixa o espelho de ponto e o relatório de jornada', 'Abre o chamado com os anexos', 'Avisa por e-mail o que foi processado e o que deu erro'],
            en: ['Each client\'s closing schedule', 'Pre-closing and closing per cost center', 'Downloads the timesheet and working-hours report', 'Opens the ticket with the attachments', 'Emails what was processed and what failed']
        },
        techs: ['python', 'sql'],
        techText: 'Python · SQL'
    },

    // ===================== SISTEMAS E SITES =====================
    {
        id: 'central-glpi',
        category: 'sistemas',
        coverIcon: 'fa-headset',
        title: { pt: 'Central de Serviços com GLPI', en: 'IT Service Desk with GLPI' },
        problem: {
            pt: 'Chamados, ativos e projetos de TI ficavam espalhados, sem uma central única de atendimento.',
            en: 'IT tickets, assets and projects were scattered, with no single service desk.'
        },
        solution: {
            pt: 'Implantação do GLPI do zero, em homologação e produção: entidades, grupos e perfis, formulários de chamado, categorias ITIL, SLAs, pesquisa de satisfação, notificações por e-mail, plugins e carga inicial de dados via API.',
            en: 'GLPI rolled out from scratch in staging and production: entities, groups and profiles, ticket forms, ITIL categories, SLAs, satisfaction surveys, email notifications, plugins and initial data load through the API.'
        },
        result: {
            pt: 'Uma central única para chamados, ativos e projetos, com SLAs e pesquisa de satisfação configurados.',
            en: 'A single service desk for tickets, assets and projects, with SLAs and satisfaction surveys in place.'
        },
        techs: ['php', 'mysql', 'python'],
        techText: 'GLPI · PHP · MySQL · Python (API)'
    },
    {
        id: 'dashboards-power-bi',
        category: 'sistemas',
        coverIcon: 'fa-chart-column',
        title: { pt: 'Dashboards de Chamados em Power BI', en: 'Ticket Dashboards in Power BI' },
        problem: {
            pt: 'Os dados dos chamados ficavam no sistema, sem uma visão consolidada para a gestão.',
            en: 'Ticket data lived in the system, with no consolidated view for management.'
        },
        solution: {
            pt: 'Dashboards em Power BI sobre os chamados da central de serviços.',
            en: 'Power BI dashboards on the service desk tickets.'
        },
        result: {
            pt: 'Volume e andamento dos chamados visíveis num só painel.',
            en: 'Ticket volume and progress visible in a single dashboard.'
        },
        techs: [],
        techText: 'Power BI · SQL'
    },
    {
        id: 'notion-widgets',
        category: 'sistemas',
        coverIcon: 'fa-puzzle-piece',
        title: { pt: 'Notion Widgets', en: 'Notion Widgets' },
        problem: {
            pt: 'O Notion não tem widgets de hábito e foco que se ajustem bem a qualquer coluna da página.',
            en: 'Notion has no habit or focus widgets that fit any column of a page.'
        },
        solution: {
            pt: 'Coleção de widgets para incorporar no Notion: controle de água com cenário animado e timer Pomodoro, com modo escuro automático e Container Queries.',
            en: 'A collection of widgets to embed in Notion: a water tracker with an animated scene and a Pomodoro timer, with automatic dark mode and Container Queries.'
        },
        result: {
            pt: 'Widgets leves, publicados no GitHub Pages e usados no meu dia a dia.',
            en: 'Lightweight widgets, published on GitHub Pages and part of my daily routine.'
        },
        techs: ['html5', 'css3', 'javascript'],
        techText: 'HTML · CSS · JavaScript',
        links: [{ href: 'https://github.com/KevDevvs/notion_widgets', label: repoLabel }]
    },
    {
        // Repositório privado (dados financeiros fora do código): card sem link.
        id: 'controle-financeiro',
        category: 'sistemas',
        coverIcon: 'fa-wallet',
        title: { pt: 'Controle Financeiro Pessoal', en: 'Personal Finance Manager' },
        problem: {
            pt: 'O orçamento da casa e do CNPJ ficava numa planilha que crescia todo mês, sem projeção dos próximos meses nem visão dos investimentos.',
            en: 'The household and business budget lived in a spreadsheet that grew every month, with no forecast for the coming months and no view of investments.'
        },
        solution: {
            pt: 'App para o computador com back-end em Spring Boot e front-end em React: lançamentos separados por CPF e CNPJ, compras no crédito agrupadas por fatura, recorrentes, painel com gráficos, metas de investimento, reserva de emergência medida em meses de custo e o Fator R do Simples Nacional.',
            en: 'A desktop app with a Spring Boot back-end and a React front-end: entries split between personal and business, credit card purchases grouped by statement, recurring entries, a dashboard with charts, investment goals, an emergency fund measured in months of expenses and the Simples Nacional "Fator R".'
        },
        result: {
            pt: 'Substituiu a planilha no dia a dia. Projeto em andamento, que também uso para aprender Java.',
            en: 'It replaced the spreadsheet in my daily routine. An ongoing project that I also use to learn Java.'
        },
        steps: {
            pt: ['Lançamento no CPF ou no CNPJ, à vista ou no crédito', 'A API em Spring Boot grava no PostgreSQL', 'Painel com gráficos, faturas e projeção', 'Metas, reserva de emergência e Fator R'],
            en: ['Entry, personal or business, cash or credit', 'The Spring Boot API stores it in PostgreSQL', 'Dashboard with charts, statements and forecast', 'Goals, emergency fund and Fator R']
        },
        techs: ['java', 'spring', 'react', 'postgresql'],
        techText: 'Java · Spring Boot · React · Vite · PostgreSQL'
    },
    {
        id: 'portfolio-kevdev',
        category: 'sistemas',
        here: true,
        image: 'src/images/site-kevdev.webp',
        title: { pt: 'Portfólio - KevDev', en: 'Portfolio - KevDev' },
        problem: {
            pt: 'Precisava de um lugar para reunir projetos, CV e contato.',
            en: 'I needed one place for my projects, resume and contact.'
        },
        solution: {
            pt: 'Site em React com Vite: projetos por categoria em carrossel, detalhes de cada projeto com o fluxo do processo, modo escuro e versão em inglês.',
            en: 'A React + Vite website: projects by category in a carousel, details for each project with its process flow, dark mode and an English version.'
        },
        result: {
            pt: 'Este site.',
            en: 'This website.'
        },
        techs: ['react', 'vitejs', 'javascript', 'css3', 'photoshop'],
        techText: 'React · Vite · JavaScript · CSS · Photoshop',
        links: [{ href: 'https://github.com/KevDevvs/portfolio_landing_page_responsive', label: repoLabel }]
    },

    // ===================== INTEGRAÇÕES =====================
    {
        id: 'custos-glpi-erp',
        category: 'integracoes',
        coverIcon: 'fa-coins',
        title: { pt: 'Controle de Custos: GLPI × ERP', en: 'Cost Control: GLPI × ERP' },
        problem: {
            pt: 'As despesas ficavam no ERP, sem uma visão filtrável por unidade de negócio, centro de custo e cliente para quem acompanha os custos.',
            en: 'Expenses lived in the ERP, with no view filtered by business unit, cost center and client for the people tracking costs.'
        },
        solution: {
            pt: 'Plugin para o GLPI que recebe as despesas do ERP por API, trata, grava no banco e mostra numa tela com resumo, detalhes e filtros, com acesso controlado por unidade de negócio.',
            en: 'A GLPI plugin that receives ERP expenses through an API, processes and stores them, and shows them on a screen with summary, details and filters, with access controlled by business unit.'
        },
        result: {
            pt: 'Custos do ERP consultados direto no GLPI, cada gestor vendo a própria unidade.',
            en: 'ERP costs checked right inside GLPI, each manager seeing their own unit.'
        },
        steps: {
            pt: ['Despesas do ERP chegam por API', 'O plugin trata e grava no banco', 'Tela com resumo, detalhes e filtros', 'Cada gestor vê a própria unidade de negócio'],
            en: ['ERP expenses arrive through the API', 'The plugin processes and stores them', 'Screen with summary, details and filters', 'Each manager sees their own business unit']
        },
        techs: ['php', 'mysql', 'python'],
        techText: { pt: 'GLPI · PHP · MySQL · API REST · Python (testes)', en: 'GLPI · PHP · MySQL · REST API · Python (tests)' }
    },
    {
        id: 'carga-glpi-api',
        category: 'integracoes',
        coverIcon: 'fa-file-import',
        title: { pt: 'Carga de Dados no GLPI via API', en: 'GLPI Data Load via API' },
        problem: {
            pt: 'Montar a central exigia cadastrar usuários, entidades, ativos e projetos um a um.',
            en: 'Setting up the service desk meant registering users, entities, assets and projects one by one.'
        },
        solution: {
            pt: 'Scripts que leem planilhas e criam no GLPI, via API, entidades em cascata, usuários com perfis e grupos, notebooks, celulares e linhas com componentes vinculados, e projetos com tarefas estratégicas, táticas e operacionais.',
            en: 'Scripts that read spreadsheets and create in GLPI, through the API, cascading entities, users with profiles and groups, laptops, phones and lines with linked components, and projects with strategic, tactical and operational tasks.'
        },
        result: {
            pt: 'Carga feita de forma repetível, sem duplicar projetos e tarefas.',
            en: 'A repeatable data load, without duplicating projects and tasks.'
        },
        steps: {
            pt: ['Lê as planilhas', 'Cria as entidades em cascata', 'Cria usuários com perfis e grupos', 'Cria os ativos com componentes vinculados', 'Cria os projetos com tarefas, sem duplicar'],
            en: ['Reads the spreadsheets', 'Creates the cascading entities', 'Creates users with profiles and groups', 'Creates the assets with linked components', 'Creates the projects with tasks, without duplicates']
        },
        techs: ['python'],
        techText: { pt: 'Python · API REST do GLPI · Excel', en: 'Python · GLPI REST API · Excel' },
        links: [
            { href: 'https://github.com/KevDevvs/Data-Input-GLPI', label: 'Data-Input-GLPI' },
            { href: 'https://github.com/KevDevvs/GLPI_projects_input_script', label: 'GLPI_projects_input_script' }
        ]
    },
    {
        id: 'claude-notion',
        category: 'integracoes',
        coverIcon: 'fa-diagram-project',
        title: { pt: 'Organização com Claude + Notion', en: 'Organization with Claude + Notion' },
        problem: {
            pt: 'Duas frentes de trabalho em paralelo geravam reuniões, notas e prazos difíceis de manter em ordem.',
            en: 'Two parallel work fronts generated meetings, notes and deadlines that were hard to keep in order.'
        },
        solution: {
            pt: 'Sistema de organização que integra o Claude ao Notion e ao Notion Calendar via MCP: processa notas e transcrições, gera atas, cria tarefas e eventos nas bases certas e registra cada mudança num diário de bordo, com regras e skills próprias.',
            en: 'An organization system that connects Claude to Notion and Notion Calendar through MCP: it processes notes and transcripts, writes meeting minutes, creates tasks and events in the right databases and logs every change, with its own rules and skills.'
        },
        result: {
            pt: 'Notas viram tarefas, atas e eventos no lugar certo, com o histórico de cada decisão.',
            en: 'Notes become tasks, minutes and events in the right place, with the history of each decision.'
        },
        steps: {
            pt: ['Nota ou transcrição', 'O Claude processa via MCP, seguindo as regras e skills', 'Tarefas, atas e eventos nas bases certas', 'Cada mudança registrada no diário de bordo'],
            en: ['Note or transcript', 'Claude processes it through MCP, following the rules and skills', 'Tasks, minutes and events in the right databases', 'Every change logged']
        },
        techs: ['notion', 'markdown'],
        techText: 'Claude · Notion · MCP · Markdown'
    },
    {
        id: 'chatbot-whatsapp',
        category: 'integracoes',
        image: 'src/images/chatbot.webp',
        title: { pt: 'Chatbot de Atendimento no WhatsApp', en: 'WhatsApp Customer Service Chatbot' },
        problem: {
            pt: 'Todo atendimento pelo WhatsApp dependia de uma pessoa, mesmo nas dúvidas simples.',
            en: 'Every WhatsApp conversation needed a person, even for simple questions.'
        },
        solution: {
            pt: 'Chatbot que responde automaticamente e encaminha para a fila de atendimento humano quando há exceções ou dúvidas complexas.',
            en: 'A chatbot that answers automatically and hands off to the human queue when there are exceptions or complex questions.'
        },
        result: {
            pt: 'Atendimento humano reservado para os casos que precisam dele.',
            en: 'Human agents kept for the cases that need them.'
        },
        steps: {
            pt: ['Mensagem no WhatsApp', 'O chatbot responde automaticamente', 'Exceção ou dúvida complexa', 'Fila de atendimento humano'],
            en: ['WhatsApp message', 'The chatbot answers automatically', 'Exception or complex question', 'Human support queue']
        },
        techs: ['javascript', 'python'],
        techText: 'JavaScript · Python'
    }
];
