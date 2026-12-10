// Organiza as páginas do curso para leitura, sem mudar o Markdown:
// - envolve o conteúdo numa <div> com a cor do nível (nivel-0 ... nivel-6);
// - nas lições e revisões, transforma cada seção "## 🎬 Cena", "## 🧠 Gramática de bolso"...
//   num bloco <section> com estilo próprio;
// - nas lições, quebra de linha simples vira <br>;
// - na cena, marca cada fala ("**Maya:** ...") e cada rubrica (*texto em itálico*);
// - no 🔁 Lembra?, cada pergunta fica numa linha só, com a resposta escondida atrás
//   de um botão de olho (sem JavaScript: um checkbox e CSS);
// - nas lições, uma linha divisória (<hr class="divisor">) separa uma seção da outra.
// O Markdown continua igual e legível no GitHub.

const BLOCOS = [
  ['🔁', 'lembra'],
  ['🎬', 'cena'],
  ['🔍', 'vocab'],
  ['🧠', 'gramatica'],
  ['🗣', 'fala-ai'],
  ['✍', 'pratica'],
  ['🎯', 'missao'],
  ['💡', 'curiosidade'],
  ['📌', 'resumo'],
  ['🃏', 'cards'],
  ['📖', 'mini-historia'],
  ['✅', 'checklist'],
];

const texto = (no) =>
  no.type === 'text' ? no.value : (no.children || []).map(texto).join('');

const ehElemento = (no, tag) => no && no.type === 'element' && no.tagName === tag;

const slug = (s) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function marcarFalas(filhos) {
  for (const no of filhos) {
    if (!ehElemento(no, 'p')) continue;
    const elementos = no.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
    const primeiro = elementos[0];
    if (ehElemento(primeiro, 'strong') && /:\s*$/.test(texto(primeiro))) {
      const quem = texto(primeiro).replace(/:\s*$/, '');
      no.properties = {...no.properties, className: ['fala', `fala--${slug(quem)}`]};
      primeiro.properties = {...primeiro.properties, className: ['fala__quem']};
      primeiro.children = [{type: 'text', value: quem}];
      // o resto da fala vai numa <span> para virar a "bolha"
      const idx = no.children.indexOf(primeiro);
      const resto = no.children.slice(idx + 1);
      no.children = [primeiro, {type: 'element', tagName: 'span', properties: {className: ['fala__texto']}, children: resto}];
    } else if (elementos.length === 1 && ehElemento(primeiro, 'em')) {
      no.properties = {...no.properties, className: ['rubrica']};
    }
  }
}

