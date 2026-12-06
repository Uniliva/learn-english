// Dois botões no navbar para ajudar na leitura:
// - Sépia: papel amarelado, mais confortável para ler por muito tempo.
//   Funciona por cima do modo claro; escolher o modo escuro desliga o sépia.
// - Modo foco: esconde a barra lateral e o índice à direita, deixando só o texto.
// As duas escolhas ficam salvas no navegador (localStorage).
// O script em docusaurus.config.js (headTags) aplica as escolhas antes da página aparecer.
import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import {useColorMode} from '@docusaurus/theme-common';

const CHAVE_SEPIA = 'leitura-sepia';
const CHAVE_FOCO = 'leitura-foco';

function ler(chave) {
  try {
    return localStorage.getItem(chave) === '1';
  } catch {
    return false;
  }
}

function salvar(chave, ligado) {
  try {
    if (ligado) localStorage.setItem(chave, '1');
    else localStorage.removeItem(chave);
  } catch {
    // navegador sem localStorage: a escolha vale só até recarregar
  }
}

function marcar(atributo, ligado) {
  if (ligado) document.documentElement.setAttribute(atributo, '');
  else document.documentElement.removeAttribute(atributo);
}

function IconeSepia() {
  // livro aberto
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5M12 6.5C14 5 17 4.5 20.5 5v13c-3.5-.5-6.5 0-8.5 1.5M12 6.5v13"
      />
    </svg>
  );
}

function IconeFoco({ligado}) {
  // setas para fora (expandir) ou para dentro (voltar ao normal)
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d={
          ligado
            ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'
            : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'
        }
      />
    </svg>
  );
}

export default function BotoesLeitura({mobile, className}) {
  const {colorMode, setColorMode} = useColorMode();
  const [sepia, setSepia] = useState(false);
  const [foco, setFoco] = useState(false);

  // lê as escolhas salvas depois de montar (no servidor não há localStorage)
  useEffect(() => {
    setSepia(ler(CHAVE_SEPIA));
    setFoco(ler(CHAVE_FOCO));
  }, []);

  // escolher o modo escuro desliga o sépia
  useEffect(() => {
    if (colorMode === 'dark' && sepia) {
      setSepia(false);
      salvar(CHAVE_SEPIA, false);
      marcar('data-sepia', false);
    }
  }, [colorMode, sepia]);

  // Esc sai do modo foco
  useEffect(() => {
    if (!foco) return undefined;
    const aoTeclar = (e) => {
      if (e.key === 'Escape') alternarFoco(false);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [foco]);

  function alternarSepia() {
    const novo = !sepia;
    if (novo && colorMode === 'dark') setColorMode('light');
    setSepia(novo);
    salvar(CHAVE_SEPIA, novo);
    marcar('data-sepia', novo);
  }

  function alternarFoco(valor) {
    const novo = typeof valor === 'boolean' ? valor : !foco;
    setFoco(novo);
    salvar(CHAVE_FOCO, novo);
    marcar('data-foco', novo);
  }

  const sepiaAtivo = sepia && colorMode !== 'dark';
  const textoSepia = sepiaAtivo ? 'Desligar tema sépia' : 'Ligar tema sépia (leitura)';
  const textoFoco = foco ? 'Sair do modo foco (Esc)' : 'Modo foco: esconder menu e índice';

  // no celular os botões já aparecem na barra do topo, então não se repetem no menu
  if (mobile) return null;

  return (
    <div className={clsx('botoes-leitura', className)}>
      <button
        type="button"
        className={clsx('botao-leitura', sepiaAtivo && 'botao-leitura--ativo')}
        onClick={alternarSepia}
        aria-pressed={sepiaAtivo}
        aria-label={textoSepia}
        title={textoSepia}>
        <IconeSepia />
      </button>
      <button
        type="button"
        className={clsx('botao-leitura', 'botao-leitura--foco', foco && 'botao-leitura--ativo')}
        onClick={() => alternarFoco()}
        aria-pressed={foco}
        aria-label={textoFoco}
        title={textoFoco}>
        <IconeFoco ligado={foco} />
      </button>
    </div>
  );
}
