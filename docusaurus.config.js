// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';
import rehypeLicao from './src/plugins/rehype-licao.mjs';
import progressoLicoes from './src/plugins/progresso-licoes.mjs';
import rehypeFlashcards from './src/plugins/rehype-flashcards.mjs';
import flashcardsCache from './src/plugins/flashcards-cache.mjs';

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
    // .md é Markdown comum (aceita <details> e comentários HTML); .mdx para páginas com componentes React.
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
    // aplica o tema sépia e o modo foco salvos antes da página aparecer (evita piscar)
    {
      tagName: 'script',
      attributes: {},
      innerHTML:
        "try{var d=document.documentElement;if(localStorage.getItem('leitura-sepia')==='1')d.setAttribute('data-sepia','');if(localStorage.getItem('leitura-foco')==='1')d.setAttribute('data-foco','')}catch(e){}",
    },
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Literata:ital,opsz,wght@0,7..72,400..700;1,7..72,400..600&display=swap',
  ],

  i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},

  customFields: {
    // Configuração web do Firebase (login opcional com Google + progresso na conta).
    // Estes valores são PÚBLICOS: identificam o projeto, não dão acesso a nada.
    // Quem protege os dados são as regras em firestore.rules e as restrições da chave
    // no Google Cloud (só aceita os domínios do site). Nunca coloque aqui chave secreta.
    firebase: {
      apiKey: 'AIzaSyAeMNWXtikB9hno7nksDofZrvcZVoIZwb4',
      authDomain: 'learn-english-ebea4.firebaseapp.com',
      projectId: 'learn-english-ebea4',
      storageBucket: 'learn-english-ebea4.firebasestorage.app',
      messagingSenderId: '641119257394',
      appId: '1:641119257394:web:f1adb22161e44d5733cd2b',
    },
    // FIREBASE_EMULADOR=1 npm start: usa os emuladores locais (npm run emuladores) em vez do projeto real
    firebaseEmulador: process.env.FIREBASE_EMULADOR === '1',
  },

  plugins: [progressoLicoes, flashcardsCache],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // rehypeFlashcards antes: o rehypeLicao embrulha a seção dos cartões como as outras
          rehypePlugins: [rehypeFlashcards, rehypeLicao],
          editUrl: 'https://github.com/Uniliva/learn-english/edit/main/',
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
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 2},
      navbar: {
        title: 'Learn English',
        logo: {alt: 'Learn English', src: 'img/favicon.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'curso', position: 'left', label: 'Curso'},
          {type: 'docSidebar', sidebarId: 'trilhas', position: 'left', label: 'Trilhas extras'},
          {type: 'docSidebar', sidebarId: 'referencia', position: 'left', label: 'Referência'},
          {type: 'custom-leitura', position: 'right'},
          {type: 'custom-conta', position: 'right'},
          {href: 'https://github.com/Uniliva/learn-english', label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Comece por aqui',
            items: [
              {label: 'Como estudar', to: '/docs/como-estudar'},
              {label: 'Primeira lição', to: '/docs/curso/nivel-0-arrancada/modulo-01-primeiro-contato/licao-01-hi-im-rafa'},
            ],
          },
          {
            title: 'Mapa',
            items: [
              {label: 'Plano do curso', to: '/docs/plano'},
              {label: 'Índice', to: '/docs/indice'},
              {label: 'Privacidade', to: '/privacidade'},
            ],
          },
        ],
        copyright: `Learn English · ${new Date().getFullYear()}`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
