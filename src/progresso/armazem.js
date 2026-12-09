// Guarda o progresso no navegador (localStorage) e avisa os componentes quando ele muda,
// inclusive quando muda em outra aba. No servidor (build) o progresso é sempre vazio,
// e useSyncExternalStore troca pelo valor salvo logo depois de a página carregar.
import {useSyncExternalStore} from 'react';
import {concluir, desmarcar, normalizar, registrarVisita, vazio} from './nucleo.mjs';

const CHAVE = 'progresso:v1';
const VAZIO = Object.freeze(vazio());
const ouvintes = new Set();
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
  if (novo === atual) return;
  atual = novo;
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {
    // sem localStorage (modo privado antigo, cota cheia): vale só nesta visita
  }
  ouvintes.forEach((f) => f());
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

export const progresso = {
  concluir: (id) => gravar(concluir(ler(), id)),
  desmarcar: (id) => gravar(desmarcar(ler(), id)),
  visitar: (id) => gravar(registrarVisita(ler(), id)),
};
