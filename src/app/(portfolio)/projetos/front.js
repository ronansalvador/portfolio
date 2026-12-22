export const frontProjects = [
  {
    id: 1,
    title: 'Thaís Quiropraxia',
    description:
      'Site institucional responsivo com apresentação de serviços, informações de atendimento e fluxo de contato e agendamento pelo WhatsApp.',
    link: 'https://github.com/ronansalvador/thaisquiropraxia',
    deploy: 'https://thaisquiropraxia.vercel.app/',
    image: '/project-thais-cover.svg',
    imageAlt: 'Ilustração conceitual do site institucional de quiropraxia',
    imageIsIllustration: true,
    category: 'Site institucional',
    stacks: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Gafieira da Ladeira',
    description:
      'Sistema de apoio à operação com gestão de clientes, produtos, eventos, comandas e relatórios, com autenticação e persistência em banco de dados.',
    link: 'https://github.com/ronansalvador/ladeira',
    image: '/project-ladeira-cover.svg',
    imageAlt:
      'Ilustração conceitual do painel de gestão do sistema Gafieira da Ladeira',
    imageIsIllustration: true,
    category: 'Sistema web',
    stacks: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 3,
    title: 'Integração com modelos de IA',
    description:
      'API em TypeScript com Fastify que recebe perguntas, valida requisições e encaminha chamadas a modelos de linguagem via OpenRouter.',
    link: 'https://github.com/ronansalvador/smart-model-router-gateway',
    image: '/project-ai-cover.svg',
    imageAlt:
      'Ilustração conceitual de uma interface de roteamento para modelos de IA',
    imageIsIllustration: true,
    category: 'API & Inteligência Artificial',
    stacks: ['Node.js', 'TypeScript', 'Fastify', 'OpenRouter'],
  },
  {
    id: 4,
    title: 'App de Receitas',
    description:
      'Aplicação desenvolvida em equipe para buscar, filtrar e favoritar receitas, além de acompanhar o preparo de comidas e bebidas.',
    link: 'https://github.com/ronansalvador/projeto-app-receitas',
    deploy: 'https://projeto-app-receitas-sigma.vercel.app/',
    image: '/app-receitas.svg',
    imageAlt: 'Marca gráfica do aplicativo de receitas',
    category: 'Aplicação em equipe',
    stacks: ['React', 'Redux', 'Context API', 'JavaScript'],
  },
]
