// Coloca o componente <Flashcards> nas páginas, com os cartões montados no build
// (regras em src/flashcards/extrair.mjs):
// - se a página tem um título "## ... Flashcards ...", o componente entra logo abaixo dele
//   e as tabelas da seção somem (viraram cartões); o resto da seção (ex.: link do CSV) fica;
// - senão, entra no fim da página com um título "🃏 Flashcards";
// - blocos ```flashcards nunca aparecem como código;
// - página sem cartões (ou com `flashcards: false`) não muda nada.
// Roda antes do rehype-licao, que depois embrulha a seção como as outras.
import fs from 'node:fs';
import path from 'node:path';
import {cartoesDaPagina, ehSecaoFlashcards, lerCsv, lerFrontmatter} from '../flashcards/extrair.mjs';

const texto = (no) => (no.type === 'text' ? no.value : (no.children || []).map(texto).join(''));
const ehElemento = (no, tag) => no && no.type === 'element' && no.tagName === tag;
const ehBlocoFlashcards = (no) =>
  ehElemento(no, 'pre') &&
  (no.children || []).some((c) => ehElemento(c, 'code') && [].concat(c.properties?.className || []).includes('language-flashcards'));

const csvCache = new Map();
function csvDoNivel(raizDocs, nivel) {
  const arquivo = path.join(raizDocs, 'flashcards', `nivel-${Number(nivel)}.csv`);
  let mtime;
  try {
    mtime = fs.statSync(arquivo).mtimeMs;
  } catch {
    return [];
  }
  const ja = csvCache.get(arquivo);
  if (ja && ja.mtime === mtime) return ja.cartoes;
  const cartoes = lerCsv(fs.readFileSync(arquivo, 'utf8'));
  csvCache.set(arquivo, {mtime, cartoes});
  return cartoes;
}

const ehLicao = (nome) => /^licao-.*\.mdx?$/.test(nome);
const lerSeguro = (f) => {
  try {
    return fs.readFileSync(f, 'utf8');
  } catch {
    return '';
  }
};

/** Lições cujos cartões entram numa página que junta várias (módulo, revisão, chefão). */
export function arquivosIrmaos(caminho, tipo) {
  const pasta = path.dirname(caminho);
  const licoesDe = (dir) =>
    fs.existsSync(dir) ? fs.readdirSync(dir).filter(ehLicao).sort().map((f) => path.join(dir, f)) : [];
  if (tipo === 'modulo' || tipo === 'revisao') return licoesDe(pasta);
  if (tipo === 'chefao') {
    return fs
      .readdirSync(pasta, {withFileTypes: true})
      .filter((d) => d.isDirectory() && d.name.startsWith('modulo-'))
      .map((d) => d.name)
      .sort()
      .flatMap((d) => licoesDe(path.join(pasta, d)));
  }
  return [];
}

/** Cartões de um arquivo do site (usado aqui e no plugin que invalida o cache do build). */
export function cartoesDoArquivo(caminho) {
  const bruto = lerSeguro(caminho);
  if (!bruto) return [];
  const {fm} = lerFrontmatter(bruto);
  if (fm.flashcards === false) return [];
  const i = caminho.replace(/\\/g, '/').lastIndexOf('/docs/');
  const raizDocs = i >= 0 ? caminho.slice(0, i + 5) : null;
  const csv = raizDocs && fm.nivel !== undefined ? csvDoNivel(raizDocs, fm.nivel) : [];
  const irmas = arquivosIrmaos(caminho, fm.tipo).filter((f) => f !== caminho).map(lerSeguro);
  return cartoesDaPagina(bruto, {csv, irmas});
}

const componente = (cartoes, escopo) => ({
  type: 'mdxJsxFlowElement',
  name: 'Flashcards',
  attributes: [
    {type: 'mdxJsxAttribute', name: 'cartoes', value: JSON.stringify(cartoes.map((c) => [c.frente, c.verso, c.exemplo || '', c.dica || '']))},
    {type: 'mdxJsxAttribute', name: 'escopo', value: escopo},
  ],
  children: [],
});

const ESCOPO = {licao: 'desta lição', revisao: 'do módulo', modulo: 'do módulo', chefao: 'do nível'};

export default function rehypeFlashcards() {
  return (arvore, arquivo) => {
    const caminho = arquivo.path || arquivo.history?.[0];
    if (!caminho || !/\.mdx?$/.test(caminho)) return;
    const {fm} = lerFrontmatter(lerSeguro(caminho));
    // os blocos ```flashcards viram cartões; nunca aparecem como código
    arvore.children = arvore.children.filter((n) => !ehBlocoFlashcards(n));
    const cartoes = cartoesDoArquivo(caminho);
    if (!cartoes.length) return;
    const no = componente(cartoes, ESCOPO[fm.tipo] || 'desta página');

    const filhos = arvore.children;
    const i = filhos.findIndex((n) => ehElemento(n, 'h2') && ehSecaoFlashcards(texto(n)));
    if (i >= 0) {
      let fim = filhos.findIndex((n, j) => j > i && ehElemento(n, 'h2'));
      if (fim < 0) fim = filhos.length;
      const resto = filhos.slice(i + 1, fim).filter((n) => !ehElemento(n, 'table'));
      arvore.children = [...filhos.slice(0, i + 1), no, ...resto, ...filhos.slice(fim)];
    } else {
      arvore.children = [
        ...filhos,
        {type: 'element', tagName: 'h2', properties: {id: 'flashcards'}, children: [{type: 'text', value: '🃏 Flashcards'}]},
        no,
      ];
    }
  };
}
