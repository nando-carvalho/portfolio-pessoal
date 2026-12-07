export const portfolio = {
  nome: {
    completo: 'Luiz Fernando de Carvalho',
    exibicao: 'Fernando Carvalho',
    foto: '/foto-perfil.webp',
  },
  apresentacao: {
    destaque: 'OLÁ, EU SOU FERNANDO',
    titulo: 'Engenharia de software.',
    subtitulo: 'Cloud & APIs.',
    resumo:
      'Sou Luiz Fernando de Carvalho. Trabalho com Google Cloud, Apigee e integrações para conectar sistemas e transformar necessidades em soluções.',
    assinaturaTecnica: [
      { id: 'google-cloud', label: 'Google Cloud' },
      { id: 'apigee', label: 'Apigee' },
      { id: 'javascript', label: 'JavaScript' },
    ],
    legenda: 'Software · Cloud · APIs',
  },
  sobre:
    'Atuo com desenvolvimento de software e soluções em nuvem, com foco em APIs e integrações. Este espaço reúne meus projetos, aprendizados e experiências com tecnologia.',
  competencias: [
    { id: 'google-cloud', label: 'Google Cloud' },
    { id: 'apigee', label: 'Apigee' },
    { id: 'integracao-apis', label: 'Integração de APIs' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'governanca-ia', label: 'Governança de IA' },
  ],
  projetos: [
    {
      id: 'semana-santa-sjdr',
      titulo: 'Semana Santa SJDR',
      descricao:
        'Nova versão do projeto do meu TCC em Ciência da Computação, agora com tecnologias atuais e inteligência artificial. Começou com foco em estudos e tem a intenção de ser publicado para uso público.',
      tecnologias: 'Inteligência artificial • Stack em evolução',
      status: 'Em andamento',
    },
    {
      id: 'portfolio-pessoal',
      titulo: 'Meu portfólio pessoal',
      descricao:
        'Site pessoal com React e Vite, publicado no Firebase Hosting com deploy automatizado via GitHub Actions.',
      tecnologias: 'React • Vite • Firebase Hosting • GitHub Actions',
      status: 'Publicado',
    },
  ],
  contato: {
    convite: 'Acompanhe meu trabalho e vamos nos conectar no LinkedIn.',
    mensagem: 'Em breve, meus contatos estarão disponíveis aqui.',
  },
}

// Cada item deve ter label e url; use URLs únicas como chaves estáveis.
export const socialLinks = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/luiz-fernando-de-carvalho-6573ab32',
  },
]
