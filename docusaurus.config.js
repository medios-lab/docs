// @ts-check
const { themes: prismThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Medios Documentation',
  tagline: 'A resource broker for agentic workflows',
  favicon: 'img/favicon.svg',

  url: 'https://medios-lab.github.io',
  baseUrl: '/docs/',

  organizationName: 'medios-lab',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/medios-lab/docs/edit/main/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/architecture', to: '/frameworks/architecture' },
          { from: '/release-notes/v1.0.x', to: '/release-notes/v0.1.14' },
          { from: '/architecture/containerizers', to: '/reference/containerizers' },
          { from: '/architecture/extending-resources', to: '/frameworks/extending-resources' },
          { from: '/architecture/networking', to: '/cluster/networking' },
          { from: '/architecture/offers', to: '/frameworks/offers' },
          { from: '/architecture/task-lifecycle', to: '/reference/task-lifecycle' },
          { from: '/frameworks/contract', to: '/reference/scheduler-contract' },
          { from: '/frameworks/cpp-driver', to: '/reference/cpp-driver' },
          { from: '/go-sdk', to: '/frameworks/go-sdk' },
          { from: '/go-sdk/examples', to: '/frameworks/go-sdk-examples' },
          { from: '/go-sdk/packages', to: '/reference/go-sdk-packages' },
          { from: '/go-sdk/writing-a-framework', to: '/frameworks/writing-a-framework' },
          { from: '/installation', to: '/cluster/deployment-modes' },
          { from: '/installation/build-from-source', to: '/cluster/build-from-source' },
          { from: '/installation/docker', to: '/cluster/docker' },
          { from: '/installation/install', to: '/cluster/install' },
          { from: '/installation/requirements', to: '/reference/requirements' },
          { from: '/installation/uninstall', to: '/cluster/uninstall' },
          { from: '/operations', to: '/cluster' },
          { from: '/operations/gpus', to: '/cluster/gpus' },
          { from: '/operations/leader-election', to: '/cluster/leader-election' },
          { from: '/operations/maintenance', to: '/cluster/maintenance' },
          { from: '/operations/persistence', to: '/cluster/persistence' },
          { from: '/operations/stores', to: '/cluster/stores' },
          { from: '/operations/upgrades', to: '/cluster/upgrades' },
          { from: '/security', to: '/cluster/security' },
          { from: '/security/authentication', to: '/cluster/authentication' },
          { from: '/security/authorization', to: '/cluster/authorization' },
          { from: '/security/hardening', to: '/cluster/hardening' },
          { from: '/security/tls', to: '/cluster/tls' },
          { from: '/workloads', to: '/tasks' },
          { from: '/workloads/containers', to: '/tasks/containers' },
          { from: '/workloads/finish-hooks', to: '/reference/finish-hooks' },
          { from: '/workloads/first-observed-task', to: '/tasks/first-observed-task' },
          { from: '/workloads/gang-admission', to: '/frameworks/gang-admission' },
          { from: '/workloads/multi-agent-budget-tutorial', to: '/tasks/multi-agent-budget' },
          { from: '/workloads/progress-and-stalls', to: '/tasks/progress-and-stalls' },
          { from: '/workloads/task-observers', to: '/tasks/task-observers' },
          { from: '/workloads/task-uris', to: '/tasks/task-uris' },
          { from: '/workloads/token-budget-tutorial', to: '/tasks/token-budget' },
          { from: '/workloads/watch-for-nan', to: '/tasks/watch-for-nan' },
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Medios',
        logo: {
          alt: 'Medios Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Docs',
          },
          {
            to: '/api/openapi',
            label: 'OpenAPI',
            position: 'left',
          },
          {
            to: '/frameworks/go-sdk',
            label: 'Go SDK',
            position: 'left',
          },
          {
            href: 'https://github.com/medios-lab/medios',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: 'Overview', to: '/' },
              { label: 'Quick-Start Guide', to: '/quick-start' },
              { label: 'Architecture', to: '/frameworks/architecture' },
              { label: 'CLI Tools', to: '/cli' },
            ],
          },
          {
            title: 'Developers',
            items: [
              { label: 'Building Frameworks', to: '/frameworks' },
              { label: 'Go SDK', to: '/frameworks/go-sdk' },
              { label: 'OpenAPI Specs', to: '/api/openapi' },
              { label: 'Scheduler HTTP API', to: '/api/scheduler' },
            ],
          },
          {
            title: 'Repositories',
            items: [
              { label: 'medios-lab/medios', href: 'https://github.com/medios-lab/medios' },
              { label: 'medios-lab/medios-sdk-go', href: 'https://github.com/medios-lab/medios-sdk-go' },
              { label: 'medios-lab/docs', href: 'https://github.com/medios-lab/docs' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Medios Authors. Licensed under Apache 2.0.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'json', 'go', 'python', 'cpp'],
      },
    }),
};

module.exports = config;
