// Regras do progresso do aluno, sem depender de navegador nem de React:
// o mesmo código roda no site, nos testes (tests/progresso.test.mjs) e no plugin do build.
//
// Formato salvo (versão 1):
//   { v: 1, licoes: { 'n0-m01-l01': '2026-12-09T10:00:00.000Z', ... },
//     ultima: { id: 'n0-m01-l02', em: '2026-12-09T10:20:00.000Z' } | null }

export const VERSAO = 1;
export const MAX_LICOES = 1000;

// n0-m01-l01 (lição), n0-m01-revisao (revisão do módulo), n0-chefao (chefão do nível)
const ID_VALIDO = /^n\d{1,2}-(?:m\d{2}-(?:l\d{2}|revisao)|chefao)$/;
const DATA_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

export const ehIdValido = (id) => typeof id === 'string' && ID_VALIDO.test(id);
const ehData = (s) => typeof s === 'string' && DATA_ISO.test(s) && !Number.isNaN(Date.parse(s));
const dois = (n) => String(n).padStart(2, '0');

/** Id estável de uma página do curso, tirado do frontmatter (não muda se o arquivo for renomeado). */
export function idDoFrontmatter(fm) {
  if (!fm || fm.nivel === undefined || fm.nivel === null) return null;
  const n = `n${Number(fm.nivel)}`;
  if (fm.tipo === 'chefao') return `${n}-chefao`;
  if (fm.modulo === undefined || fm.modulo === null) return null;
  const m = `m${dois(Number(fm.modulo))}`;
  if (fm.tipo === 'revisao') return `${n}-${m}-revisao`;
  if (fm.tipo === 'licao' && fm.licao !== undefined && fm.licao !== null) {
    return `${n}-${m}-l${dois(Number(fm.licao))}`;
  }
  return null;
}

/** Chave de ordenação: nível, módulo, lições, revisão, e o chefão por último. */
export function ordemDoId(id) {
  const [, nivel, resto] = id.match(/^n(\d+)-(.*)$/);
  if (resto === 'chefao') return [Number(nivel), 999, 0];
  const [, modulo, parte] = resto.match(/^m(\d+)-(.*)$/);
  return [Number(nivel), Number(modulo), parte === 'revisao' ? 99 : Number(parte.slice(1))];
}

export function compararIds(a, b) {
  const x = ordemDoId(a);
  const y = ordemDoId(b);
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

export const vazio = () => ({v: VERSAO, licoes: {}, ultima: null});

/**
 * Aceita qualquer coisa (JSON lido do navegador, dado antigo, lixo) e devolve um estado válido.
 * Entradas inválidas são descartadas em vez de quebrar a página.
 */
export function normalizar(bruto) {
  const estado = vazio();
  if (!bruto || typeof bruto !== 'object' || bruto.v !== VERSAO) return estado;
  if (bruto.licoes && typeof bruto.licoes === 'object' && !Array.isArray(bruto.licoes)) {
    for (const [id, em] of Object.entries(bruto.licoes)) {
      if (Object.keys(estado.licoes).length >= MAX_LICOES) break;
      if (ehIdValido(id) && ehData(em)) estado.licoes[id] = em;
    }
  }
  const u = bruto.ultima;
  if (u && typeof u === 'object' && ehIdValido(u.id) && ehData(u.em)) {
    estado.ultima = {id: u.id, em: u.em};
  }
  return estado;
}

const agoraIso = (agora) => (agora instanceof Date ? agora : new Date()).toISOString();

export function concluir(estado, id, agora) {
  if (!ehIdValido(id) || estado.licoes[id]) return estado;
  if (Object.keys(estado.licoes).length >= MAX_LICOES) return estado;
  return {...estado, licoes: {...estado.licoes, [id]: agoraIso(agora)}};
}

export function desmarcar(estado, id) {
  if (!estado.licoes[id]) return estado;
  const licoes = {...estado.licoes};
  delete licoes[id];
  return {...estado, licoes};
}

export function registrarVisita(estado, id, agora) {
  if (!ehIdValido(id)) return estado;
  return {...estado, ultima: {id, em: agoraIso(agora)}};
}

/**
 * Junta dois progressos (ex.: o deste navegador e o da conta, no primeiro login).
 * Lição concluída em qualquer lado continua concluída, com a data mais antiga;
 * "continuar de onde parei" fica com a visita mais recente.
 */
export function unir(a, b) {
  const x = normalizar(a);
  const y = normalizar(b);
  const licoes = {...x.licoes};
  for (const [id, em] of Object.entries(y.licoes)) {
    if (!licoes[id] || Date.parse(em) < Date.parse(licoes[id])) licoes[id] = em;
  }
  let ultima = x.ultima;
  if (y.ultima && (!ultima || Date.parse(y.ultima.em) > Date.parse(ultima.em))) ultima = y.ultima;
  return normalizar({v: VERSAO, licoes, ultima});
}

/**
 * Para onde o botão "Continuar" leva. `ids` vem na ordem do curso.
 * - última página aberta ainda não concluída: volta para ela;
 * - senão, a primeira não concluída depois dela;
 * - senão, a primeira não concluída do curso;
 * - tudo concluído: null.
 */
export function proximoId(ids, estado) {
  const feito = (id) => Boolean(estado.licoes[id]);
  const u = estado.ultima && ids.indexOf(estado.ultima.id);
  if (u !== null && u >= 0) {
    if (!feito(ids[u])) return ids[u];
    for (let i = u + 1; i < ids.length; i += 1) if (!feito(ids[i])) return ids[i];
  }
  return ids.find((id) => !feito(id)) ?? null;
}

export const totalConcluido = (ids, estado) => ids.filter((id) => estado.licoes[id]).length;

/**
 * Junção de três vias usada na sincronização com a conta.
 * `base` = ids das lições concluídas na última sincronização bem-sucedida deste aparelho.
 * - concluída aqui ou em outro aparelho depois da base: fica;
 * - desmarcada aqui (estava na base e na conta, não está mais aqui): sai;
 * - desmarcada em outro aparelho (estava na base, não está mais na conta): sai daqui também.
 * Sem base (primeiro login), vira a união simples: nada se perde.
 * Datas: a mais antiga de cada lição; "continuar": a visita mais recente.
 */
export function mesclar(local, remoto, base = []) {
  const x = normalizar(local);
  const y = normalizar(remoto);
  const naBase = new Set(base);
  const licoes = {};
  for (const id of new Set([...Object.keys(x.licoes), ...Object.keys(y.licoes)])) {
    const aqui = x.licoes[id];
    const la = y.licoes[id];
    if (naBase.has(id) && (!aqui || !la)) continue; // alguém desmarcou depois da última sincronização
    const datas = [aqui, la].filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b));
    licoes[id] = datas[0];
  }
  const ultima = [x.ultima, y.ultima].filter(Boolean).sort((a, b) => Date.parse(b.em) - Date.parse(a.em))[0] || null;
  return normalizar({v: VERSAO, licoes, ultima});
}

/** Dois progressos têm as mesmas lições e a mesma última visita? */
export function iguais(a, b) {
  const x = normalizar(a);
  const y = normalizar(b);
  const ka = Object.keys(x.licoes);
  if (ka.length !== Object.keys(y.licoes).length) return false;
  if (ka.some((id) => x.licoes[id] !== y.licoes[id])) return false;
  return JSON.stringify(x.ultima) === JSON.stringify(y.ultima);
}
