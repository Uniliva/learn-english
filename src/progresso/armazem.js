// Guarda o progresso no navegador (localStorage) e avisa os componentes quando ele muda,
// inclusive quando muda em outra aba. No servidor (build) o progresso é sempre vazio,
// e useSyncExternalStore troca pelo valor salvo logo depois de a página carregar.
// Com login, src/progresso/conta.js escuta as mudanças feitas pelo aluno (aoMudar)
// e envia para a conta; o que vem da conta entra por progresso.substituir().
import {useSyncExternalStore} from 'react';
import {concluir, desmarcar, normalizar, registrarVisita, vazio} from './nucleo.mjs';

const CHAVE = 'progresso:v1';
const VAZIO = Object.freeze(vazio());
const ouvintes = new Set(); // componentes React
const mudancas = new Set(); // sincronização com a conta: (tipo, id) a cada ação do aluno
let atual = null; // cache do que foi lido, para o snapshot ser estável entre renders

function ler() {
  if (atual) return atual;
  try {
    const texto = window.localStorage.getItem(CHAVE);
    atual = texto ? normalizar(JSON.parse(texto)) : vazio();
  } catch {
    // JSON corrompido ou localStorage bloqueado: começa do zero sem quebrar a página
    atual = vazio();
  }
  return atual;
}

function gravar(novo) {
  if (novo === atual) return false;
  atual = novo;
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {
    // sem localStorage (modo privado antigo, cota cheia): vale só nesta visita
  }
  ouvintes.forEach((f) => f());
  return true;
}

function acao(tipo, id, funcao) {
  if (gravar(funcao(ler(), id))) mudancas.forEach((f) => f(tipo, id));
}

function assinar(f) {
  ouvintes.add(f);
  const outraAba = (e) => {
    if (e.key === CHAVE || e.key === null) {
      atual = null;
      f();
    }
  };
  window.addEventListener('storage', outraAba);
  return () => {
    ouvintes.delete(f);
    window.removeEventListener('storage', outraAba);
  };
}

export function useProgresso() {
  return useSyncExternalStore(assinar, ler, () => VAZIO);
}

/** Escuta as ações do aluno (não as que vêm da conta). Devolve a função para parar. */
export function aoMudar(f) {
  mudancas.add(f);
  return () => mudancas.delete(f);
}

export const progresso = {
  ler,
  concluir: (id) => acao('concluir', id, concluir),
  desmarcar: (id) => acao('desmarcar', id, desmarcar),
  visitar: (id) => acao('visitar', id, registrarVisita),
  /** Troca tudo pelo que veio da conta (já normalizado e unido). */
  substituir: (novo) => gravar(normalizar(novo)),
  /** Ao sair da conta: o progresso dela não fica neste navegador. */
  limpar: () => {
    try {
      window.localStorage.removeItem(CHAVE);
    } catch {
      // nada a limpar
    }
    atual = null;
    gravar(vazio());
  },
};
