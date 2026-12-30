// Dados que não mudam com o idioma.
export const profile = {
  email: 'kaiquecaitano334@gmail.com',
  whatsapp: '5511958304523', // país + DDD + número, só dígitos
  github: 'https://github.com/kaique12santos',
  linkedin: 'https://www.linkedin.com/in/kaiquecaitanodev',
  paper: 'https://revista.fateczl.edu.br/index.php/engetec_revista/article/view/484',
  tattooflow: 'https://github.com/kaique12santos/TatooFlow',
  // Endereço do perfil público no Credly. Com null, o botão some.
  credly: 'https://www.credly.com/users/kaique-santos.9dc910a8',
  aiNotes: 'https://github.com/kaique12santos/IA-LAB',
  // Para atualizar o currículo, troque o PDF mantendo o nome. Com null, os botões somem.
  resume: '/Kaique-Caitano-Curriculo.pdf',
};

// Código mostrado no editor do topo. Os tipos da interface são montados a partir dos dados.
export const terminal = {
  profile: {
    name: 'Kaique Caitano',
    role: 'Backend Developer',
    internship: 'Compass UOL · AI/R',
    stack: ['Node.js', 'TypeScript', 'Java'],
    focus: ['APIs', { pt: 'Banco de dados', en: 'Databases' }, { pt: 'Documentação', en: 'Documentation' }],
    openTo: { pt: 'Estágio / Júnior', en: 'Internship / Junior' },
  },
  stack: {
    backend: ['Node.js', 'TypeScript', 'Express', 'NestJS', 'Java', 'Spring Boot'],
    database: ['MySQL', 'MongoDB', 'SQLite', 'Oracle'],
    testing: ['JUnit', 'Vitest', 'Postman'],
    devops: ['Docker', 'GitHub Actions'],
  },
  projects: ['SisLab', 'TattooFlow', 'SGPI 2.0', 'Steam Node Lab', 'Project Manager API', 'Events API'],
};
