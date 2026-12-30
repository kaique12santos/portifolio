// Medalhas do Credly mais ligadas a backend e nuvem. Os nomes ficam no idioma original.
export const badges = [
  { name: 'Google Cloud Computing Foundations Certificate', by: 'Google Cloud, 2026' },
  { name: 'Build a Secure Google Cloud Network', by: 'Google Cloud, 2026' },
  { name: 'Implement Load Balancing on Compute Engine', by: 'Google Cloud, 2026' },
  { name: 'Set Up an App Dev Environment on Google Cloud', by: 'Google Cloud, 2026' },
  { name: 'Prepare Data for ML APIs on Google Cloud', by: 'Google Cloud, 2026' },
  { name: 'Python Essentials 1', by: 'Cisco, 2025' },
];

// Cursos do currículo. Os nomes ficam no idioma original.
export const courses = [
  { name: 'Arquitetura de Software & Design de Sistemas Modernos', by: 'Udemy, 2026' },
  { name: 'Design Patterns em TypeScript', by: 'Udemy, 2026' },
  { name: 'JavaScript e TypeScript do Básico ao Avançado', by: 'Udemy, 2026' },
  { name: 'Lógica de Programação e Estrutura de Dados com JavaScript', by: 'Udemy, 2026' },
  { name: 'Docker Completo do Zero', by: 'Udemy, 2026' },
  { name: 'Jenkins CI/CD com Gitflow', by: 'Udemy, 2026' },
  { name: 'AWS para Iniciantes', by: 'Udemy, 2026' },
  { name: 'Spec Driven Development', by: 'Udemy, 2026' },
  { name: 'Fundamentos do Scrum', by: 'Udemy, 2026' },
  { name: 'Engaging Stakeholders for Success', by: 'Cisco, 2025' },
];

// Listas das seções. Texto igual nos dois idiomas é uma string simples.
export const numbers = [
  { value: '35+', label: { pt: 'rotas REST no SisLab', en: 'REST routes in SisLab' } },
  { value: '300+', label: { pt: 'testes automatizados no TattooFlow', en: 'automated tests in TattooFlow' } },
  { value: '11', label: { pt: 'stacks comparadas no Steam Node Lab', en: 'stacks compared in Steam Node Lab' } },
  { value: '2', label: { pt: 'artigos aceitos, um já publicado', en: 'papers accepted, one already published' } },
];

export const stack = [
  { icon: 'code', name: { pt: 'Backend e APIs', en: 'Backend & APIs' }, items: ['Node.js', 'TypeScript', 'Express', 'NestJS', 'Java', 'Spring Boot', 'Python', 'REST', 'JWT', 'Zod'] },
  {
    icon: 'database', name: { pt: 'Banco de dados', en: 'Databases' },
    items: ['MySQL', 'MongoDB', 'SQLite', 'Oracle', 'SQL Server', 'Flyway', { pt: 'Transações', en: 'Transactions' }, { pt: 'Modelagem relacional', en: 'Relational modeling' }],
  },
  { icon: 'screen', name: { pt: 'Frontend e mobile', en: 'Frontend & mobile' }, items: ['React', 'Next.js', 'MUI', 'Vue + Ionic', 'React Native + Expo'] },
  {
    icon: 'check', name: { pt: 'Qualidade', en: 'Quality' },
    items: ['JUnit', 'Vitest', { pt: 'Testes de contrato', en: 'Contract testing' }, 'OpenAPI / Swagger', 'Postman'],
  },
  { icon: 'cloud', name: { pt: 'DevOps e processo', en: 'DevOps & process' }, items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'Scrum / Kanban'] },
  { icon: 'design', name: 'Design', items: ['Figma', 'Personas', { pt: 'Prototipagem', en: 'Prototyping' }] },
];

export const levels = [
  { name: { pt: 'Uso principal', en: 'Main tools' }, items: ['Node.js', 'TypeScript', 'Express', 'MySQL', 'REST + JWT', 'React + MUI', 'Git'] },
  {
    name: { pt: 'Já usei em projeto', en: 'Used in projects' },
    items: ['Java + Spring Boot', 'NestJS', 'MongoDB', 'Docker', 'GitHub Actions', 'JUnit', 'Vitest', 'Vue + Ionic', 'React Native'],
  },
  {
    name: { pt: 'Estudando', en: 'Currently learning' },
    items: [{ pt: 'LLMs e RAG', en: 'LLMs and RAG' }, { pt: 'Segurança de identidade', en: 'Identity security' }],
  },
];

export const experience = [
  {
    current: true,
    period: { pt: 'Nov 2026 – Fev 2027', en: 'Nov 2026 – Feb 2027' },
    title: { pt: 'Estagiário · Programa Fellowship AI/R', en: 'Intern · AI/R Fellowship Program' },
    place: 'AI/R · Compass UOL',
    text: {
      pt: 'Estágio com Node.js e TypeScript, de 23 de novembro de 2026 a 12 de fevereiro de 2027.',
      en: 'Internship working with Node.js and TypeScript, from November 23, 2026 to February 12, 2027.',
    },
  },
  {
    period: { pt: 'Fev – Jun 2026', en: 'Feb – Jun 2026' },
    title: { pt: 'Tech Lead e Desenvolvedor Full Stack', en: 'Tech Lead and Full Stack Developer' },
    place: 'SisLab · Fatec Zona Leste',
    text: {
      pt: 'Liderança técnica e desenvolvimento do backend e do frontend do sistema de reservas, feito para mais de 20 laboratórios, salas e auditório.',
      en: 'Technical leadership and development of the backend and frontend of the booking system, built for more than 20 labs, classrooms and an auditorium.',
    },
  },
  {
    period: { pt: 'Fev 2025 – Jan 2026', en: 'Feb 2025 – Jan 2026' },
    title: { pt: 'Backend Lead e líder de projeto', en: 'Backend Lead and Project Leader' },
    place: 'SGPI · Fatec Zona Leste',
    text: {
      pt: 'Liderança de quatro desenvolvedores, com arquitetura, modelagem do banco, revisão de código e sprints em Scrum.',
      en: 'Led four developers, covering architecture, database modeling, code review and Scrum sprints.',
    },
  },
  {
    period: { pt: 'Ago – Dez 2025', en: 'Aug – Dec 2025' },
    title: { pt: 'Monitor de Engenharia de Software', en: 'Software Engineering Teaching Assistant' },
    place: 'Fatec Zona Leste',
    text: {
      pt: 'Apoio a cerca de 15 alunos em diagramas UML, Scrum e documentação de requisitos.',
      en: 'Supported around 15 students with UML diagrams, Scrum and requirements documentation.',
    },
  },
  {
    period: { pt: 'Ago – Dez 2025', en: 'Aug – Dec 2025' },
    title: { pt: 'Pesquisa acadêmica', en: 'Academic research' },
    place: 'EnGeTec 2025',
    text: {
      pt: 'Coautoria e apresentação do artigo sobre a arquitetura do SGPI, publicado em abril de 2026.',
      en: "Co-authored and presented the paper on SGPI's architecture, published in April 2026.",
    },
  },
  {
    period: { pt: '2024 – Dez 2027 (previsão)', en: '2024 – Dec 2027 (expected)' },
    title: { pt: 'Tecnólogo em Desenvolvimento de Software Multiplataforma', en: 'Undergraduate technology degree in Multiplatform Software Development' },
    place: 'Fatec Zona Leste',
    text: { pt: 'Cursando o 6º semestre.', en: 'Currently in the sixth semester.' },
  },
];
