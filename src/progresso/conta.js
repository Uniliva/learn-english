// Login opcional com Google e sincronização do progresso com a conta (Firebase).
//
// - O SDK do Firebase só é baixado quando o aluno clica em "Entrar" (ou passa o mouse
//   no botão), ou quando já entrou antes neste navegador. Quem não usa login não paga nada.
// - O progresso continua sendo lido e gravado no navegador (armazem.js); este módulo
//   só leva as mudanças para progresso/{uid} no Firestore e traz o que veio de outros aparelhos.
// - As gravações são agrupadas (15 s) e respeitam os limites das regras do Firestore
//   (firestore.rules): 1 gravação a cada 10 s e 200 por dia por conta.
// - Cada sincronização é uma transação: lê a conta, une com o que está aqui e grava só se mudou.
//   Se outro aparelho gravou no meio, a regra recusa e tentamos de novo depois.
import {useSyncExternalStore} from 'react';
import siteConfig from '@generated/docusaurus.config';
import {aoMudar, progresso} from './armazem';
import {iguais, mesclar} from './nucleo.mjs';

const MARCA = 'progresso:conta'; // "este navegador tem sessão": só então o SDK carrega sozinho
const AGRUPAR_MS = 15_000;
const INTERVALO_MIN_MS = 11_000; // a regra exige mais de 10 s entre gravações
const MAX_POR_DIA = 200;
const MAX_TENTATIVAS = 3;

const ESTADO_SERVIDOR = Object.freeze({fase: 'inicio', usuario: null, sync: 'ok', erro: null});
let estado = ESTADO_SERVIDOR;
const ouvintes = new Set();

let fb = null; // {auth, db, A: módulo auth, F: módulo firestore/lite}
let carregando = null;
let iniciado = false;
// Lições concluídas na última sincronização bem-sucedida deste aparelho ("base" da junção
// de três vias em nucleo.mjs). Fica salva no navegador para sobreviver a recarregamentos.
const CHAVE_BASE = 'progresso:base';
function lerBase() {
  try {
    const lista = JSON.parse(window.localStorage.getItem(CHAVE_BASE) || '[]');
    return Array.isArray(lista) ? lista.filter((id) => typeof id === 'string').slice(0, 1000) : [];
  } catch {
    return [];
  }
}
function gravarBase(lista) {
  try {
    if (lista) window.localStorage.setItem(CHAVE_BASE, JSON.stringify(lista));
    else window.localStorage.removeItem(CHAVE_BASE);
  } catch {
    // sem localStorage: a próxima sincronização vira união simples, sem perder nada
  }
}
let timer = null;
let ultimaGravacao = 0;
let emAndamento = false;
let tentativas = 0;
let pausadoAte = 0;

function definir(parcial) {
  estado = {...estado, ...parcial};
  ouvintes.forEach((f) => f());
}

export function useConta() {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => estado,
    () => ESTADO_SERVIDOR,
  );
}

function marca(valor) {
  try {
    if (valor === undefined) return window.localStorage.getItem(MARCA) === '1';
    if (valor) window.localStorage.setItem(MARCA, '1');
    else window.localStorage.removeItem(MARCA);
  } catch {
    // sem localStorage: a sessão do Firebase ainda funciona, só não carrega sozinha
  }
  return false;
}

// Só nos emuladores: credencial Google falsa, aceita apenas pelo emulador de Auth.
const credencialEmulador = (A, email) =>
  A.GoogleAuthProvider.credential(JSON.stringify({sub: email, email, email_verified: true, name: email}));

