import auralithUiImage from './assets/project-auralith-ui-real.png'
import auralithStackImage from './assets/project-auralith-stack.svg'
import contadoImage from './assets/project-contado-real.png'
import shellnodImage from './assets/project-shellnod-real.png'
import shellnodCover from './assets/project-shellnod-devices.png'
import devtechLandingImage from './assets/project-devtech-real.png'

export type Language = 'pt' | 'en'

export type SiteContent = {
  meta: {
    title: string
  }
  themeLabels: Record<'system' | 'light' | 'dark', string>
  languageLabel: string
  languageOptions: Record<Language, string>
  nav: {
    menuLabel: string
    home: string
    projects: string
    experience: string
    about: string
    services: string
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
    photoAlt: string
    paragraphs: string[]
    facts: Array<{ label: string; value: string }>
  }
  stackSection: {
    title: string
    intro: string
    alsoLabel: string
    groups: Array<{
      title: string
      description: string
      main: string[]
      also: string[]
    }>
  }
  experienceSection: {
    label: string
    title: string
    items: Array<{
      company: string
      role: string
      period: string
      products: Array<{
        name: string
        description: string
        links: Array<{ label: string; url: string }>
      }>
    }>
  }
  servicesSection: {
    label: string
    title: string
    intro: string
    groups: Array<{
      title: string
      items: Array<{ title: string; description: string }>
      link: { label: string; url: string }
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
      /** Só os aparelhos, para o cartão do projeto principal */
      cover?: string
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
    text: string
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
      menuLabel: 'Menu principal',
      home: 'Início',
      projects: 'Projetos',
      experience: 'Experiência',
      about: 'Sobre',
      services: 'Serviços',
      contact: 'Contato',
    },
    hero: {
      label: 'Portfólio',
      badge: 'Disponível para novos projetos',
      role: 'Desenvolvedor Full Stack',
      rotatingPrefix: 'Crio',
      rotatingWords: ['interfaces marcantes', 'APIs confiáveis', 'design systems', 'sites que convertem'],
      description: 'Do layout ao deploy: React, TypeScript e Node.js para tirar ideias do papel com código organizado e cara de produto.',
      proof: ['2 pacotes publicados no npm', 'Front-end e back-end no mesmo projeto', 'Responsivo do desktop ao celular'],
      primaryCta: 'Ver projetos',
      secondaryCta: 'Falar no WhatsApp',
      technologiesAriaLabel: 'Principais tecnologias',
    },
    about: {
      label: 'Sobre mim',
      title: 'Eu cuido do produto inteiro',
      photoAlt: 'Foto de Danilo Pontes',
      paragraphs: [
        'Sou Danilo, desenvolvedor full stack em Belém do Pará. Faço a tela que a pessoa usa, o servidor por trás dela e o aplicativo no celular.',
        'No Grupo FRZ trabalho no zTeams e no aplicativo do zSales. Nas horas livres crio meus próprios produtos: o ShellNod, o Contado e a biblioteca Auralith UI.',
      ],
      facts: [
        { label: 'Hoje', value: 'Full stack no Grupo FRZ' },
        { label: 'Onde moro', value: 'Belém, Pará' },
        { label: 'Projeto principal', value: 'ShellNod' },
      ],
    },
    stackSection: {
      title: 'Com o que eu trabalho',
      intro: 'Em destaque, o que mais uso.',
      alsoLabel: 'Também uso',
      groups: [
        {
          title: 'Sites e sistemas',
          description: 'Telas rápidas e fáceis de usar, no computador e no celular.',
          main: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'TanStack Query'],
          also: ['JavaScript', 'TanStack Router', 'Zustand', 'Zod', 'Tiptap', 'React Flow', 'Three.js', 'Material UI'],
        },
        {
          title: 'Aplicativos',
          description: 'Apps para Android, iPhone e computador.',
          main: ['React Native', 'Expo', 'Electron'],
          also: ['Expo Router', 'Reanimated', 'Expo Notifications', 'EAS', 'Capacitor'],
        },
        {
          title: 'Servidor e dados',
          description: 'A parte que guarda, protege e entrega as informações.',
          main: ['Python', 'Django', 'Node.js', 'PostgreSQL', 'Supabase'],
          also: ['Django REST Framework', 'Express', 'MySQL', 'Redis', 'JWT', 'OpenAPI', 'Webhooks', 'C#'],
        },
        {
          title: 'Tempo real',
          description: 'Chamadas de vídeo e mensagens que chegam na hora.',
          main: ['LiveKit', 'WebRTC', 'WebSockets'],
          also: ['Twilio', 'Django Channels'],
        },
        {
          title: 'Qualidade e entrega',
          description: 'Testes automáticos antes de cada versão ir para o ar.',
          main: ['Playwright', 'Vitest', 'Pytest', 'Docker', 'GitHub Actions'],
          also: ['Jest', 'MSW', 'Sentry', 'Git'],
        },
        {
          title: 'Inteligência artificial',
          description: 'Ferramentas para trabalhar com agentes de código, como o ShellNod.',
          main: ['MCP', 'Claude Code', 'Codex'],
          also: ['OpenCode'],
        },
      ],
    },
    experienceSection: {
      label: 'Experiência',
      title: 'Onde trabalho e o que já entreguei',
      items: [
        {
          company: 'Grupo FRZ',
          role: 'Desenvolvedor full stack',
          period: 'Desde outubro de 2026',
          products: [
            {
              name: 'zTeams',
              description: 'Trabalho no produto inteiro: servidor em Python e Django, site em React e aplicativo em React Native.',
              links: [{ label: 'Site', url: 'https://zteams.com.br/' }, { label: 'App Store', url: 'https://apps.apple.com/br/app/zteams/id6822336415' }, { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.zteams.app' }],
            },
            {
              name: 'App do zSales CRM',
              description: 'Aplicativo para Android e iPhone, em React Native e Expo.',
              links: [{ label: 'App Store', url: 'https://apps.apple.com/br/app/zsales/id6822338190' }, { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.zsales.app' }],
            },
          ],
        },
        {
          company: 'Febracis',
          role: 'Desenvolvedor front-end',
          period: 'Abril de 2025 a outubro de 2026',
          products: [
            {
              name: 'zSales CRM',
              description: 'Desenvolvi as telas do zSales na web, em React e TypeScript.',
              links: [{ label: 'Site', url: 'https://zsales.com.br/' }],
            },
          ],
        },
      ],
    },
    servicesSection: {
      label: 'Serviços',
      title: 'Também atendo empresas',
      intro: 'Pela DevTech, minha marca de serviços, desenvolvo sistemas e cuido da informática do dia a dia.',
      groups: [
        {
          title: 'Desenvolvimento',
          items: [
            { title: 'Sistemas sob medida', description: 'Um sistema feito para a rotina da sua equipe, no lugar de planilhas soltas.' },
            { title: 'Painéis e automações', description: 'Os números em uma tela só e menos trabalho repetido à mão.' },
            { title: 'Sites e aplicativos', description: 'Do site da empresa ao app no celular do cliente.' },
          ],
          link: { label: 'Pedir um orçamento', url: '#contato' },
        },
        {
          title: 'Suporte de TI',
          items: [
            { title: 'Suporte técnico', description: 'Ajuda com computadores, impressoras e programas, a distância ou no local.' },
            { title: 'Rede e Wi-Fi', description: 'Instalação e manutenção para reduzir quedas e lentidão.' },
            { title: 'Backup e segurança', description: 'Cópias dos arquivos e controle de quem acessa o quê.' },
          ],
          link: { label: 'Conhecer a DevTech', url: 'https://danilodg.github.io/devtech-landing/?lang=pt' },
        },
      ],
    },
    projectsSection: {
      label: 'Projetos',
      title: 'Projetos reais que já desenvolvi',
      featuredLabel: 'Meu projeto principal',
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
          title: 'ShellNod - central para agentes de código',
          type: 'Em breve',
          summary: 'Reúne Claude Code, Codex e OpenCode e chama você quando um agente pergunta ou termina.',
          image: shellnodImage,
          cover: shellnodCover,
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
      ],
    },
    contact: {
      label: 'Contato',
      title: 'Vamos conversar',
      intro: 'Tem uma vaga, um projeto ou uma dúvida? Me chame por onde for mais fácil para você.',
      whatsappCta: 'Falar no WhatsApp',
      whatsappMessage: 'Olá, Danilo! Vi seu portfólio e quero conversar.',
      emailCta: 'Enviar e-mail',
      subjectValue: 'Novo contato pelo portfólio',
      formLabels: {
        name: 'Nome',
        email: 'E-mail',
        phone: 'Telefone (opcional)',
        subject: 'Assunto',
        message: 'Mensagem',
      },
      placeholders: {
        name: 'Seu nome',
        email: 'voce@email.com',
        phone: '(11) 99999-9999',
        subject: 'Sobre o que você quer conversar?',
        message: 'Conte o que você precisa',
      },
      status: {
        idle: '',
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
      text: 'Danilo Pontes · Desenvolvedor full stack · Belém, Pará',
    },
    stage: {
      browserLabel: 'Meus projetos',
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
      menuLabel: 'Main menu',
      home: 'Home',
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      label: 'Portfolio',
      badge: 'Available for new projects',
      role: 'Full Stack Developer',
      rotatingPrefix: 'I build',
      rotatingWords: ['standout interfaces', 'reliable APIs', 'design systems', 'sites that convert'],
      description: 'From layout to deploy: React, TypeScript, and Node.js to turn ideas into products with organized code and a polished feel.',
      proof: ['2 packages published on npm', 'Front-end and back-end in the same project', 'Responsive from desktop to mobile'],
      primaryCta: 'View projects',
      secondaryCta: 'Chat on WhatsApp',
      technologiesAriaLabel: 'Core technologies',
    },
    about: {
      label: 'About me',
      title: 'I take care of the whole product',
      photoAlt: 'Photo of Danilo Pontes',
      paragraphs: [
        'I am Danilo, a full stack developer based in Belém, Brazil. I build the screen people use, the server behind it and the app on their phone.',
        'At Grupo FRZ I work on zTeams and on the zSales mobile app. In my free time I build my own products: ShellNod, Contado and the Auralith UI library.',
      ],
      facts: [
        { label: 'Now', value: 'Full stack at Grupo FRZ' },
        { label: 'Based in', value: 'Belém, Brazil' },
        { label: 'Main project', value: 'ShellNod' },
      ],
    },
    stackSection: {
      title: 'What I work with',
      intro: 'Highlighted, what I use the most.',
      alsoLabel: 'I also use',
      groups: [
        {
          title: 'Websites and systems',
          description: 'Fast, easy-to-use screens on desktop and mobile.',
          main: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'TanStack Query'],
          also: ['JavaScript', 'TanStack Router', 'Zustand', 'Zod', 'Tiptap', 'React Flow', 'Three.js', 'Material UI'],
        },
        {
          title: 'Apps',
          description: 'Apps for Android, iPhone and desktop.',
          main: ['React Native', 'Expo', 'Electron'],
          also: ['Expo Router', 'Reanimated', 'Expo Notifications', 'EAS', 'Capacitor'],
        },
        {
          title: 'Server and data',
          description: 'The part that stores, protects and delivers information.',
          main: ['Python', 'Django', 'Node.js', 'PostgreSQL', 'Supabase'],
          also: ['Django REST Framework', 'Express', 'MySQL', 'Redis', 'JWT', 'OpenAPI', 'Webhooks', 'C#'],
        },
        {
          title: 'Real time',
          description: 'Video calls and messages that arrive instantly.',
          main: ['LiveKit', 'WebRTC', 'WebSockets'],
          also: ['Twilio', 'Django Channels'],
        },
        {
          title: 'Quality and delivery',
          description: 'Automated tests before every release goes live.',
          main: ['Playwright', 'Vitest', 'Pytest', 'Docker', 'GitHub Actions'],
          also: ['Jest', 'MSW', 'Sentry', 'Git'],
        },
        {
          title: 'Artificial intelligence',
          description: 'Tools for working with coding agents, like ShellNod.',
          main: ['MCP', 'Claude Code', 'Codex'],
          also: ['OpenCode'],
        },
      ],
    },
    experienceSection: {
      label: 'Experience',
      title: 'Where I work and what I have shipped',
      items: [
        {
          company: 'Grupo FRZ',
          role: 'Full stack developer',
          period: 'Since October 2026',
          products: [
            {
              name: 'zTeams',
              description: 'I work across the whole product: Python and Django back end, React web app and React Native mobile app.',
              links: [{ label: 'Site', url: 'https://zteams.com.br/' }, { label: 'App Store', url: 'https://apps.apple.com/br/app/zteams/id6822336415' }, { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.zteams.app' }],
            },
            {
              name: 'zSales CRM app',
              description: 'Android and iPhone app built with React Native and Expo.',
              links: [{ label: 'App Store', url: 'https://apps.apple.com/br/app/zsales/id6822338190' }, { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.zsales.app' }],
            },
          ],
        },
        {
          company: 'Febracis',
          role: 'Front-end developer',
          period: 'April 2025 to October 2026',
          products: [
            {
              name: 'zSales CRM',
              description: 'I built the zSales web interface with React and TypeScript.',
              links: [{ label: 'Site', url: 'https://zsales.com.br/' }],
            },
          ],
        },
      ],
    },
    servicesSection: {
      label: 'Services',
      title: 'I also work with companies',
      intro: 'Through DevTech, my services brand, I build systems and take care of day-to-day IT.',
      groups: [
        {
          title: 'Development',
          items: [
            { title: 'Custom systems', description: 'A system built around your team’s routine instead of scattered spreadsheets.' },
            { title: 'Dashboards and automation', description: 'Your numbers on one screen and less repetitive manual work.' },
            { title: 'Websites and apps', description: 'From the company website to the app on your customer’s phone.' },
          ],
          link: { label: 'Request a quote', url: '#contato' },
        },
        {
          title: 'IT support',
          items: [
            { title: 'Technical support', description: 'Help with computers, printers and software, remotely or on site.' },
            { title: 'Network and Wi-Fi', description: 'Setup and maintenance to reduce outages and slowdowns.' },
            { title: 'Backup and security', description: 'File backups and control over who can access what.' },
          ],
          link: { label: 'Visit DevTech', url: 'https://danilodg.github.io/devtech-landing/?lang=en' },
        },
      ],
    },
    projectsSection: {
      label: 'Projects',
      title: 'Real projects I have built',
      featuredLabel: 'My main project',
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
          title: 'ShellNod - a hub for coding agents',
          type: 'Coming soon',
          summary: 'Brings Claude Code, Codex and OpenCode together and calls you when an agent asks or finishes.',
          image: shellnodImage,
          cover: shellnodCover,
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
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Let’s talk',
      intro: 'Have a job opening, a project or a question? Reach out whichever way is easiest for you.',
      whatsappCta: 'Chat on WhatsApp',
      whatsappMessage: 'Hi Danilo! I found your portfolio and would like to talk.',
      emailCta: 'Send an email',
      subjectValue: 'New contact from portfolio',
      formLabels: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone (optional)',
        subject: 'Subject',
        message: 'Message',
      },
      placeholders: {
        name: 'Your name',
        email: 'you@email.com',
        phone: '+1 (555) 123-4567',
        subject: 'What would you like to talk about?',
        message: 'Tell me what you need',
      },
      status: {
        idle: '',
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
      text: 'Danilo Pontes · Full stack developer · Belém, Brazil',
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
