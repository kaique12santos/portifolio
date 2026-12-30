// Textos da página. Cada chave tem PT e EN lado a lado.
// No HTML: data-t="chave" troca o texto; data-t-label e data-t-placeholder trocam os atributos.
export const texts = {
  'meta.title': { pt: 'Kaique Caitano | Desenvolvedor Backend', en: 'Kaique Caitano | Backend Developer' },
  'meta.description': {
    pt: 'Desenvolvedor backend em São Paulo. APIs REST com Node.js, Java e SQL, projetos com testes e um artigo publicado.',
    en: 'Backend developer in São Paulo. REST APIs with Node.js, Java and SQL, tested projects and a published paper.',
  },

  'nav.label': { pt: 'Principal', en: 'Main' },
  'nav.about': { pt: 'Sobre', en: 'About' },
  'nav.stack': { pt: 'Stack', en: 'Stack' },
  'nav.projects': { pt: 'Projetos', en: 'Projects' },
  'nav.research': { pt: 'Artigos', en: 'Research' },
  'nav.experience': { pt: 'Trajetória', en: 'Experience' },
  'nav.contact': { pt: 'Contato', en: 'Contact' },
  'nav.resume': { pt: 'Currículo', en: 'Resume (PT)' },
  'nav.theme': { pt: 'Alternar tema', en: 'Toggle theme' },
  'nav.language': { pt: 'Mudar para inglês', en: 'Switch to Portuguese' },
  'nav.menu': { pt: 'Abrir menu', en: 'Open menu' },
  'nav.skip': { pt: 'Ir para o conteúdo', en: 'Skip to content' },

  'hero.badge': { pt: 'Disponível para estágio ou vaga júnior', en: 'Open to internship or junior roles' },
  'hero.title': { pt: 'APIs bem estruturadas, do banco à documentação.', en: 'Well-structured APIs, from database to documentation.' },
  'hero.text': {
    pt: 'Sou Kaique Caitano, desenvolvedor backend. Trabalho principalmente com Node.js e MySQL, e também construo com Java e Spring Boot. Liderei o desenvolvimento de dois sistemas institucionais na Fatec Zona Leste.',
    en: "I'm Kaique Caitano, a backend developer. I work mainly with Node.js and MySQL, and I also build with Java and Spring Boot. I led the development of two institutional systems at Fatec Zona Leste, a public college in São Paulo.",
  },
  'hero.projects': { pt: 'Ver projetos', en: 'View projects' },
  'hero.contact': { pt: 'Entrar em contato', en: 'Get in touch' },
  'terminal.demo': { pt: 'Demonstração', en: 'Demo' },

  'about.eyebrow': { pt: 'Sobre mim', en: 'About me' },
  'about.title': { pt: 'Backend, trabalho em equipe e documentação.', en: 'Backend, teamwork and documentation.' },
  'about.p1': {
    pt: 'Estudo Desenvolvimento de Software Multiplataforma na Fatec Zona Leste, com formatura prevista para dezembro de 2027. Meu foco é backend: modelagem de dados, regras de negócio e APIs REST.',
    en: 'I study Multiplatform Software Development at Fatec Zona Leste and expect to graduate in December 2027. My focus is backend: data modeling, business rules and REST APIs.',
  },
  'about.p2': {
    pt: 'Comecei liderando o backend do SGPI, sistema que organiza as entregas dos projetos da faculdade, com uma equipe de quatro desenvolvedores. Depois fui monitor de Engenharia de Software e assumi a liderança técnica do SisLab, de reserva de laboratórios.',
    en: 'I started by leading the backend of SGPI, a system that organizes student project submissions, with a team of four developers. I then worked as a Software Engineering teaching assistant and became tech lead of SisLab, a lab booking system.',
  },
  'about.p3': {
    pt: 'Gosto de código que outra pessoa consiga entender e manter. Por isso separo responsabilidades, registro decisões e documento as rotas.',
    en: 'I like code that someone else can understand and maintain, so I separate responsibilities, record decisions and document endpoints.',
  },

  'stack.eyebrow': { pt: 'Competências técnicas', en: 'Technical skills' },
  'stack.title': { pt: 'Tecnologias e ferramentas', en: 'Technologies and tools' },
  'stack.levels': { pt: 'Nível de uso', en: 'Level of use' },

  'projects.eyebrow': { pt: 'Portfólio técnico', en: 'Technical portfolio' },
  'projects.title': { pt: 'Projetos e arquitetura', en: 'Projects and architecture' },
  'projects.text': {
    pt: 'Sistemas institucionais, APIs e estudos técnicos, com o código aberto para consulta.',
    en: 'Institutional systems, APIs and technical studies, all with public code.',
  },
  'projects.filter': { pt: 'Filtrar projetos', en: 'Filter projects' },
  'filter.all': { pt: 'Todos', en: 'All' },
  'filter.systems': { pt: 'Sistemas', en: 'Systems' },
  'filter.apis': { pt: 'APIs', en: 'APIs' },
  'filter.studies': { pt: 'Estudos', en: 'Studies' },
  'projects.architecture': { pt: 'Ver arquitetura', en: 'View architecture' },
  'projects.code': { pt: 'Ver código', en: 'View code' },
  'modal.flow': { pt: 'Fluxo', en: 'Flow' },
  'modal.decisions': { pt: 'Decisões técnicas', en: 'Technical decisions' },
  'modal.close': { pt: 'Fechar', en: 'Close' },

  'research.eyebrow': { pt: 'Pesquisa', en: 'Research' },
  'research.title': { pt: 'Artigos e pesquisa', en: 'Papers and research' },
  'paper.badge': { pt: 'EnGeTec 2025 · Publicado em abril de 2026', en: 'EnGeTec 2025 · Published in April 2026' },
  'paper.title': {
    pt: 'Arquitetura e Design Patterns aplicados ao Sistema Gerenciador de Projetos Integradores com MySQL Database',
    en: 'Architecture and Design Patterns Applied to an Integrative Project Management System with MySQL Database',
  },
  'paper.text': {
    pt: 'Estudo da arquitetura, dos padrões de projeto e da modelagem relacional usados no SGPI.',
    en: 'A study of the architecture, design patterns and relational modeling used in SGPI.',
  },
  'paper.authors': { pt: 'Kaique Caitano dos Santos e coautores', en: 'Kaique Caitano dos Santos and co-authors' },
  'paper.link': { pt: 'Ler artigo', en: 'Read paper (in Portuguese)' },
  'next.badge': { pt: 'Em estudo', en: 'Currently studying' },
  'next.title': { pt: 'LLMs e segurança de identidade em APIs', en: 'LLMs and identity security in APIs' },
  'next.text': {
    pt: 'Tema que pretendo pesquisar entre 2026 e 2027. As anotações sobre IA estão no repositório IA-LAB.',
    en: 'A topic I plan to research between 2026 and 2027. My AI notes are in the IA-LAB repository.',
  },
  'next.link': { pt: 'Abrir IA-LAB', en: 'Open IA-LAB' },

  'experience.eyebrow': { pt: 'Trajetória', en: 'Background' },
  'experience.title': { pt: 'Experiência e formação', en: 'Experience and education' },

  'courses.title': { pt: 'Cursos', en: 'Courses' },
  'languages.title': { pt: 'Idiomas', en: 'Languages' },
  'languages.text': {
    pt: 'Português nativo. Inglês intermediário, com leitura e escrita técnicas.',
    en: 'Native Portuguese. Intermediate English, with technical reading and writing.',
  },

  'contact.eyebrow': { pt: 'Contato', en: 'Contact' },
  'contact.title': { pt: 'Vamos conversar?', en: "Let's talk" },
  'contact.text': {
    pt: 'Tem uma vaga ou um projeto em backend? Me chame no WhatsApp ou escreva por e-mail.',
    en: 'Have a backend role or project? Message me on WhatsApp or send an email.',
  },
  'contact.whatsapp': { pt: 'Conversar no WhatsApp', en: 'Chat on WhatsApp' },
  'contact.whatsappMessage': {
    pt: 'Olá, Kaique! Vi seu portfólio e gostaria de conversar.',
    en: 'Hi Kaique! I saw your portfolio and would like to talk.',
  },
  'contact.email': { pt: 'E-mail', en: 'Email' },
  'contact.copy': { pt: 'Copiar', en: 'Copy' },
  'contact.copied': { pt: 'E-mail copiado', en: 'Email copied' },
  'contact.copyFailed': { pt: 'Não foi possível copiar o e-mail.', en: 'The email could not be copied.' },
  'contact.location': { pt: 'Localização', en: 'Location' },
  'contact.city': { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },

  'footer.place': { pt: 'São Paulo, Brasil', en: 'São Paulo, Brazil' },
  'footer.top': { pt: 'Topo', en: 'Back to top' },
};