/** Baixa e inicia o Firebase uma vez só. */
export function carregar() {
  if (!carregando) {
    carregando = Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore/lite')])
      .then(([app, A, F]) => {
        const aplicativo = app.initializeApp(siteConfig.customFields.firebase);
        const auth = A.getAuth(aplicativo);
        auth.languageCode = 'pt-BR';
        const db = F.getFirestore(aplicativo);
        if (siteConfig.customFields.firebaseEmulador) {
          A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings: true});
          F.connectFirestoreEmulator(db, '127.0.0.1', 8080);
          // Só nos emuladores (testes automáticos): login sem popup, que depende de apis.google.com.
          window.__entrarNoEmulador = (email) => A.signInWithCredential(auth, credencialEmulador(A, email));
        }
        fb = {auth, db, A, F};
        A.onAuthStateChanged(auth, aoTrocarUsuario);
        return fb;
      })
      .catch((e) => {
        carregando = null;
        throw e;
      });
  }
  return carregando;
}

function aoTrocarUsuario(user) {
  if (user) {
    marca(true);
    tentativas = 0;
    definir({fase: 'entrou', usuario: {nome: user.displayName || '', email: user.email || ''}, erro: null});
    sincronizar();
    return;
  }
  const estavaDentro = estado.fase === 'entrou';
  marca(false);
  clearTimeout(timer);
  timer = null;
  gravarBase(null);
  definir({fase: 'saiu', usuario: null, sync: 'ok'});
  // ao sair, o progresso da conta não fica neste navegador (computador compartilhado)
  if (estavaDentro) progresso.limpar();
}

/** Chamado pelo botão da conta ao montar. Só carrega o SDK se já houve login aqui. */
export function iniciarConta() {
  if (iniciado) return;
  iniciado = true;
  aoMudar(() => {
    if (estado.fase === 'entrou') agendar(AGRUPAR_MS);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && timer) sincronizar();
  });
  window.addEventListener('online', () => {
    if (estado.fase === 'entrou') agendar(1000);
  });
  if (marca()) {
    definir({fase: 'carregando'});
    carregar().catch(() => definir({fase: 'saiu', erro: 'Não foi possível conectar à sua conta agora.'}));
  } else {
    definir({fase: 'saiu'});
  }
}

function agendar(atrasoMs) {
  clearTimeout(timer);
  const espera = Math.max(atrasoMs, ultimaGravacao + INTERVALO_MIN_MS - Date.now(), 0);
  timer = setTimeout(sincronizar, espera);
  if (estado.sync !== 'limite') definir({sync: 'pendente'});
}

const diaUtc = (agora = new Date()) =>
  new Date(Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate()));

const doRemoto = (dados) => (dados ? {v: 1, licoes: dados.licoes, ultima: dados.ultima} : null);

async function sincronizar() {
  clearTimeout(timer);
  timer = null;
  if (!fb || !fb.auth.currentUser) return;
  if (emAndamento) {
    agendar(2000);
    return;
  }
  if (Date.now() < pausadoAte) {
    definir({sync: 'limite'});
    return;
  }
  const espera = ultimaGravacao + INTERVALO_MIN_MS - Date.now();
  if (espera > 0) {
    agendar(espera);
    return;
  }

  emAndamento = true;
  definir({sync: 'enviando'});
  const {F, db} = fb;
  const ref = F.doc(db, 'progresso', fb.auth.currentUser.uid);
  const base = lerBase();
  try {
    const {unido, gravou} = await F.runTransaction(db, async (t) => {
      const snap = await t.get(ref);
      const remoto = snap.exists() ? snap.data() : null;
      const unido = mesclar(progresso.ler(), doRemoto(remoto), base);
      if (remoto && iguais(unido, doRemoto(remoto))) return {unido, gravou: false};
      // outro aparelho gravou há menos de 10 s: a regra recusaria; espera em vez de tentar
      const desde = remoto && remoto.atualizadoEm ? Date.now() - remoto.atualizadoEm.toMillis() : Infinity;
      if (desde < INTERVALO_MIN_MS) {
        throw Object.assign(new Error('gravação recente em outro aparelho'), {code: 'cedo', espera: INTERVALO_MIN_MS - desde});
      }
      const hoje = diaUtc();
      const mesmoDia = remoto && remoto.dia && remoto.dia.toMillis() === hoje.getTime();
      const n = mesmoDia ? remoto.gravacoesHoje + 1 : 1;
      if (n > MAX_POR_DIA) throw Object.assign(new Error('limite diário de gravações'), {code: 'limite-diario'});
      t.set(ref, {
        v: 1,
        licoes: unido.licoes,
        ultima: unido.ultima,
        dia: F.Timestamp.fromDate(hoje),
        gravacoesHoje: n,
        atualizadoEm: F.serverTimestamp(),
      });
      return {unido, gravou: true};
    });
    gravarBase(Object.keys(unido.licoes));
    if (gravou) ultimaGravacao = Date.now();
    tentativas = 0;
    // traz o que veio da conta sem perder o que o aluno fez enquanto a transação rodava
    progresso.substituir(mesclar(progresso.ler(), unido, base));
    if (!iguais(progresso.ler(), unido) && !timer) agendar(AGRUPAR_MS);
    definir({sync: timer ? 'pendente' : 'ok'});
  } catch (e) {
    if (e.code === 'cedo') {
      agendar(e.espera);
    } else if (e.code === 'limite-diario') {
      pausadoAte = diaUtc().getTime() + 86_400_000;
      definir({sync: 'limite'});
    } else if (e.code === 'permission-denied' && tentativas < MAX_TENTATIVAS) {
      // outro aparelho gravou há menos de 10 s, ou o dia virou no meio: tenta de novo
      tentativas += 1;
      ultimaGravacao = Date.now();
      agendar(INTERVALO_MIN_MS);
    } else if (e.code === 'unavailable' || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      definir({sync: 'offline'});
      agendar(60_000);
    } else {
      // eslint-disable-next-line no-console
      console.error('[progresso] falha ao sincronizar', e);
      definir({sync: 'erro'});
    }
  } finally {
    emAndamento = false;
  }
}

