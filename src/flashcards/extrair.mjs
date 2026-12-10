// Monta os cartões de flashcards de uma página a partir do Markdown, sem depender de
// navegador, React ou Docusaurus (testes em tests/flashcards.test.mjs).
//
// De onde vêm os cartões, nesta ordem (frentes repetidas só entram uma vez):
// 1. seção "## 🃏 Flashcards" (qualquer h2 com "Flashcards") com tabela | Frente | Verso | Exemplo |
// 2. blocos ```flashcards com uma linha por cartão: frente | verso | exemplo
// 3. docs/flashcards/nivel-N.csv, pelas tags (n0 m01 l01) que batem com o frontmatter
// 4. tabela do "## 🔍 O que rolou aqui" (coluna Inglês + coluna do significado)
// Frontmatter `flashcards: false` desliga tudo na página.

/** Frontmatter simples (chave: valor numa linha), suficiente para tipo/nivel/modulo/licao/flashcards. */
export function lerFrontmatter(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return {fm: {}, corpo: texto};
  const fm = {};
  for (const linha of m[1].split(/\r?\n/)) {
    const kv = linha.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim().replace(/^(['"])(.*)\1$/, '$2');
    if (v === 'false') v = false;
    else if (v === 'true') v = true;
    fm[kv[1]] = v;
  }
  return {fm, corpo: texto.slice(m[0].length)};
}

/** Tira a marcação de Markdown de uma célula para mostrar como texto puro. */
export function limparMd(s) {
  return String(s ?? '')
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/<[^>]+>/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__)(.+?)\1/g, '$2')
    .replace(/(^|[^\w*])[*_](\S(?:.*?\S)?)[*_](?=[^\w*]|$)/g, '$1$2')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\\\|/g, '|')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Chave para comparar frentes: sem maiúsculas, acentos, pontuação nem notas entre parênteses. */
export function chaveDaFrente(frente) {
  return limparMd(frente)
    .replace(/\([^)]*\)/g, ' ')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const semAcento = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Divide o corpo em seções pelos títulos "## ". Ignora o que está dentro de blocos de código. */
export function secoes(corpo) {
  const lista = [{titulo: '', linhas: []}];
  let emCodigo = false;
  for (const linha of corpo.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(linha)) emCodigo = !emCodigo;
    const h2 = !emCodigo && linha.match(/^##\s+(.+?)\s*#*\s*$/);
    if (h2) lista.push({titulo: h2[1], linhas: []});
    else lista[lista.length - 1].linhas.push(linha);
  }
  return lista;
}

const celulas = (linha) => {
  let s = linha.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  return s.split(/(?<!\\)\|/).map((c) => c.trim());
};

/** Tabelas Markdown de um trecho: [{cabecalho: [...], linhas: [[...], ...]}]. */
export function tabelas(linhas) {
  const achadas = [];
  for (let i = 0; i < linhas.length - 1; i += 1) {
    if (!/^\s*\|/.test(linhas[i]) || !/^\s*\|?\s*:?-{2,}/.test(linhas[i + 1])) continue;
    const t = {cabecalho: celulas(linhas[i]).map(limparMd), linhas: []};
    let j = i + 2;
    for (; j < linhas.length && /^\s*\|/.test(linhas[j]); j += 1) t.linhas.push(celulas(linhas[j]));
    achadas.push(t);
    i = j - 1;
  }
  return achadas;
}

const coluna = (cabecalho, ...nomes) =>
  cabecalho.findIndex((c) => nomes.some((n) => (n instanceof RegExp ? n.test(semAcento(c)) : semAcento(c) === n)));

const cartao = (frente, verso, extra = {}) => {
  const c = {frente: limparMd(frente), verso: limparMd(verso)};
  if (extra.exemplo && limparMd(extra.exemplo)) c.exemplo = limparMd(extra.exemplo);
  if (extra.dica && limparMd(extra.dica)) c.dica = limparMd(extra.dica);
  return c.frente && c.verso ? c : null;
};

export const ehSecaoFlashcards = (titulo) => /flashcards/i.test(titulo);

/** Tabela | Frente | Verso | Exemplo | (aceita também Inglês/Português). */
export function cartoesDeTabela(t) {
  const f = coluna(t.cabecalho, 'frente', 'ingles', 'english');
  const v = coluna(t.cabecalho, 'verso', 'portugues', 'traducao', 'significado');
  if (f < 0 || v < 0) return [];
  const e = coluna(t.cabecalho, 'exemplo', 'example');
  return t.linhas.map((l) => cartao(l[f], l[v], {exemplo: e >= 0 ? l[e] : ''})).filter(Boolean);
}

/** Blocos ```flashcards: uma linha por cartão, "frente | verso | exemplo opcional". */
export function cartoesDeBlocos(corpo) {
  const achados = [];
  const re = /^\s*(```|~~~)\s*flashcards[^\n]*\n([\s\S]*?)^\s*\1\s*$/gm;
  for (const m of corpo.matchAll(re)) {
    for (const linha of m[2].split(/\r?\n/)) {
      if (!linha.trim() || linha.trim().startsWith('#')) continue;
      const [frente, verso, ...resto] = linha.split(/(?<!\\)\|/).map((s) => s.trim());
      const c = cartao(frente, verso, {exemplo: resto.join(' | ')});
      if (c) achados.push(c);
    }
  }
  return achados;
}

/** Tabela do vocabulário ("## 🔍 ..."): coluna Inglês + coluna do significado; pronúncia vira dica. */
export function cartoesDoVocabulario(secs) {
  const achados = [];
  for (const s of secs) {
    if (!s.titulo.trim().startsWith('🔍')) continue;
    for (const t of tabelas(s.linhas)) {
      const f = coluna(t.cabecalho, 'ingles', 'english');
      const v = coluna(t.cabecalho, 'o que significa', 'portugues', 'significado', 'significa', 'traducao');
      if (f < 0 || v < 0) continue;
      const d = coluna(t.cabecalho, /^pronuncia/);
      const e = coluna(t.cabecalho, 'exemplo');
      for (const l of t.linhas) {
        const c = cartao(l[f], l[v], {dica: d >= 0 ? l[d] : '', exemplo: e >= 0 ? l[e] : ''});
        if (c) achados.push(c);
      }
    }
  }
  return achados;
}

/** Lê um CSV "frente;verso;tags". Ponto e vírgula a mais fica no verso. */
export function lerCsv(texto) {
  const linhas = texto.split(/\r?\n/).filter((l) => l.trim());
  if (linhas.length && /^frente;/i.test(linhas[0])) linhas.shift();
  return linhas
    .map((l) => {
      const partes = l.split(';');
      if (partes.length < 3) return null;
      const tags = partes.pop().trim().split(/\s+/).filter(Boolean);
      const [frente, ...verso] = partes;
      const c = cartao(frente, verso.join(';'));
      return c && {...c, tags};
    })
    .filter(Boolean);
}

const dois = (n) => String(n).padStart(2, '0');

/** Tags que uma página pede do CSV, pelo frontmatter. null = a página não puxa do CSV. */
export function tagsDaPagina(fm) {
  if (fm.nivel === undefined || fm.nivel === '' || Number.isNaN(Number(fm.nivel))) return null;
  const n = `n${Number(fm.nivel)}`;
  const temModulo = fm.modulo !== undefined && fm.modulo !== '' && !Number.isNaN(Number(fm.modulo));
  const m = temModulo ? `m${dois(Number(fm.modulo))}` : null;
  switch (fm.tipo) {
    case 'licao':
      return m && fm.licao !== undefined && fm.licao !== '' ? [n, m, `l${dois(Number(fm.licao))}`] : null;
    case 'revisao':
    case 'modulo':
      return m ? [n, m] : null;
    case 'chefao':
      return [n];
    default:
      return null;
  }
}

/** Junta listas de cartões sem repetir frentes; o primeiro vence e ganha exemplo/dica dos outros. */
export function juntar(...listas) {
  const porChave = new Map();
  for (const c of listas.flat()) {
    if (!c) continue;
    const k = chaveDaFrente(c.frente);
    if (!k) continue;
    const ja = porChave.get(k);
    if (!ja) porChave.set(k, {frente: c.frente, verso: c.verso, ...(c.exemplo && {exemplo: c.exemplo}), ...(c.dica && {dica: c.dica})});
    else {
      if (!ja.exemplo && c.exemplo) ja.exemplo = c.exemplo;
      if (!ja.dica && c.dica) ja.dica = c.dica;
    }
  }
  return [...porChave.values()];
}

/** Cartões escritos na própria página: seção "Flashcards" com tabela e blocos ```flashcards. */
export function cartoesManuais(corpo) {
  const secs = secoes(corpo);
  const daSecao = secs.filter((s) => ehSecaoFlashcards(s.titulo)).flatMap((s) => tabelas(s.linhas).flatMap(cartoesDeTabela));
  return [...daSecao, ...cartoesDeBlocos(corpo)];
}

/** Cartões que a própria página tem (sem CSV): manuais + vocabulário. */
export function cartoesDoTexto(texto) {
  const {fm, corpo} = lerFrontmatter(texto);
  if (fm.flashcards === false) return [];
  return juntar(cartoesManuais(corpo), cartoesDoVocabulario(secoes(corpo)));
}

/**
 * Todos os cartões de uma página.
 * @param texto     Markdown da página, com frontmatter
 * @param csv       cartões do CSV do nível da página (lerCsv), ou []
 * @param irmas     Markdown das lições do mesmo módulo (para módulo e revisão) ou do nível (chefão)
 */
export function cartoesDaPagina(texto, {csv = [], irmas = []} = {}) {
  const {fm, corpo} = lerFrontmatter(texto);
  if (fm.flashcards === false) return [];
  const tags = tagsDaPagina(fm);
  const doCsv = tags ? csv.filter((c) => tags.every((t) => c.tags.includes(t))) : [];
  const vocab = cartoesDoVocabulario(secoes(corpo));
  return juntar(cartoesManuais(corpo), doCsv, vocab, irmas.flatMap(cartoesDoTexto));
}
