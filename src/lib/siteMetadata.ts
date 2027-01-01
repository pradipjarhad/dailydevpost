const siteMetadata = {
  title: 'Daily Dev Post',
  author: 'Pradip Jarhad',
  headerTitle: 'Daily Dev Post',
  description:
    'Full-stack software engineering publication covering .NET, ASP.NET Core, SQL Server, PostgreSQL, React, Next.js, AI workflows, and performance.',
  language: 'en-US',
  theme: 'dark',
  siteUrl: 'https://dailydevpost.com',
  keywords: [
    'Full-Stack Engineering',
    'Backend Engineering',
    '.NET and ASP.NET Core',
    'SQL Server and PostgreSQL',
    'Performance Engineering',
    'System Design',
    'API Architecture',
    'JavaScript Deep Dives',
    'Frontend Engineering',
    'AI for Developers',
    'Debugging and Fixes',
    'Tooling and DX',
    'Build In Public',
    'Career and Growth',
    'Core Web Vitals',
    'Next.js High Performance',
    'Engineering Mindset',
    'AI-Assisted Development',
    'DailyDevPost',
  ],
  postsPerPage: 6,
  siteRepo: 'https://github.com/pradipjarhad/dailydevpost',
  adSenseClient: 'ca-pub-6888335168018589',
  adSenseEnabled: false,
  siteLogo: '/static/images/logo.png',
  image: '/static/images/logo.png',
  socialBanner: '/static/images/logo.png',
  mastodon: '',
  email: 'pradip@dailydevpost.com',
  github: 'https://github.com/pradipjarhad',
  twitter: 'https://x.com/dailydevpost',
  facebook: '',
  youtube: '',
  linkedin: 'https://www.linkedin.com/in/pradipjarhad',
  instagram: 'https://www.instagram.com/dailydevpost/',
  kofi: 'https://ko-fi.com/dailydevpost',
  locale: 'en-US',
  analytics: {
    googleAnalytics: {
      googleAnalyticsId: 'G-5PS6EZYSNJ',
    },
  },
  newsletter: {
    provider: 'emailoctopus',
  },
  comments: {
    provider: 'giscus',
    enableFor: ['blog'],
    giscusConfig: {
      repo:
        import.meta.env.PUBLIC_GISCUS_REPO ||
        import.meta.env.NEXT_PUBLIC_GISCUS_REPO ||
        process.env.NEXT_PUBLIC_GISCUS_REPO ||
        '',
      repositoryId:
        import.meta.env.PUBLIC_GISCUS_REPOSITORY_ID ||
        import.meta.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID ||
        process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID ||
        '',
      category:
        import.meta.env.PUBLIC_GISCUS_CATEGORY ||
        import.meta.env.NEXT_PUBLIC_GISCUS_CATEGORY ||
        process.env.NEXT_PUBLIC_GISCUS_CATEGORY ||
        '',
      categoryId:
        import.meta.env.PUBLIC_GISCUS_CATEGORY_ID ||
        import.meta.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ||
        process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ||
        '',
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: 'search.json',
    },
  },
  organizationName: 'Daily Dev Post',
  personName: 'Pradip Jarhad',
  personJobTitle: 'Full-Stack Software Engineer',
  personDescription:
    'Full-Stack Software Engineer building across .NET backend systems, SQL Server & PostgreSQL databases, APIs, React, Next.js, and AI-assisted workflows. Pradip translates real-world engineering challenges into actionable lessons on architecture, debugging, and performance.',
  personKnowsAbout: [
    'Full-Stack Engineering',
    'Backend Engineering',
    '.NET',
    'ASP.NET Core',
    'C#',
    'SQL Server',
    'PostgreSQL',
    'EF Core',
    'React',
    'Next.js',
    'TypeScript',
    'AI Engineering',
  ],
  verification: {
    google: '',
    bing: 'A0655A8E50F113A4FADD3B6F601EEBA5',
  },
}

export const postsPerPage = siteMetadata.postsPerPage
export default siteMetadata
