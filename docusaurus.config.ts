import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const organizationName = process.env.GITHUB_OWNER ?? 'your-github-org-or-user';
const projectName = process.env.GITHUB_REPO ?? 'rubin-broker-wiki';
const isUserOrOrgPagesSite = projectName === `${organizationName}.github.io`;
const repoUrl = `https://github.com/${organizationName}/${projectName}`;

const config: Config = {
  title: 'Living Rubin Broker Wiki',
  tagline:
    'A lightweight, editable knowledge base for Rubin/LSST alert brokers.',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url:
    process.env.GITHUB_PAGES_URL ??
    `https://${organizationName.toLowerCase()}.github.io`,
  baseUrl:
    process.env.DOCUSAURUS_BASE_URL ??
    (isUserOrOrgPagesSite ? '/' : `/${projectName}/`),
  organizationName,
  projectName,
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'content',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `${repoUrl}/tree/main/`,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        docsRouteBasePath: '/',
        docsDir: 'content',
        indexDocs: true,
        indexPages: true,
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcut: true,
        hashed: true,
        language: ['en'],
      },
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    navbar: {
      title: 'Rubin Broker Wiki',
      logo: {
        alt: 'Rubin Broker Wiki logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/comparison', label: 'Comparison', position: 'left'},
        {to: '/brokers', label: 'Brokers', position: 'left'},
        {to: '/rubin-interface', label: 'Rubin Interface', position: 'left'},
        {to: '/science-use-cases', label: 'Science Use Cases', position: 'left'},
        {to: '/glossary', label: 'Glossary', position: 'left'},
        {to: '/sources', label: 'Sources', position: 'left'},
        {to: '/contributing', label: 'Contributing', position: 'left'},
        {type: 'search', position: 'right'},
        {
          href: repoUrl,
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Explore',
          items: [
            {
              label: 'Broker comparison',
              to: '/comparison',
            },
            {
              label: 'Broker pages',
              to: '/brokers',
            },
            {
              label: 'Rubin interface',
              to: '/rubin-interface',
            },
            {
              label: 'Glossary',
              to: '/glossary',
            },
          ],
        },
        {
          title: 'Contribute',
          items: [
            {
              label: 'Contribution guide',
              to: '/contributing',
            },
            {
              label: 'Broker template',
              href: `${repoUrl}/blob/main/templates/broker-template.mdx`,
            },
            {
              label: 'Open a pull request',
              href: `${repoUrl}/pulls`,
            },
          ],
        },
        {
          title: 'Sources',
          items: [
            {
              label: 'Source index',
              to: '/sources',
            },
            {
              label: 'Papers and repositories',
              to: '/sources/papers',
            },
          ],
        },
      ],
      copyright: `Updated for community editing. Built with Docusaurus. Copyright © ${new Date().getFullYear()}.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
