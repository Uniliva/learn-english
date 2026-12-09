// Testes das regras do progresso: `npm test`
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
  compararIds, concluir, desmarcar, ehIdValido, idDoFrontmatter, iguais, MAX_LICOES,
  mesclar, normalizar, proximoId, registrarVisita, totalConcluido, unir, vazio,
} from '../src/progresso/nucleo.mjs';

const T1 = new Date('2026-12-09T10:00:00.000Z');
const T2 = new Date('2026-12-10T10:00:00.000Z');

test('id vem do frontmatter, com zeros à esquerda', () => {
  assert.equal(idDoFrontmatter({tipo: 'licao', nivel: 0, modulo: '01', licao: 3}), 'n0-m01-l03');
  assert.equal(idDoFrontmatter({tipo: 'licao', nivel: 3, modulo: 8, licao: '04'}), 'n3-m08-l04');
  assert.equal(idDoFrontmatter({tipo: 'revisao', nivel: 1, modulo: '02'}), 'n1-m02-revisao');
  assert.equal(idDoFrontmatter({tipo: 'chefao', nivel: 2}), 'n2-chefao');
  assert.equal(idDoFrontmatter({tipo: 'licao', nivel: 1, modulo: 2}), null);
  assert.equal(idDoFrontmatter({tipo: 'modulo'}), null);
});

test('ordem do curso: lições, revisão, depois chefão', () => {
  const ids = ['n1-chefao', 'n0-m02-l01', 'n0-m01-revisao', 'n0-m01-l02', 'n0-m01-l01', 'n0-chefao'];
  assert.deepEqual([...ids].sort(compararIds), [
    'n0-m01-l01', 'n0-m01-l02', 'n0-m01-revisao', 'n0-m02-l01', 'n0-chefao', 'n1-chefao',
  ]);
});

test('ids aceitos e recusados', () => {
  for (const ok of ['n0-m01-l01', 'n6-m10-revisao', 'n2-chefao']) assert.ok(ehIdValido(ok), ok);
  for (const ruim of ['', 'n0', 'n0-m1-l01', '__proto__', 'n0-m01-l01; x', 42]) assert.ok(!ehIdValido(ruim), String(ruim));
});

test('normalizar descarta lixo sem quebrar', () => {
  assert.deepEqual(normalizar(null), vazio());
  assert.deepEqual(normalizar('texto'), vazio());
  assert.deepEqual(normalizar({v: 2, licoes: {'n0-m01-l01': T1.toISOString()}}), vazio());
  const e = normalizar({
    v: 1,
    licoes: {'n0-m01-l01': T1.toISOString(), 'ruim': T1.toISOString(), 'n0-m01-l02': 'ontem'},
    ultima: {id: 'n0-m01-l02', em: 'nunca'},
    extra: 'ignorado',
  });
  assert.deepEqual(e, {v: 1, licoes: {'n0-m01-l01': T1.toISOString()}, ultima: null});
});

test('normalizar limita a quantidade de lições', () => {
  const licoes = {};
  for (let n = 0; n < 10; n += 1) for (let m = 0; m < 100; m += 1) for (let l = 0; l < 2; l += 1) {
    licoes[`n${n}-m${String(m).padStart(2, '0')}-l0${l}`] = T1.toISOString();
  }
  assert.equal(Object.keys(normalizar({v: 1, licoes}).licoes).length, MAX_LICOES);
});

test('concluir, desmarcar e visitar não alteram o estado anterior', () => {
  const a = vazio();
  const b = concluir(a, 'n0-m01-l01', T1);
  assert.deepEqual(a.licoes, {});
  assert.equal(b.licoes['n0-m01-l01'], T1.toISOString());
  assert.equal(concluir(b, 'n0-m01-l01', T2), b, 'concluir de novo mantém a primeira data');
  assert.equal(concluir(b, 'inválido', T2), b);
  assert.deepEqual(desmarcar(b, 'n0-m01-l01').licoes, {});
  assert.deepEqual(registrarVisita(a, 'n0-m01-l02', T2).ultima, {id: 'n0-m01-l02', em: T2.toISOString()});
});

