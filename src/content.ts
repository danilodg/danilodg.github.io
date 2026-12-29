import auralithUiImage from './assets/project-auralith-ui-real.png'
import auralithStackImage from './assets/project-auralith-stack.svg'
import contadoImage from './assets/project-contado-real.png'
import shellnodImage from './assets/project-shellnod-real.png'
import devtechLandingImage from './assets/project-devtech-real.png'
import landingTemplatesImage from './assets/project-landing-templates-real.png'

export type Language = 'pt' | 'en'

export type SiteContent = {
  meta: {
    title: string
  }
  themeLabels: Record<'system' | 'light' | 'dark', string>
  languageLabel: string
  languageOptions: Record<Language, string>
  nav: {
    about: string
    services: string
    projects: string
    contact: string
  }
  hero: {
    label: string
    badge: string
    role: string
    rotatingPrefix: string
    rotatingWords: string[]
    description: string
    proof: string[]
    primaryCta: string
    secondaryCta: string
    technologiesAriaLabel: string
  }
  about: {
    label: string
    title: string
    paragraphs: string[]
    items: Array<{
      title: string
      description: string
    }>
  }
  stackSection: {
    label: string
    title: string
    intro: string
    groups: Array<{
      title: string
      items: string[]
    }>
  }
  servicesSection: {
    label: string
    title: string
    items: Array<{
      title: string
      category: string
      description: string
      highlights: string[]
    }>
  }
  projectsSection: {
    label: string
    title: string
    featuredLabel: string
    viewMore: string
    closeModal: string
    cta: string
    items: Array<{
      title: string
      type: string
      summary: string
      image: string
      technologies: string[]
      details: string
      highlights: string[]
      projectUrl?: string
      repositoryUrl?: string
      npmUrl?: string
      projectLabel?: string
    }>
    openProjectLabel: string
    openRepositoryLabel: string
    openNpmLabel: string
    highlightsLabel: string
    technologiesLabel: string
    previousLabel: string
    nextLabel: string
  }
  contact: {
    label: string
    title: string
    intro: string
    responseTitle: string
    responseText: string
    focusTitle: string
    focusText: string
    directChannelTitle: string
    directChannelFallback: string
    whatsappCta: string
    whatsappMessage: string
    emailCta: string
    subjectValue: string
    formLabels: {
      name: string
      email: string
      phone: string
      subject: string
      message: string
    }
    placeholders: {
      name: string
      email: string
      phone: string
      subject: string
      message: string
    }
    status: {
      idle: string
      sending: string
      success: string
      error: string
      missingEmail: string
      submitError: string
    }
    submit: string
    submitting: string
  }
  footer: {
    label: string
    title: string
    description: string
    availability: string
    whatsappMessage: string
  }
  stage: {
    browserLabel: string
    githubLabel: string
    repos: string
    followers: string
    npmLabel: string
    version: string
    downloads: string
    liveLabel: string
  }
}

export const technologies = [
  'React',
  'React Native',
  'Expo',
  'TypeScript',
  'Node.js',
  'Python',
  'Django',
  'LiveKit',
  'WebRTC',
  'Twilio',
  'PostgreSQL',
  'Supabase',
  'Tailwind CSS',
  'Docker',
]

