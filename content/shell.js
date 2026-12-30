// Conteúdo do terminal simulado. Os "cat" dos projetos vêm de projects.js.
export const help = [
  { cmd: 'whoami', text: { pt: 'Quem é o Kaique', en: 'Who Kaique is' } },
  { cmd: 'ls', text: { pt: 'Lista projetos e arquivos', en: 'Lists projects and files' } },
  { cmd: 'cat sislab', text: { pt: 'Abre um item da lista', en: 'Opens an item from the list' } },
  { cmd: 'npm test', text: { pt: 'Resumo dos testes dos projetos', en: 'Summary of the project tests' } },
  { cmd: 'curl /hire', text: { pt: 'Contato para vagas', en: 'Contact for job openings' } },
  { cmd: 'quests', text: { pt: 'Mostra XP, nível e missões', en: 'Shows XP, level and quests' } },
  { cmd: 'clear', text: { pt: 'Limpa o terminal', en: 'Clears the terminal' } },
];

export const shortcuts = ['help', 'ls', 'npm test', 'curl /hire', 'quests'];

export const whoami = [
  { pt: 'Desenvolvedor backend. Estagiário na Compass UOL, no programa de fellowship da AI/R.', en: 'Backend developer. Intern at Compass UOL, in the AI/R fellowship program.' },
  { pt: 'Stack: Node.js, TypeScript, Express, MySQL, Java e Spring Boot.', en: 'Stack: Node.js, TypeScript, Express, MySQL, Java and Spring Boot.' },
  { pt: 'Fatec Zona Leste, 6º semestre. Dois artigos aceitos, um já publicado.', en: 'Fatec Zona Leste, sixth semester. Two papers accepted, one already published.' },
];

// Só entram aqui testes que existem nos repositórios públicos.
export const tests = [
  { name: 'tattooflow', text: { pt: 'mais de 300 testes automatizados, no GitHub Actions', en: 'more than 300 automated tests, on GitHub Actions' } },
  { name: 'steam-node-lab', text: { pt: 'a mesma suíte de contrato em 11 implementações', en: 'the same contract suite on 11 implementations' } },
  { name: 'project-manager-api', text: { pt: '27 cenários em uma collection do Postman', en: '27 scenarios in a Postman collection' } },
];

export const quests = {
  inspector: { xp: 15, title: { pt: 'Inspetor de API', en: 'API Inspector' }, text: { pt: 'Abra /stack ou /projects', en: 'Open /stack or /projects' } },
  recon: { xp: 15, title: { pt: 'Reconhecimento', en: 'Recon' }, text: { pt: 'Use whoami ou ls', en: 'Use whoami or ls' } },
  tests: { xp: 25, title: { pt: 'Tudo verde', en: 'All green' }, text: { pt: 'Rode npm test', en: 'Run npm test' } },
  architect: { xp: 20, title: { pt: 'Arquiteto curioso', en: 'Curious architect' }, text: { pt: 'Use cat em um projeto ou abra uma arquitetura', en: 'Use cat on a project or open an architecture' } },
  recruiter: { xp: 25, title: { pt: 'Match de contratação', en: 'Hiring match' }, text: { pt: 'Use curl /hire ou copie o e-mail', en: 'Use curl /hire or copy the email' } },
  security: { xp: 20, title: { pt: 'Guardião ACID', en: 'ACID guardian' }, text: { pt: 'Tente virar administrador', en: 'Try to become an administrator' } },
};

// Do menor para o maior; vale o último nível alcançado.
export const ranks = [
  { xp: 0, name: { pt: 'Visitante', en: 'Visitor' } },
  { xp: 50, name: { pt: 'Explorador Backend', en: 'Backend Explorer' } },
  { xp: 100, name: { pt: 'Arquiteto', en: 'Architect' } },
];