function mensagemDeErro(e) {
  switch (e && e.code) {
    case 'auth/popup-blocked':
      return 'O navegador bloqueou a janela de login. Clique em Entrar de novo.';
    case 'auth/network-request-failed':
      return 'Sem conexão. Tente de novo quando a internet voltar.';
    case 'auth/unauthorized-domain':
      return 'Este endereço não está autorizado para login.';
    default:
      return 'Não foi possível entrar agora. Tente de novo.';
  }
}

const ignorar = (e) => ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'].includes(e && e.code);

/** Precisa ser chamado direto do clique: o popup só abre sem bloqueio se não houver espera antes. */
export function entrar() {
  definir({erro: null});
  const abrir = ({auth, A}) => {
    const provedor = new A.GoogleAuthProvider();
    provedor.setCustomParameters({prompt: 'select_account'});
    return A.signInWithPopup(auth, provedor);
  };
  const tentativa = fb ? abrir(fb) : carregar().then(abrir);
  return tentativa.catch((e) => {
    if (!ignorar(e)) definir({erro: mensagemDeErro(e)});
  });
}

export async function sair() {
  if (!fb) return;
  if (timer) await sincronizar(); // não perde o que ainda estava para enviar
  await fb.A.signOut(fb.auth);
}

/** Apaga o progresso na conta e a conta no Firebase. O Google pede para confirmar o login antes. */
export async function apagarDados() {
  if (!fb || !fb.auth.currentUser) return;
  const {auth, A, F, db} = fb;
  const user = auth.currentUser;
  definir({erro: null});
  try {
    if (siteConfig.customFields.firebaseEmulador) {
      await A.reauthenticateWithCredential(user, credencialEmulador(A, user.email));
    } else {
      await A.reauthenticateWithPopup(user, new A.GoogleAuthProvider());
    }
    clearTimeout(timer);
    timer = null;
    await F.deleteDoc(F.doc(db, 'progresso', user.uid));
    await A.deleteUser(user); // dispara aoTrocarUsuario(null), que limpa este navegador
  } catch (e) {
    if (!ignorar(e)) definir({erro: 'Não foi possível apagar agora. Tente de novo.'});
  }
}

/** Pré-carrega o SDK quando o aluno mostra intenção (mouse/foco no botão). */
export function preparar() {
  carregar().catch(() => {});
}
