// Testes das regras do Firestore (firestore.rules) no emulador.
// Rode com: npm run test:regras  (precisa de Java; o firebase-tools sobe o emulador sozinho)
import {after, before, beforeEach, test} from 'node:test';
import {readFileSync} from 'node:fs';
import {assertFails, assertSucceeds, initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {
  collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, setLogLevel, Timestamp, updateDoc,
} from 'firebase/firestore';

setLogLevel('silent'); // as recusas esperadas não poluem a saída

let env;

const hoje = () => {
  const d = new Date();
  return Timestamp.fromDate(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())));
};

const valido = (extra = {}) => ({
  v: 1,
  licoes: {'n0-m01-l01': '2026-12-09T10:00:00.000Z'},
  ultima: {id: 'n0-m01-l02', em: '2026-12-09T10:05:00.000Z'},
  dia: hoje(),
  gravacoesHoje: 1,
  atualizadoEm: serverTimestamp(),
  ...extra,
});

const google = (uid) => env.authenticatedContext(uid, {firebase: {sign_in_provider: 'google.com'}}).firestore();

// grava um documento "antigo" ignorando as regras (para testar o limite de frequência)
async function semRegras(uid, dados) {
  await env.withSecurityRulesDisabled((ctx) => setDoc(doc(ctx.firestore(), 'progresso', uid), dados));
}

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-learn-english',
    firestore: {rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8')},
  });
});
beforeEach(() => env.clearFirestore());
after(() => env.cleanup());

test('o dono cria, lê e apaga o próprio progresso', async () => {
  const db = google('ana');
  await assertSucceeds(setDoc(doc(db, 'progresso', 'ana'), valido()));
  await assertSucceeds(getDoc(doc(db, 'progresso', 'ana')));
  await assertSucceeds(deleteDoc(doc(db, 'progresso', 'ana')));
});

test('ninguém lê nem grava o progresso de outra pessoa', async () => {
  await semRegras('ana', {v: 1});
  const bia = google('bia');
  await assertFails(getDoc(doc(bia, 'progresso', 'ana')));
  await assertFails(setDoc(doc(bia, 'progresso', 'ana'), valido()));
  await assertFails(deleteDoc(doc(bia, 'progresso', 'ana')));
});

test('sem login, ou com outro provedor, nada passa', async () => {
  const anonimo = env.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(anonimo, 'progresso', 'ana')));
  await assertFails(setDoc(doc(anonimo, 'progresso', 'ana'), valido()));
  const senha = env.authenticatedContext('ana', {firebase: {sign_in_provider: 'password'}}).firestore();
  await assertFails(setDoc(doc(senha, 'progresso', 'ana'), valido()));
});

test('listar a coleção e outros caminhos são negados', async () => {
  const db = google('ana');
  await assertFails(getDoc(doc(db, 'outra', 'ana')));
  await assertFails(setDoc(doc(db, 'outra', 'ana'), {x: 1}));
  await assertFails(getDocs(collection(db, 'progresso')));
});

test('formato: campo extra, versão errada, data do cliente e excesso são recusados', async () => {
  const db = google('ana');
  const ref = doc(db, 'progresso', 'ana');
  await assertFails(setDoc(ref, valido({extra: 'x'})));
  await assertFails(setDoc(ref, valido({v: 2})));
  await assertFails(setDoc(ref, valido({atualizadoEm: Timestamp.now()})));
  await assertFails(setDoc(ref, valido({gravacoesHoje: 2})));
  await assertFails(setDoc(ref, valido({ultima: {id: 'x'.repeat(50), em: 'y'}})));
  const muitas = {};
  for (let i = 0; i < 1001; i += 1) muitas[`n0-m${String(i % 100).padStart(2, '0')}-l${String(i).padStart(4, '0')}`] = 'x';
  await assertFails(setDoc(ref, valido({licoes: muitas})));
  const {dia, ...semDia} = valido();
  await assertFails(setDoc(ref, semDia));
  await assertSucceeds(setDoc(ref, valido({ultima: null})));
});

test('limite de frequência: no máximo 1 gravação a cada 10 s', async () => {
  const db = google('ana');
  const ref = doc(db, 'progresso', 'ana');
  await assertSucceeds(setDoc(ref, valido()));
  await assertFails(setDoc(ref, valido({gravacoesHoje: 2})));
  await semRegras('ana', {...valido({gravacoesHoje: 1}), atualizadoEm: Timestamp.fromMillis(Date.now() - 11_000)});
  await assertSucceeds(setDoc(ref, valido({gravacoesHoje: 2})));
});

test('contador diário: soma 1 por gravação, para em 200 e recomeça no dia seguinte', async () => {
  const db = google('ana');
  const ref = doc(db, 'progresso', 'ana');
  const velho = Timestamp.fromMillis(Date.now() - 60_000);
  await semRegras('ana', {...valido({gravacoesHoje: 5}), atualizadoEm: velho});
  await assertFails(setDoc(ref, valido({gravacoesHoje: 5})), 'não pode repetir o número');
  await assertFails(setDoc(ref, valido({gravacoesHoje: 1})), 'não pode zerar no mesmo dia');
  await assertSucceeds(setDoc(ref, valido({gravacoesHoje: 6})));

  await semRegras('ana', {...valido({gravacoesHoje: 200}), atualizadoEm: velho});
  await assertFails(setDoc(ref, valido({gravacoesHoje: 201})), 'passou de 200 no dia');

  const ontem = Timestamp.fromMillis(hoje().toMillis() - 86_400_000);
  await semRegras('ana', {...valido({gravacoesHoje: 200}), dia: ontem, atualizadoEm: velho});
  await assertSucceeds(setDoc(ref, valido({gravacoesHoje: 1})), 'dia novo recomeça em 1');
});

test('updateDoc parcial também passa pelas mesmas regras', async () => {
  const db = google('ana');
  const ref = doc(db, 'progresso', 'ana');
  await semRegras('ana', {...valido(), atualizadoEm: Timestamp.fromMillis(Date.now() - 60_000)});
  await assertFails(updateDoc(ref, {licoes: {}}), 'sem atualizar contador e hora');
  await assertSucceeds(updateDoc(ref, {licoes: {}, gravacoesHoje: 2, dia: hoje(), atualizadoEm: serverTimestamp()}));
});

