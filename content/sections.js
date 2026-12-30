// Listas das seções. Texto igual nos dois idiomas é uma string simples.
export const numbers = [
  { value: '35+', label: { pt: 'rotas REST no SisLab', en: 'REST routes in SisLab' } },
  { value: '300+', label: { pt: 'testes automatizados no TattooFlow', en: 'automated tests in TattooFlow' } },
  { value: '11', label: { pt: 'stacks comparadas no Steam Node Lab', en: 'stacks compared in Steam Node Lab' } },
  { value: '1', label: { pt: 'artigo publicado na EnGeTec', en: 'paper published in EnGeTec' } },
];

export const stack = [
  { icon: 'code', name: { pt: 'Backend e APIs', en: 'Backend & APIs' }, items: ['Node.js', 'Express', 'NestJS', 'Java', 'Spring Boot', 'REST', 'JWT', 'Zod'] },
  {
    icon: 'database', name: { pt: 'Banco de dados', en: 'Databases' },
    items: ['MySQL', 'MongoDB', 'SQLite', 'Flyway', { pt: 'Transações', en: 'Transactions' }, { pt: 'Modelagem relacional', en: 'Relational modeling' }],
  },
  { icon: 'screen', name: { pt: 'Frontend e mobile', en: 'Frontend & mobile' }, items: ['React', 'MUI', 'TypeScript', 'Vue + Ionic', 'React Native + Expo'] },
  {
    icon: 'check', name: { pt: 'Qualidade', en: 'Quality' },
    items: ['JUnit', 'Vitest', { pt: 'Testes de contrato', en: 'Contract testing' }, 'OpenAPI / Swagger', 'Postman'],
  },
  { icon: 'cloud', name: { pt: 'DevOps e processo', en: 'DevOps & process' }, items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'Scrum / Kanban'] },
  { icon: 'design', name: 'Design', items: ['Figma', 'Personas', { pt: 'Prototipagem', en: 'Prototyping' }] },
];

export const levels = [
  { name: { pt: 'Uso principal', en: 'Main tools' }, items: ['Node.js', 'Express', 'MySQL', 'REST + JWT', 'React + MUI', 'Git'] },
  {
    name: { pt: 'Já usei em projeto', en: 'Used in projects' },
    items: ['Java + Spring Boot', 'NestJS', 'TypeScript', 'MongoDB', 'Docker', 'GitHub Actions', 'JUnit', 'Vitest', 'Vue + Ionic', 'React Native'],
  },
  {
    name: { pt: 'Estudando', en: 'Currently learning' },
    items: [{ pt: 'LLMs e RAG', en: 'LLMs and RAG' }, { pt: 'Segurança de identidade', en: 'Identity security' }],
  },
];

export const experience = [
  {
    period: { pt: 'Fev – Jun 2026', en: 'Feb – Jun 2026' },
    title: { pt: 'Tech Lead e Desenvolvedor Full Stack', en: 'Tech Lead and Full Stack Developer' },
    place: 'SisLab · Fatec Zona Leste',
    text: {
      pt: 'Liderança técnica e desenvolvimento do backend e do frontend do sistema de reservas da Fatec Zona Leste.',
      en: "Technical leadership and development of the backend and frontend of Fatec Zona Leste's booking system.",
    },
  },
  {
    period: 'Jan 2025 – Jun 2026',
    title: { pt: 'Backend Lead e líder de projeto', en: 'Backend Lead and Project Leader' },
    place: 'SGPI · Fatec Zona Leste',
    text: {
      pt: 'Arquitetura, modelagem do banco, revisão de código e organização das entregas da equipe.',
      en: "Architecture, database modeling, code review and planning of the team's deliveries.",
    },
  },
  {
    period: { pt: 'Ago – Dez 2025', en: 'Aug – Dec 2025' },
    title: { pt: 'Monitor de Engenharia de Software', en: 'Software Engineering Teaching Assistant' },
    place: 'Fatec Zona Leste',
    text: {
      pt: 'Apoio a cerca de 10 a 15 alunos em UML, Scrum e levantamento de requisitos.',
      en: 'Supported around 10 to 15 students with UML, Scrum and requirements gathering.',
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
    period: { pt: '2024 – Jun 2027 (previsão)', en: '2024 – Jun 2027 (expected)' },
    title: { pt: 'Tecnólogo em Desenvolvimento de Software Multiplataforma', en: 'Associate-level technology degree in Multiplatform Software Development' },
    place: 'Fatec Zona Leste',
    text: null,
  },
];
