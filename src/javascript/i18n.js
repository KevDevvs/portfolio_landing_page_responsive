// Textos em inglês. O português fica no próprio HTML e é guardado na carga da página.
// Chaves: atributo data-i18n (texto) ou data-i18n-html (texto com <b>).
window.KEVDEV_I18N = {
    en: {
        nav_home: 'Home',
        nav_projects: 'Projects',
        nav_about: 'About me',

        hero_hello: 'Hi! My name is',
        hero_p1: 'I work as a <code class="code-chip" data-cursor="block">Fullstack developer</code>, turning manual processes into automations and systems. I also work with <span class="flow" data-cursor="block"><span class="flow-node">PMO</span><span class="flow-e"> and </span><span class="flow-arrow" aria-hidden="true"></span><span class="flow-node">product management</span></span>, from problem discovery and mapping to solution delivery.',
        hero_p2: 'Here you will find the latest projects I have worked on and a bit about me. Welcome!',

        projects_title: 'Projects',
        projects_subtitle: 'Latest solutions',
        tab_automations: 'Automations',
        tab_systems: 'Systems and Websites',
        tab_integrations: 'Integrations',

        lbl_problem: 'Problem',
        lbl_solution: 'Solution',
        lbl_result: 'Result',
        lbl_tech: 'Technologies',
        lbl_repo: 'View on GitHub',
        here: 'You are here!',
        read_more: 'Read more',
        read_less: 'Read less',
        copy_email: 'Copy email',
        light_mode: 'Light mode',
        dark_mode: 'Dark mode',
        hint_next: 'Next section',

        c1_title: 'Document Compliance Check',
        c1_p: 'During onboarding, the team manually checked whether each candidate had submitted every required document.',
        c1_s: 'An automation that checks the documents of each hiring process, emails a report with what is missing and stores execution logs in the database.',
        c1_r: 'The team gets a ready list of what is missing for each hire, with no document-by-document checking.',

        c2_title: 'Signed Document Extraction',
        c2_p: 'Every month, signed agreements had to be downloaded from the e-signature platform and filed by hand.',
        c2_s: 'A monthly automation that extracts every sent agreement, files each one in the right place and emails a signature report.',
        c2_r: 'Agreements filed and signature status in a single report, with no manual downloads.',

        c3_title: 'Job Opening Extraction and Creation',
        c3_p: 'Before opening a position, released openings had to be cross-checked by hand against ongoing hiring processes and the talent pool.',
        c3_s: 'The bot extracts openings released for recruitment, validates them against active hiring processes and the talent pool, and opens the position in the recruiting team\'s system.',
        c3_r: 'Positions opened already validated, with no manual cross-checking.',

        c4_title: 'Employment Termination Processing',
        c4_p: 'Each termination required pulling the termination documents from a legacy system and gathering all the legal paperwork.',
        c4_s: 'An automation that extracts termination documents from the legacy system and bundles the legal documents that close the employment relationship, whether initiated by the employer or the employee.',
        c4_r: 'Termination paperwork assembled per employee, ready for the process.',

        c5_title: 'Automated Timesheet Closing',
        c5_p: 'Timesheet closing was done by hand in the time-tracking platform, client by client and team by team, with the report and ticket put together at the end.',
        c5_s: 'A bot that runs the pre-closing and closing per client and cost center, downloads the timesheet and working-hours report, opens the ticket with the attachments and emails what was processed and what failed.',
        c5_r: 'Closings run on each client\'s schedule; an inconsistency becomes an email alert instead of stopping the process.',

        c6_title: 'IT Service Desk with GLPI',
        c6_p: 'IT tickets, assets and projects were scattered, with no single service desk.',
        c6_s: 'GLPI rolled out from scratch in staging and production: entities, groups and profiles, ticket forms, ITIL categories, SLAs, satisfaction surveys, email notifications, plugins and initial data load through the API.',
        c6_r: 'A single service desk for tickets, assets and projects, with SLAs and satisfaction surveys in place.',

        c7_title: 'Ticket Dashboards in Power BI',
        c7_p: 'Ticket data lived in the system, with no consolidated view for management.',
        c7_s: 'Power BI dashboards on the service desk tickets.',
        c7_r: 'Ticket volume and progress visible in a single dashboard.',

        c8_title: 'Notion Widgets',
        c8_p: 'Notion has no habit or focus widgets that fit any column of a page.',
        c8_s: 'A collection of widgets to embed in Notion: a water tracker with an animated scene and a Pomodoro timer, with automatic dark mode and Container Queries.',
        c8_r: 'Lightweight widgets, published on GitHub Pages and part of my daily routine.',

        c9_title: 'Portfolio - KevDev',
        c9_p: 'I needed one place for my projects, resume and contact.',
        c9_s: 'A responsive website with projects by category, dark mode and an English version.',
        c9_r: 'This website.',

        c10_title: 'Cost Control: GLPI × ERP',
        c10_p: 'Expenses lived in the ERP, with no view filtered by business unit, cost center and client for the people tracking costs.',
        c10_s: 'A GLPI plugin that receives ERP expenses through an API, processes and stores them, and shows them on a screen with summary, details and filters, with access controlled by business unit.',
        c10_r: 'ERP costs checked right inside GLPI, each manager seeing their own unit.',

        c11_title: 'GLPI Data Load via API',
        c11_p: 'Setting up the service desk meant registering users, entities, assets and projects one by one.',
        c11_s: 'Scripts that read spreadsheets and create in GLPI, through the API, cascading entities, users with profiles and groups, laptops, phones and lines with linked components, and projects with strategic, tactical and operational tasks.',
        c11_r: 'A repeatable data load, without duplicating projects and tasks.',

        c12_title: 'Organization with Claude + Notion',
        c12_p: 'Two parallel work fronts generated meetings, notes and deadlines that were hard to keep in order.',
        c12_s: 'An organization system that connects Claude to Notion and Notion Calendar through MCP: it processes notes and transcripts, writes meeting minutes, creates tasks and events in the right databases and logs every change, with its own rules and skills.',
        c12_r: 'Notes become tasks, minutes and events in the right place, with the history of each decision.',

        c13_title: 'WhatsApp Customer Service Chatbot',
        c13_p: 'Every WhatsApp conversation needed a person, even for simple questions.',
        c13_s: 'A chatbot that answers automatically and hands off to the human queue when there are exceptions or complex questions.',
        c13_r: 'Human agents kept for the cases that need them.',

        about_title: 'About me',
        about_subtitle: 'A bit more about who I am',
        about_p1: 'Hi! I am a FullStack developer at an HR company, focused on RPA and Python. I own solutions end to end: opportunity analysis, process documentation, development, user acceptance testing and support.',
        about_p2: 'In parallel, I work in PMO and Product Management at a technology company: I plan and track projects, gather requirements with clients and bridge them with the development team.',
        about_p3: 'Art and Psychology are also part of my life and studies. I try to bring these two worlds into technology, with unexpected visuals and solutions shaped by a touch of behavioral science.',
        about_p4: 'If you have any questions about me or about what I can bring to your business, reach out through the contacts at the top or download my resume below!',
        cv_button: 'Download resume'
    }
};