// Ícones de olho (fechado = resposta escondida, aberto = resposta à mostra).
const svg = (classe, filhos) => ({
  type: 'element',
  tagName: 'svg',
  properties: {
    className: ['lembra__icone', classe],
    viewBox: '0 0 24 24',
    width: 20,
    height: 20,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    ariaHidden: 'true',
    focusable: 'false',
  },
  children: filhos.map(([tagName, properties]) => ({type: 'element', tagName, properties, children: []})),
});
const olhoAberto = () =>
  svg('lembra__icone--aberto', [
    ['path', {d: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'}],
    ['circle', {cx: 12, cy: 12, r: 3}],
  ]);
const olhoFechado = () =>
  svg('lembra__icone--fechado', [
    ['path', {d: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94'}],
    ['path', {d: 'M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19'}],
    ['path', {d: 'M14.12 14.12a3 3 0 1 1-4.24-4.24'}],
    ['line', {x1: 1, y1: 1, x2: 23, y2: 23}],
  ]);

const vazio = (c) => c.type === 'text' && !c.value.trim();

// "1. Pergunta?\n   <details><summary>Resposta</summary>...</details>" vira
// <li class="lembra"><span>Pergunta?</span> <label>[olho]</label> <span>resposta</span></li>
function compactarLembra(secao) {
  for (const lista of secao.children) {
    if (!ehElemento(lista, 'ol') && !ehElemento(lista, 'ul')) continue;
    for (const li of lista.children) {
      if (!ehElemento(li, 'li')) continue;
      const det = li.children.find((c) => ehElemento(c, 'details'));
      if (!det) continue;
      const pergunta = li.children
        .filter((c) => c !== det && !vazio(c))
        .flatMap((c) => (ehElemento(c, 'p') ? c.children : [c]));
      const resposta = det.children.filter((c) => !ehElemento(c, 'summary') && !vazio(c));
      li.properties = {...li.properties, className: ['lembra']};
      li.children = [
        {type: 'element', tagName: 'span', properties: {className: ['lembra__pergunta']}, children: pergunta},
        {type: 'text', value: ' '},
        {
          type: 'element',
          tagName: 'label',
          properties: {className: ['lembra__botao'], title: 'Mostrar/esconder a resposta'},
          children: [
            {type: 'element', tagName: 'input', properties: {type: 'checkbox', className: ['lembra__toggle'], ariaLabel: 'Mostrar resposta'}, children: []},
            olhoFechado(),
            olhoAberto(),
          ],
        },
        {type: 'text', value: ' '},
        {type: 'element', tagName: 'span', properties: {className: ['lembra__resposta']}, children: resposta},
      ];
    }
  }
}

// Nas lições, quebra de linha simples vira quebra de linha de verdade
// (opções a/b/c e diálogos dos exercícios ficam cada um na sua linha).
function quebrasDeLinha(no) {
  if (!no.children) return;
  if (ehElemento(no, 'p')) {
    const novos = [];
    for (const c of no.children) {
      if (c.type === 'text' && c.value.includes('\n')) {
        c.value.split('\n').forEach((parte, i) => {
          if (i > 0) novos.push({type: 'element', tagName: 'br', properties: {}, children: []});
          if (parte) novos.push({type: 'text', value: parte});
        });
      } else novos.push(c);
    }
    no.children = novos;
  }
  no.children.forEach(quebrasDeLinha);
}

export default function rehypeLicao() {
  return (arvore, arquivo) => {
    const caminho = (arquivo.path || arquivo.history?.[0] || '').replace(/\\/g, '/');
    const nivel = caminho.match(/\/curso\/nivel-(\d+)/);
    const ehLicao = /\/curso\/.*\/(licao-[^/]+|revisao|chefao)\.mdx?$/.test(caminho);

    if (ehLicao) {
      const novos = [];
      let secao = null;
      for (const no of arvore.children) {
        if (ehElemento(no, 'h2')) {
          const t = texto(no).trim();
          const achado = BLOCOS.find(([emoji]) => t.startsWith(emoji));
          const tipo = achado ? achado[1] : 'geral';
          secao = {type: 'element', tagName: 'section', properties: {className: ['bloco', `bloco--${tipo}`]}, children: [no]};
          novos.push(secao);
        } else if (secao) {
          secao.children.push(no);
        } else {
          novos.push(no);
        }
      }
      for (const s of novos) {
        if (s.properties?.className?.includes('bloco--cena')) marcarFalas(s.children);
        if (s.properties?.className?.includes('bloco--lembra')) compactarLembra(s);
        if (s.tagName === 'section') {
          for (const h of s.children) {
            if (ehElemento(h, 'h3') && texto(h).trim().startsWith('🚫')) {
              h.properties = {...h.properties, className: ['erro-classico']};
            }
          }
        }
      }
      // o primeiro blockquote antes das seções é a linha "Nível · Módulo · Lição"
      const meta = novos.find((n) => ehElemento(n, 'blockquote'));
      if (meta && novos.indexOf(meta) < novos.findIndex((n) => n.tagName === 'section')) {
        meta.properties = {...meta.properties, className: ['licao-meta']};
      }
      // linha divisória entre uma seção e a seguinte
      const comDivisores = [];
      let jaTeveSecao = false;
      for (const n of novos) {
        if (n.tagName === 'section') {
          if (jaTeveSecao) comDivisores.push({type: 'element', tagName: 'hr', properties: {className: ['divisor']}, children: []});
          jaTeveSecao = true;
        }
        comDivisores.push(n);
      }
      arvore.children = comDivisores;
      quebrasDeLinha(arvore);
    }

    if (nivel) {
      arvore.children = [
        {
          type: 'element',
          tagName: 'div',
          properties: {className: ['pagina-curso', `nivel-${nivel[1]}`, ehLicao ? 'pagina-licao' : 'pagina-indice']},
          children: arvore.children,
        },
      ];
    }
  };
}
