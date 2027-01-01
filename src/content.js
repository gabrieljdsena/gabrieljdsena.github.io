export const links = {
  email: 'gabrielsena587@gmail.com',
  github: 'https://github.com/gabrieljdsena',
  linkedin: 'https://www.linkedin.com/in/gabriel-jesus-de-sena/',
}

const repo = (name) => `${links.github}/${name}`

export const content = {
  pt: {
    htmlLang: 'pt-BR',
    description: 'Desenvolvedor full stack em São Paulo. C#, ASP.NET Core, React e Laravel.',
    skip: 'Ir para o conteúdo',
    langLabel: 'Idioma',
    navLabel: 'Seções',
    nav: { projects: 'Projetos', path: 'Trajetória', contact: 'Contato' },
    role: 'Desenvolvedor full stack em São Paulo',
    intro:
      'Na Emdia, trabalho na migração de duas plataformas internas de PHP/Laravel para ASP.NET Core e React. Em casa, desenvolvo meu próprio sistema de música e o painel do meu servidor.',
    writeMe: 'Enviar e-mail',
    sceneAlt:
      'Ilustração de uma mesa de trabalho: monitor com um player de música, headset, um pequeno servidor e a Ponte Estaiada de São Paulo pela janela.',
    projectsTitle: 'Projetos pessoais',
    viewCode: 'Ver código no GitHub',
    devicesAlt: 'Ilustração de um computador, um navegador e um celular com a mesma biblioteca de música.',
    featured: {
      name: 'Hathor',
      text: 'Sistema de música pessoal com três aplicativos que compartilham a mesma biblioteca: desktop para Windows e Linux, web auto-hospedado e Android nativo. Tem playlists, letras sincronizadas, podcasts e um mix diário montado a partir do histórico.',
      parts: [
        ['Desktop', 'Python, pywebview, SQLite'],
        ['Web', 'ASP.NET Core, React, SignalR, PostgreSQL'],
        ['Android', 'Kotlin, Compose, Media3'],
      ],
      url: repo('Hathor'),
    },
    projects: [
      {
        name: 'MyHomeLab',
        text: 'Painel para tudo o que roda no meu servidor. Cada serviço aparece com seu estado em tempo real e abre com um clique.',
        tech: '.NET 10, Dapper, PostgreSQL, React, TypeScript',
        url: repo('MyHomeLab'),
      },
      {
        name: 'Spotify to YouTube',
        text: 'Script que copia uma playlist do Spotify para o YouTube, buscando o vídeo correspondente a cada faixa.',
        tech: 'Python, Spotify Web API, YouTube Data API',
        url: repo('spotify_to_youtube'),
      },
    ],
    pathTitle: 'Do atendimento ao desenvolvimento, na mesma empresa',
    path: [
      {
        when: 'Jun 2024 a mar 2025',
        role: 'Operador de atendimento',
        text: 'Negociação de dívidas e atendimento a clientes em alto volume.',
      },
      {
        when: 'Abr 2025 a mar 2026',
        role: 'Analista de TI',
        text: 'Suporte ao time interno, correção de vulnerabilidades e automação de tarefas repetitivas com Batch e PowerShell.',
      },
      {
        when: 'Desde abr 2026',
        role: 'Analista de desenvolvimento full stack Jr',
        text: 'Modernização dos portais de RH e operacional: APIs REST em ASP.NET Core, telas em React, autenticação com Active Directory e deploy em Linux com Nginx.',
      },
    ],
    skillsTitle: 'Com o que trabalho',
    skills: [
      ['Back-end', 'C#, ASP.NET Core, PHP, Laravel, Python'],
      ['Front-end', 'React, JavaScript, Tailwind CSS, Blade'],
      ['Dados', 'MySQL, Redis, Dapper'],
      ['Infraestrutura', 'Linux, Docker, Nginx, AWS S3, Azure DevOps'],
    ],
    educationTitle: 'Formação',
    education: [
      ['Análise e Desenvolvimento de Sistemas', 'Fatec Carapicuíba, 2020 a 2023'],
      ['Técnico em Informática', 'ITB, Barueri, 2017 a 2018'],
    ],
    contactTitle: 'Fale comigo',
    contactText: 'Por e-mail ou LinkedIn, em português ou inglês.',
    copy: 'Copiar e-mail',
    copied: 'E-mail copiado',
    copyFailed: 'Não foi possível copiar',
  },
  en: {
    htmlLang: 'en',
    description: 'Full stack developer in São Paulo, Brazil. C#, ASP.NET Core, React and Laravel.',
    skip: 'Skip to content',
    langLabel: 'Language',
    navLabel: 'Sections',
    nav: { projects: 'Projects', path: 'Experience', contact: 'Contact' },
    role: 'Full stack developer in São Paulo, Brazil',
    intro:
      'At Emdia, I work on moving two internal platforms from PHP/Laravel to ASP.NET Core and React. At home, I build my own music system and the dashboard for my server.',
    writeMe: 'Send an email',
    sceneAlt:
      'Illustration of a desk: a monitor with a music player, a headset, a small server, and São Paulo’s cable-stayed bridge through the window.',
    projectsTitle: 'Personal projects',
    viewCode: 'View code on GitHub',
    devicesAlt: 'Illustration of a computer, a browser and a phone sharing one music library.',
    featured: {
      name: 'Hathor',
      text: 'A personal music system with three apps that share one library: desktop for Windows and Linux, self-hosted web, and native Android. It has playlists, synced lyrics, podcasts and a daily mix built from listening history.',
      parts: [
        ['Desktop', 'Python, pywebview, SQLite'],
        ['Web', 'ASP.NET Core, React, SignalR, PostgreSQL'],
        ['Android', 'Kotlin, Compose, Media3'],
      ],
      url: repo('Hathor'),
    },
    projects: [
      {
        name: 'MyHomeLab',
        text: 'A dashboard for everything running on my server. Each service shows its live status and opens in one click.',
        tech: '.NET 10, Dapper, PostgreSQL, React, TypeScript',
        url: repo('MyHomeLab'),
      },
      {
        name: 'Spotify to YouTube',
        text: 'A script that copies a Spotify playlist to YouTube by finding a matching video for each track.',
        tech: 'Python, Spotify Web API, YouTube Data API',
        url: repo('spotify_to_youtube'),
      },
    ],
    pathTitle: 'From call center to development, at the same company',
    path: [
      {
        when: 'Jun 2024 to Mar 2025',
        role: 'Call center agent',
        text: 'Debt negotiation and high-volume customer service.',
      },
      {
        when: 'Apr 2025 to Mar 2026',
        role: 'IT analyst',
        text: 'Support for internal teams, vulnerability fixes, and automation of repetitive tasks with Batch and PowerShell.',
      },
      {
        when: 'Since Apr 2026',
        role: 'Junior full stack developer',
        text: 'Modernizing the HR and operations portals: REST APIs in ASP.NET Core, React interfaces, Active Directory sign-in, and Linux deployments with Nginx.',
      },
    ],
    skillsTitle: 'What I work with',
    skills: [
      ['Back end', 'C#, ASP.NET Core, PHP, Laravel, Python'],
      ['Front end', 'React, JavaScript, Tailwind CSS, Blade'],
      ['Data', 'MySQL, Redis, Dapper'],
      ['Infrastructure', 'Linux, Docker, Nginx, AWS S3, Azure DevOps'],
    ],
    educationTitle: 'Education',
    education: [
      ['Systems Analysis and Development', 'Fatec Carapicuíba, 2020 to 2023'],
      ['Technical course in IT', 'ITB, Barueri, 2017 to 2018'],
    ],
    contactTitle: 'Get in touch',
    contactText: 'By email or LinkedIn, in Portuguese or English.',
    copy: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Could not copy',
  },
}
