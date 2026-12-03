// @ts-check
// Configuração do site do curso. O conteúdo continua nas pastas de sempre
// (curso/, trilhas/, historia/...): o Docusaurus lê direto delas.
import {themes as prismThemes} from 'prism-react-renderer';

/** Deixa os nomes de nível e módulo na barra lateral iguais ao título do README da pasta. */
function rotularCategorias(itens, docs) {
  return itens.map((item) => {
    if (item.type !== 'category') return item;
    const novo = {...item, items: rotularCategorias(item.items, docs)};
    if (item.link && item.link.type === 'doc') {
      const doc = docs.find((d) => d.id === item.link.id);
      if (doc) novo.label = doc.frontMatter.sidebar_label || doc.title;
    }
    return novo;
  });
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Learn English',
  tagline: 'Um curso de inglês do zero à fluência, contado como uma série.',
  favicon: 'img/favicon.svg',

  url: 'https://english.uniii.com.br',
  baseUrl: '/',
  organizationName: 'Uniliva',
  projectName: 'learn-english',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    // .md é Markdown comum (aceita <details> e comentários HTML); .mdx fica para quem quiser componentes React.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '.',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          include: [
            'README.md',
            'COMO-ESTUDAR.md',
            'PLANO.md',
            'INDICE.md',
            'CONTRIBUINDO.md',
            'SITE.md',
            'curso/**/*.{md,mdx}',
            'trilhas/**/*.{md,mdx}',
            'historia/**/*.{md,mdx}',
            'gramatica/**/*.{md,mdx}',
            'vocabulario/**/*.{md,mdx}',
            'flashcards/**/*.{md,mdx}',
          ],
          exclude: ['**/node_modules/**', 'modelos/**', 'build/**'],
          editUrl: 'https://github.com/Uniliva/learn-english/edit/main/',
          showLastUpdateTime: false,
          async sidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
            const itens = await defaultSidebarItemsGenerator(args);
            return rotularCategorias(itens, args.docs);
          },
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'Learn English',
        logo: {alt: 'Learn English', src: 'img/favicon.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'curso', position: 'left', label: 'Curso'},
          {type: 'docSidebar', sidebarId: 'trilhas', position: 'left', label: 'Trilhas extras'},
          {type: 'docSidebar', sidebarId: 'referencia', position: 'left', label: 'Referência'},
          {href: 'https://github.com/Uniliva/learn-english', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Comece por aqui',
            items: [
              {label: 'Como estudar', to: '/COMO-ESTUDAR'},
              {label: 'Primeira lição', to: '/curso/nivel-0-arrancada/modulo-01-primeiro-contato/licao-01-hi-im-rafa'},
            ],
          },
          {
            title: 'Mapa',
            items: [
              {label: 'Plano do curso', to: '/PLANO'},
              {label: 'Índice', to: '/INDICE'},
            ],
          },
        ],
        copyright: `Learn English · ${new Date().getFullYear()}`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