export const siteContent: Record<Language, SiteContent> = {
  pt: {
    meta: {
      title: 'Danilo Pontes | Desenvolvedor Full Stack',
    },
    themeLabels: {
      system: 'Sistema',
      light: 'Claro',
      dark: 'Escuro',
    },
    languageLabel: 'Idioma',
    languageOptions: {
      pt: 'PT',
      en: 'EN',
    },
    nav: {
      about: 'Home',
      services: 'Serviços',
      projects: 'Projetos',
      contact: 'Contato',
    },
    hero: {
      label: 'Portfólio',
      badge: 'Disponível para novos projetos',
      role: 'Desenvolvedor Full Stack',
      rotatingPrefix: 'Crio',
      rotatingWords: ['interfaces marcantes', 'APIs confiáveis', 'design systems', 'landing pages que convertem'],
      description: 'Do layout ao deploy: React, TypeScript e Node.js para tirar ideias do papel com código organizado e cara de produto.',
      proof: ['2 pacotes publicados no npm', 'Front-end e back-end no mesmo projeto', 'Responsivo do desktop ao celular'],
      primaryCta: 'Ver projetos',
      secondaryCta: 'Falar no WhatsApp',
      technologiesAriaLabel: 'Principais tecnologias',
    },
    about: {
      label: 'Sobre mim',
      title: 'Desenvolvimento sob medida com foco em clareza e resultado',
      paragraphs: [
        'Sou Danilo, desenvolvedor full stack com foco em criar produtos digitais que unem interface forte, organização técnica e boa experiência de uso.',
        'Hoje sou desenvolvedor full stack no Grupo FRZ, onde trabalho no zTeams (backend em Python/Django, front-end em React e app mobile em React Native/Expo) e no app mobile do zSales CRM.',
        'Fora do trabalho, mantenho projetos abertos como a biblioteca Auralith UI e o CLI create-auralith-app, publicados no npm.',
      ],
      items: [
        { title: 'Front-end', description: 'React, TypeScript, interfaces responsivas' },
        { title: 'Back-end', description: 'Node.js, APIs, integrações e regras de negócio' },
        { title: 'Mobile', description: 'React Native, Expo, apps Android e iOS' },
      ],
    },
    stackSection: {
      label: 'Tecnologias',
      title: 'Ferramentas que uso no dia a dia',
      intro: 'Do front ao mobile, de chamadas de vídeo em tempo real ao banco de dados: tecnologias que já usei em produtos reais.',
      groups: [
        { title: 'Front-end', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'TanStack Router', 'Zustand', 'Zod', 'Tiptap', 'React Flow', 'Three.js', 'Material UI'] },
        { title: 'Mobile', items: ['React Native', 'Expo', 'Expo Router', 'Reanimated', 'Expo Notifications', 'EAS'] },
        { title: 'Tempo real, áudio e vídeo', items: ['LiveKit', 'WebRTC', 'Twilio', 'WebSockets', 'Django Channels', 'Redis'] },
        { title: 'Back-end e APIs', items: ['Node.js', 'Express', 'Python', 'Django', 'Django REST Framework', 'JWT', 'OpenAPI', 'C#'] },
        { title: 'Banco de dados', items: ['PostgreSQL', 'MySQL', 'Supabase'] },
        { title: 'Qualidade e entrega', items: ['Vitest', 'Jest', 'Playwright', 'Pytest', 'MSW', 'Docker', 'GitHub Actions', 'Sentry', 'Git'] },
        { title: 'IA e integrações', items: ['MCP (Model Context Protocol)', 'APIs REST', 'Webhooks'] },
      ],
    },
    servicesSection: {
      label: 'Serviços',
      title: 'Soluções que posso desenvolver para o seu negócio ou produto',
      items: [
        {
          title: 'Plataformas web sob medida',
          category: 'Full stack',
          description: 'Aplicações com front moderno, API organizada e foco em experiência clara para o usuário.',
          highlights: ['Arquitetura escalável', 'Fluxos claros', 'Entrega responsiva'],
        },
        {
          title: 'Dashboards e integrações',
          category: 'Dados e automação',
          description: 'Painéis visuais, formulários inteligentes e integrações para transformar processos em fluxos simples.',
          highlights: ['Visão operacional', 'Integrações conectadas', 'Automação de tarefas'],
        },
        {
          title: 'Interfaces responsivas',
          category: 'UI engineering',
          description: 'Layouts pensados para desktop e mobile com desempenho, consistência visual e navegação objetiva.',
          highlights: ['Performance visual', 'Consistência mobile', 'Navegação objetiva'],
        },
      ],
    },
    projectsSection: {
      label: 'Projetos',
      title: 'Projetos reais que já desenvolvi',
      featuredLabel: 'Projeto em destaque',
      viewMore: 'Ver mais detalhes',
      closeModal: 'Fechar modal',
      cta: 'Quero um projeto nesse nível',
      openProjectLabel: 'Ver projeto',
      openRepositoryLabel: 'Ver repositório',
      openNpmLabel: 'Ver no npm',
      highlightsLabel: 'Destaques',
      technologiesLabel: 'Tecnologias',
      previousLabel: 'Projeto anterior',
      nextLabel: 'Próximo projeto',
      items: [
        {
          title: 'Contado - finanças pessoais no celular e no computador',
          type: 'App grátis',
          summary: 'App grátis que mostra quanto sobrou no mês. No Android, o aviso do banco vira lançamento com um toque.',
          image: contadoImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Capacitor', 'Vitest'],
          details: 'Criei o Contado para responder quanto sobra depois das contas. Ele lê os avisos do banco no Android, liga o celular ao computador por QR e funciona sem criar conta e sem nuvem.',
          projectUrl: 'https://danilodg.github.io/contado-app/',
          projectLabel: 'Ver site',
          highlights: [
            'Compra ou Pix registrado a partir do aviso do banco',
            'Celular e computador ligados por QR',
            'Sem cadastro, sem senha do banco e com bloqueio por digital no Android',
          ],
        },
        {
          title: 'ShellNod - central para agentes de código',
          type: 'Em breve',
          summary: 'Reúne Claude Code, Codex e OpenCode e chama você quando um agente pergunta ou termina.',
          image: shellnodImage,
          technologies: ['Electron', 'Node.js', 'React Native', 'Expo', 'WebSockets'],
          details: 'Estou criando o ShellNod para quem trabalha com vários agentes ao mesmo tempo. Quando o Claude Code ou o Codex pergunta, um cartão abre na tela e a resposta sai dali ou do celular. Para Windows e Linux, com app para Android.',
          projectUrl: 'https://danilodg.github.io/shellnod/',
          projectLabel: 'Ver site',
          highlights: [
            'Perguntas do Claude Code e do Codex respondidas por cartão',
            'Todos os terminais numa tela só, em colunas ou grade',
            'O agente continua mesmo com o programa fechado',
          ],
        },
        {
          title: 'Auralith UI - biblioteca de componentes React',
          type: 'Design system',
          summary: 'Biblioteca publicada no npm com componentes, tokens visuais e documentação integrada.',
          image: auralithUiImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'npm'],
          details: 'Criei uma biblioteca de UI reutilizável com foco em consistência visual, produtividade e composição de interfaces modernas.',
          projectUrl: 'https://danilodg.github.io/auralith-ui/?lang=pt',
          repositoryUrl: 'https://github.com/danilodg/auralith-ui',
          npmUrl: 'https://www.npmjs.com/package/auralith-ui',
          projectLabel: 'Ver documentação',
          highlights: [
            'Pacote publicado como auralith-ui no npm',
            'Componentes prontos como Button, Input, Card, Modal e SideRail',
            'Base com tokens e estilos para manter consistência entre projetos',
          ],
        },
        {
          title: 'Auralith Stack - CLI e templates React',
          type: 'Developer tooling',
          summary: 'Stack para iniciar projetos React com CLI, templates prontos e Auralith UI já integrado.',
          image: auralithStackImage,
          technologies: ['Node.js', 'TypeScript', 'React', 'Vite', 'npm'],
          details: 'Criei o Auralith Stack para acelerar o início de novos produtos com uma base consistente. A CLI create-auralith-app gera projetos a partir de templates (landing e dashboard) com estrutura pronta, Auralith UI configurado e guia de deploy.',
          npmUrl: 'https://www.npmjs.com/package/create-auralith-app',
          repositoryUrl: 'https://github.com/danilodg/auralith-stack',
          highlights: [
            'CLI create-auralith-app publicada no npm',
            'Templates landing e dashboard prontos para uso',
            'Padrão de pastas e deploy (GitHub Pages/Vercel)',
          ],
        },
        {
          title: 'DevTech - landing page de suporte e software',
          type: 'Landing page',
          summary: 'Landing page para captação de contatos de suporte técnico e soluções de software, com formulário integrado.',
          image: devtechLandingImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
          details: 'Desenvolvi uma landing page comercial para a DevTech com foco em apresentação de serviços, credibilidade e geração de leads. O formulário de contato envia os dados para o Supabase, facilitando o acompanhamento dos pedidos.',
          projectUrl: 'https://danilodg.github.io/devtech-landing/',
          repositoryUrl: 'https://github.com/danilodg/devtech-landing',
          projectLabel: 'Ver projeto',
          highlights: [
            'Seções de serviços, diferenciais e chamada para ação',
            'Captura de leads integrada ao Supabase',
            'Layout responsivo com identidade visual própria',
          ],
        },
        {
          title: 'Landing Pages Templates',
          type: 'Builder web',
          summary: 'Projeto para criar landing pages com wizard em etapas, temas visuais e preview em tempo real.',
          image: landingTemplatesImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Material UI'],
          details: 'Desenvolvi um construtor de landing pages com configuração guiada, variações de layout e personalização visual para acelerar entregas.',
          repositoryUrl: 'https://github.com/danilodg/landing-pages-templates',
          highlights: [
            'Wizard com etapas de negócio, estilo, layout e conteúdo',
            'Preview dinâmico da landing com seções completas',
            'Arquitetura pronta para evoluir novos templates',
          ],
        },
      ],
    },
    contact: {
      label: 'Contato',
      title: 'Vamos transformar sua ideia em projeto',
      intro: 'Se você quer tirar um projeto do papel, melhorar um sistema atual ou criar uma interface com presença mais forte, me envie uma mensagem.',
      responseTitle: 'Resposta',
      responseText: 'Retorno por email com alinhamento inicial e próximos passos.',
      focusTitle: 'Foco',
      focusText: 'Sites profissionais, sistemas web, APIs e melhorias visuais.',
      directChannelTitle: 'Canal direto',
      directChannelFallback: 'Configure seu email para ativar o envio real.',
      whatsappCta: 'Falar no WhatsApp',
      whatsappMessage: 'Olá, Danilo! Vi seu portfólio e quero conversar sobre um projeto.',
      emailCta: 'Enviar email',
      subjectValue: 'Novo contato pelo portfólio',
      formLabels: {
        name: 'Nome',
        email: 'Email',
        phone: 'Telefone',
        subject: 'Assunto',
        message: 'Mensagem',
      },
      placeholders: {
        name: 'Seu nome',
        email: 'voce@email.com',
        phone: '(11) 99999-9999',
        subject: 'Sobre o que você quer conversar?',
        message: 'Me conte um pouco sobre seu projeto',
      },
      status: {
        idle: 'Preencha os campos para enviar sua mensagem.',
        sending: 'Enviando mensagem...',
        success: 'Mensagem enviada com sucesso. Vou te responder em breve.',
        error: 'O envio falhou. Tente novamente em alguns instantes.',
        missingEmail: 'Defina `VITE_CONTACT_EMAIL` para ativar o envio automático do formulário.',
        submitError: 'Não foi possível enviar agora.',
      },
      submit: 'Enviar mensagem',
      submitting: 'Enviando...',
    },
    footer: {
      label: 'Contato direto',
      title: 'Vamos conversar sobre o seu próximo projeto',
      description: 'Se você precisa de uma landing page, dashboard ou sistema web, eu posso te ajudar a transformar a ideia em uma entrega clara e bem resolvida.',
      availability: 'Disponível para novos projetos e freelas',
      whatsappMessage: 'Olá, Danilo! Vi seu portfólio e quero conversar sobre um projeto.',
    },
    stage: {
      browserLabel: 'Projetos em produção',
      githubLabel: 'GitHub',
      repos: 'Repositórios',
      followers: 'Seguidores',
      npmLabel: 'Pacote npm',
      version: 'Versão',
      downloads: 'Downloads/mês',
      liveLabel: 'ao vivo',
    },
  },
  en: {
    meta: {
      title: 'Danilo Pontes | Full Stack Developer',
    },
    themeLabels: {
      system: 'System',
      light: 'Light',
      dark: 'Dark',
    },
    languageLabel: 'Language',
    languageOptions: {
      pt: 'PT',
      en: 'EN',
    },
    nav: {
      about: 'Home',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      label: 'Portfolio',
      badge: 'Available for new projects',
      role: 'Full Stack Developer',
      rotatingPrefix: 'I build',
      rotatingWords: ['standout interfaces', 'reliable APIs', 'design systems', 'landing pages that convert'],
      description: 'From layout to deploy: React, TypeScript, and Node.js to turn ideas into products with organized code and a polished feel.',
      proof: ['2 packages published on npm', 'Front-end and back-end in the same project', 'Responsive from desktop to mobile'],
      primaryCta: 'View projects',
      secondaryCta: 'Chat on WhatsApp',
      technologiesAriaLabel: 'Core technologies',
    },
    about: {
      label: 'About me',
      title: 'Custom development focused on clarity and results',
      paragraphs: [
        'I am Danilo, a full stack developer focused on building digital products that combine strong interfaces, solid technical structure, and a smooth user experience.',
        'I currently work as a full stack developer at Grupo FRZ, on zTeams (Python/Django back end, React front end and a React Native/Expo mobile app) and on the zSales CRM mobile app.',
        'Outside work I maintain open source projects such as the Auralith UI component library and the create-auralith-app CLI, both published on npm.',
      ],
      items: [
        { title: 'Front-end', description: 'React, TypeScript, responsive interfaces' },
        { title: 'Back-end', description: 'Node.js, APIs, integrations, and business rules' },
        { title: 'Mobile', description: 'React Native, Expo, Android and iOS apps' },
      ],
    },
    stackSection: {
      label: 'Technologies',
      title: 'Tools I work with every day',
      intro: 'From front-end to mobile, from real-time video calls to databases: technologies I have used in real products.',
      groups: [
        { title: 'Front-end', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'TanStack Router', 'Zustand', 'Zod', 'Tiptap', 'React Flow', 'Three.js', 'Material UI'] },
        { title: 'Mobile', items: ['React Native', 'Expo', 'Expo Router', 'Reanimated', 'Expo Notifications', 'EAS'] },
        { title: 'Real-time, audio and video', items: ['LiveKit', 'WebRTC', 'Twilio', 'WebSockets', 'Django Channels', 'Redis'] },
        { title: 'Back-end and APIs', items: ['Node.js', 'Express', 'Python', 'Django', 'Django REST Framework', 'JWT', 'OpenAPI', 'C#'] },
        { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Supabase'] },
        { title: 'Quality and delivery', items: ['Vitest', 'Jest', 'Playwright', 'Pytest', 'MSW', 'Docker', 'GitHub Actions', 'Sentry', 'Git'] },
        { title: 'AI and integrations', items: ['MCP (Model Context Protocol)', 'APIs REST', 'Webhooks'] },
      ],
    },
    servicesSection: {
      label: 'Services',
      title: 'Solutions I can build for your business or product',
      items: [
        {
          title: 'Custom web platforms',
          category: 'Full stack',
          description: 'Applications with modern front-end, organized APIs, and a clear user experience.',
          highlights: ['Scalable architecture', 'Clear flows', 'Responsive delivery'],
        },
        {
          title: 'Dashboards and integrations',
          category: 'Data and automation',
          description: 'Visual dashboards, smart forms, and integrations that turn complex processes into simple flows.',
          highlights: ['Operational visibility', 'Connected integrations', 'Task automation'],
        },
        {
          title: 'Responsive interfaces',
          category: 'UI engineering',
          description: 'Layouts designed for desktop and mobile with performance, visual consistency, and clear navigation.',
          highlights: ['Visual performance', 'Mobile consistency', 'Clear navigation'],
        },
      ],
    },
    projectsSection: {
      label: 'Projects',
      title: 'Real projects I have built',
      featuredLabel: 'Featured project',
      viewMore: 'View more details',
      closeModal: 'Close modal',
      cta: 'I want a project at this level',
      openProjectLabel: 'Open project',
      openRepositoryLabel: 'View repository',
      openNpmLabel: 'View on npm',
      highlightsLabel: 'Highlights',
      technologiesLabel: 'Technologies',
      previousLabel: 'Previous project',
      nextLabel: 'Next project',
      items: [
        {
          title: 'Contado - personal finance on phone and computer',
          type: 'Free app',
          summary: 'A free app that shows how much is left this month. On Android, a bank notification becomes an entry with one tap.',
          image: contadoImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Capacitor', 'Vitest'],
          details: 'I built Contado to answer how much is left after the bills. It reads bank notifications on Android, pairs phone and computer with a QR code, and works with no account and no cloud.',
          projectUrl: 'https://danilodg.github.io/contado-app/',
          projectLabel: 'View site',
          highlights: [
            'Purchases and Pix transfers logged from bank notifications',
            'Phone and computer paired with a QR code',
            'No sign-up, no bank password, and fingerprint lock on Android',
          ],
        },
        {
          title: 'ShellNod - a hub for coding agents',
          type: 'Coming soon',
          summary: 'Brings Claude Code, Codex and OpenCode together and calls you when an agent asks or finishes.',
          image: shellnodImage,
          technologies: ['Electron', 'Node.js', 'React Native', 'Expo', 'WebSockets'],
          details: 'I am building ShellNod for people who run several agents at once. When Claude Code or Codex asks something, a card opens on screen and you answer right there or from your phone. For Windows and Linux, with an Android app.',
          projectUrl: 'https://danilodg.github.io/shellnod/',
          projectLabel: 'View site',
          highlights: [
            'Claude Code and Codex questions answered from a card',
            'Every terminal on one screen, in columns or a grid',
            'Agents keep running even when the app is closed',
          ],
        },
        {
          title: 'Auralith UI - React component library',
          type: 'Design system',
          summary: 'npm-published UI library with reusable components, visual tokens, and integrated documentation.',
          image: auralithUiImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'npm'],
          details: 'I built a reusable UI library focused on visual consistency, implementation speed, and modern interface composition.',
          projectUrl: 'https://danilodg.github.io/auralith-ui/?lang=en',
          repositoryUrl: 'https://github.com/danilodg/auralith-ui',
          npmUrl: 'https://www.npmjs.com/package/auralith-ui',
          projectLabel: 'Open documentation',
          highlights: [
            'Published package as auralith-ui on npm',
            'Ready-to-use components like Button, Input, Card, Modal, and SideRail',
            'Token-based style foundation for consistency across products',
          ],
        },
        {
          title: 'Auralith Stack - React CLI and templates',
          type: 'Developer tooling',
          summary: 'A stack to bootstrap React projects with a CLI, ready-made templates, and Auralith UI pre-integrated.',
          image: auralithStackImage,
          technologies: ['Node.js', 'TypeScript', 'React', 'Vite', 'npm'],
          details: 'I built Auralith Stack to speed up new product starts with a consistent foundation. The create-auralith-app CLI scaffolds projects from landing and dashboard templates with structure, Auralith UI setup, and deploy guidance.',
          npmUrl: 'https://www.npmjs.com/package/create-auralith-app',
          repositoryUrl: 'https://github.com/danilodg/auralith-stack',
          highlights: [
            'create-auralith-app CLI published on npm',
            'Ready-to-use landing and dashboard templates',
            'Folder conventions and deploy guides (GitHub Pages/Vercel)',
          ],
        },
        {
          title: 'DevTech - tech support and software landing page',
          type: 'Landing page',
          summary: 'A landing page for capturing tech support and software service leads, with an integrated contact form.',
          image: devtechLandingImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
          details: 'I built a commercial landing page for DevTech focused on service presentation, credibility, and lead generation. The contact form sends data to Supabase, making lead follow-up easier.',
          projectUrl: 'https://danilodg.github.io/devtech-landing/',
          repositoryUrl: 'https://github.com/danilodg/devtech-landing',
          projectLabel: 'View project',
          highlights: [
            'Services, value props, and clear call-to-action sections',
            'Lead capture integrated with Supabase',
            'Responsive layout with a distinct visual identity',
          ],
        },
        {
          title: 'Landing Pages Templates',
          type: 'Web builder',
          summary: 'A project to build landing pages with a guided wizard, visual styles, and real-time preview.',
          image: landingTemplatesImage,
          technologies: ['React', 'TypeScript', 'Vite', 'Material UI'],
          details: 'I developed a landing page builder with step-by-step configuration, layout variations, and visual customization to speed up deliveries.',
          repositoryUrl: 'https://github.com/danilodg/landing-pages-templates',
          highlights: [
            'Wizard with business type, style, layout, and content steps',
            'Dynamic landing preview with complete sections',
            'Architecture ready to evolve with new templates',
          ],
        },
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Let us turn your idea into a project',
      intro: 'If you want to launch a project, improve an existing system, or create an interface with stronger presence, send me a message.',
      responseTitle: 'Response',
      responseText: 'I reply by email with an initial alignment and next steps.',
      focusTitle: 'Focus',
      focusText: 'Professional websites, web systems, APIs, and visual improvements.',
      directChannelTitle: 'Direct channel',
      directChannelFallback: 'Configure your email to enable real submissions.',
      whatsappCta: 'Chat on WhatsApp',
      whatsappMessage: 'Hi Danilo! I found your portfolio and would like to talk about a project.',
      emailCta: 'Send an email',
      subjectValue: 'New contact from portfolio',
      formLabels: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        subject: 'Subject',
        message: 'Message',
      },
      placeholders: {
        name: 'Your name',
        email: 'you@email.com',
        phone: '+1 (555) 123-4567',
        subject: 'What would you like to talk about?',
        message: 'Tell me a bit about your project',
      },
      status: {
        idle: 'Fill in the fields to send your message.',
        sending: 'Sending message...',
        success: 'Message sent successfully. I will get back to you soon.',
        error: 'Sending failed. Please try again in a moment.',
        missingEmail: 'Set `VITE_CONTACT_EMAIL` to enable automatic form submissions.',
        submitError: 'Unable to send right now.',
      },
      submit: 'Send message',
      submitting: 'Sending...',
    },
    footer: {
      label: 'Direct contact',
      title: 'Let us talk about your next project',
      description: 'If you need a landing page, dashboard, or web system, I can help turn your idea into a clear and polished delivery.',
      availability: 'Available for new projects and freelance work',
      whatsappMessage: 'Hi Danilo! I found your portfolio and would like to talk about a project.',
    },
    stage: {
      browserLabel: 'Live projects',
      githubLabel: 'GitHub',
      repos: 'Repositories',
      followers: 'Followers',
      npmLabel: 'npm package',
      version: 'Version',
      downloads: 'Downloads/month',
      liveLabel: 'live',
    },
  },
}
