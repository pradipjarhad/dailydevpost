/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
    title: 'Daily Dev Post',
    author: 'Pradip Jarhad',
    headerTitle: 'Daily Dev Post',
    description: 'DailyDevPost is a full-stack software engineering publication covering backend systems, .NET and ASP.NET Core, SQL Server and PostgreSQL, React, Next.js, AI engineering workflows, debugging, and performance optimization.',
    language: 'en-US',
    theme: 'dark', // system, dark or light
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
        // If you want to use an analytics provider you have to add it to the
        // content security policy in the `next.config.js` file.
        // supports Plausible, Simple Analytics, Umami, Posthog or Google Analytics.
        // umamiAnalytics: {
        //   // We use an env variable for this site to avoid other users cloning our analytics ID
        //   umamiWebsiteId: process.env.NEXT_UMAMI_ID || '', // e.g. 123e4567-e89b-12d3-a456-426614174000
        // },
        // plausibleAnalytics: {
        //   plausibleDataDomain: '', // e.g. dailydevpost.com
        // },
        // simpleAnalytics: {},
        // posthogAnalytics: {
        //   posthogProjectApiKey: '', // e.g. 123e4567-e89b-12d3-a456-426614174000
        // },
        googleAnalytics: {
            googleAnalyticsId: 'G-5PS6EZYSNJ', // e.g. G-XXXXXXX
        },
    },
    newsletter: {
        // supports mailchimp, buttondown, convertkit, klaviyo, revue, emailoctopus
        // Please add your .env file and modify it according to your selection
        provider: 'emailoctopus',
    },
    comments: {
        // If you want to use an analytics provider you have to add it to the
        // content security policy in the `next.config.js` file.
        // Select a provider and use the environment variables associated to it
        // https://vercel.com/docs/environment-variables
        provider: 'giscus', // supported providers: giscus, utterances, disqus
        // @ts-ignore
        enableFor: ['blog'],
        giscusConfig: {
            // Visit the link below, and follow the steps in the 'configuration' section
            // https://giscus.app/
            repo: process.env.NEXT_PUBLIC_GISCUS_REPO || '',
            repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID || '',
            category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || '',
            categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '',
            mapping: 'pathname', // supported options: pathname, url, title
            reactions: '1', // Emoji reactions: 1 = enable / 0 = disable
            // Send discussion metadata periodically to the parent window: 1 = enable / 0 = disable
            metadata: '0',
            // theme example: light, dark, dark_dimmed, dark_high_contrast
            // transparent_dark, preferred_color_scheme, custom
            theme: 'light',
            // theme when dark mode
            darkTheme: 'transparent_dark',
            // If the theme option above is set to 'custom`
            // please provide a link below to your custom theme css file.
            // example: https://giscus.app/themes/custom_example.css
            themeURL: '',
            // This corresponds to the `data-lang="en"` in giscus's configurations
            lang: 'en',
        },
    },
    search: {
        provider: 'kbar', // kbar or algolia
        kbarConfig: {
            searchDocumentsPath: 'search.json', // path to load documents to search
        },
        // provider: 'algolia',
        // algoliaConfig: {
        //   // The application ID provided by Algolia
        //   appId: 'R2IYF7ETH7',
        //   // Public API key: it is safe to commit it
        //   apiKey: '599cec31baffa4868cae4e79f180729b',
        //   indexName: 'docsearch',
        // },
    },
    // Structured Data
    organizationName: 'Daily Dev Post',
    personName: 'Pradip Jarhad',
    personJobTitle: 'Full-Stack Software Engineer',
    personDescription: "Full-Stack Software Engineer building across .NET backend systems, SQL Server & PostgreSQL databases, APIs, React, Next.js, and AI-assisted workflows. Pradip translates real-world engineering challenges into actionable lessons on architecture, debugging, and performance.",
    personKnowsAbout: ['Full-Stack Engineering', 'Backend Engineering', '.NET', 'ASP.NET Core', 'C#', 'SQL Server', 'PostgreSQL', 'EF Core', 'React', 'Next.js', 'TypeScript', 'AI Engineering'],
    // Search Engine Verification
    verification: {
        google: '',
        bing: 'A0655A8E50F113A4FADD3B6F601EEBA5',
    },
}

module.exports = siteMetadata
module.exports.postsPerPage = siteMetadata.postsPerPage
