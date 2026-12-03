// Organiza as páginas do curso para leitura, sem mudar o Markdown:
// - envolve o conteúdo numa <div> com a cor do nível (nivel-0 ... nivel-6);
// - nas lições e revisões, transforma cada seção "## 🎬 Cena", "## 🧠 Gramática de bolso"...
//   num bloco <section> com estilo próprio;
// - nas lições, quebra de linha simples vira <br>;
// - na cena, marca cada fala ("**Maya:** ...") e cada rubrica (*texto em itálico*).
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
      arvore.children = novos;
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