test('unir: data mais antiga por lição e visita mais recente', () => {
  const local = {v: 1, licoes: {'n0-m01-l01': T2.toISOString(), 'n0-m01-l02': T1.toISOString()},
    ultima: {id: 'n0-m01-l03', em: T2.toISOString()}};
  const conta = {v: 1, licoes: {'n0-m01-l01': T1.toISOString(), 'n0-m02-l01': T2.toISOString()},
    ultima: {id: 'n0-m02-l02', em: T1.toISOString()}};
  const u = unir(local, conta);
  assert.deepEqual(u.licoes, {
    'n0-m01-l01': T1.toISOString(), 'n0-m01-l02': T1.toISOString(), 'n0-m02-l01': T2.toISOString(),
  });
  assert.deepEqual(u.ultima, {id: 'n0-m01-l03', em: T2.toISOString()});
  assert.deepEqual(unir(conta, local), u, 'a ordem não importa');
});

test('proximoId: para onde "Continuar" leva', () => {
  const ids = ['n0-m01-l01', 'n0-m01-l02', 'n0-m01-l03', 'n0-m01-l04'];
  const [l1, l2, l3, l4] = ids;
  let e = vazio();
  assert.equal(proximoId(ids, e), l1);
  e = registrarVisita(e, l2, T1);
  assert.equal(proximoId(ids, e), l2, 'volta para a última aberta se não concluiu');
  e = concluir(e, l2, T1);
  assert.equal(proximoId(ids, e), l3, 'senão vai para a próxima não concluída');
  e = concluir(concluir(e, l3, T1), l4, T1);
  assert.equal(proximoId(ids, e), l1, 'depois do fim, a primeira que ficou para trás');
  e = concluir(e, l1, T1);
  assert.equal(proximoId(ids, e), null);
  assert.equal(totalConcluido(ids, e), 4);
  e = registrarVisita(e, 'n9-chefao', T2);
  assert.equal(proximoId(ids, desmarcar(e, l3)), l3, 'última aberta fora da lista é ignorada');
});

test('mesclar: primeiro login (sem base) é a união simples', () => {
  const local = {v: 1, licoes: {'n0-m01-l01': T2.toISOString()}, ultima: {id: 'n0-m01-l01', em: T2.toISOString()}};
  const conta = {v: 1, licoes: {'n0-m01-l01': T1.toISOString(), 'n0-m01-l02': T1.toISOString()}, ultima: null};
  assert.deepEqual(mesclar(local, conta), unir(local, conta));
  assert.deepEqual(mesclar(local, null), normalizar(local));
});

test('mesclar: desmarcar aqui ou em outro aparelho vale; concluir em qualquer lado também', () => {
  const t = T1.toISOString();
  const base = ['n0-m01-l01', 'n0-m01-l02'];
  // aqui: desmarquei l01 e concluí l03; na conta: outro aparelho desmarcou l02 e concluiu l04
  const local = {v: 1, licoes: {'n0-m01-l02': t, 'n0-m01-l03': t}, ultima: null};
  const conta = {v: 1, licoes: {'n0-m01-l01': t, 'n0-m01-l04': t}, ultima: null};
  assert.deepEqual(Object.keys(mesclar(local, conta, base).licoes).sort(), ['n0-m01-l03', 'n0-m01-l04']);
  // sem mudanças dos dois lados, nada muda
  const igual = {v: 1, licoes: {'n0-m01-l01': t, 'n0-m01-l02': t}, ultima: null};
  assert.deepEqual(mesclar(igual, igual, base).licoes, igual.licoes);
});

test('iguais compara lições e última visita', () => {
  const a = concluir(vazio(), 'n0-m01-l01', T1);
  assert.ok(iguais(a, {...a}));
  assert.ok(!iguais(a, vazio()));
  assert.ok(!iguais(a, registrarVisita(a, 'n0-m01-l01', T2)));
  assert.ok(!iguais(a, concluir(vazio(), 'n0-m01-l01', T2)));
});
