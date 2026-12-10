// Flashcards interativos no fim das lições, revisões, módulos e chefões.
// Os cartões chegam prontos do build (src/plugins/rehype-flashcards.mjs) como
// [[frente, verso, exemplo, dica], ...]. O "Sei" / "Ainda não" de cada cartão fica
// neste navegador (localStorage), pela frente do cartão: marcar numa lição vale também
// no módulo e no chefão. Não vai para a conta (o progresso da conta tem formato fixo).
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import {chaveDaFrente} from '@site/src/flashcards/extrair.mjs';
import styles from './styles.module.css';

const CHAVE = 'flashcards:v1';
const SENTIDO = 'flashcards:sentido';

function lerMarcas() {
  try {
    const m = JSON.parse(window.localStorage.getItem(CHAVE) || '{}');
    return m && typeof m === 'object' && !Array.isArray(m) ? m : {};
  } catch {
    return {};
  }
}
function gravarMarcas(m) {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(m));
  } catch {
    // sem localStorage: vale só nesta visita
  }
}

const embaralhar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function Falar({texto}) {
  const [pode, setPode] = useState(false);
  useEffect(() => setPode(typeof window !== 'undefined' && 'speechSynthesis' in window), []);
  if (!pode) return null;
  return (
    <button
      type="button"
      className={styles.falar}
      aria-label={`Ouvir: ${texto}`}
      title="Ouvir a pronúncia"
      onClick={(e) => {
        e.stopPropagation();
        const fala = new SpeechSynthesisUtterance(texto.replace(/\([^)]*\)/g, ''));
        fala.lang = 'en-GB';
        fala.rate = 0.9;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(fala);
      }}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a10 10 0 0 1 0 14" />
      </svg>
    </button>
  );
}

export default function Flashcards({cartoes: bruto = '[]', escopo = 'desta página'}) {
  const cartoes = useMemo(() => {
    try {
      const lista = typeof bruto === 'string' ? JSON.parse(bruto) : bruto;
      return lista.map(([frente, verso, exemplo, dica]) => ({frente, verso, exemplo, dica, chave: chaveDaFrente(frente)}));
    } catch {
      return [];
    }
  }, [bruto]);
  const todos = useMemo(() => cartoes.map((_, i) => i), [cartoes]);

  const [marcas, setMarcas] = useState({});
  const [baralho, setBaralho] = useState(todos);
  const [pos, setPos] = useState(0);
  const [virado, setVirado] = useState(false);
  const [sentido, setSentido] = useState('en'); // 'en': inglês na frente; 'pt': português na frente
  const [fim, setFim] = useState(false);
  const [aviso, setAviso] = useState('');
  const toque = useRef(null);
  const ignorarClique = useRef(false);
  const cartaoRef = useRef(null);

  useEffect(() => {
    setMarcas(lerMarcas());
    try {
      if (window.localStorage.getItem(SENTIDO) === 'pt') setSentido('pt');
    } catch {
      // padrão: inglês na frente
    }
    const outraAba = (e) => {
      if (e.key === CHAVE || e.key === null) setMarcas(lerMarcas());
    };
    window.addEventListener('storage', outraAba);
    return () => window.removeEventListener('storage', outraAba);
  }, []);

  useEffect(() => {
    setBaralho(todos);
    setPos(0);
  }, [todos]);

  const total = cartoes.length;
  const sei = cartoes.filter((c) => marcas[c.chave] === 1).length;
  const errados = cartoes.filter((c) => marcas[c.chave] === 0);
  const atual = cartoes[baralho[pos]];

  const irPara = useCallback(
    (novo) => {
      if (!baralho.length) return;
      const p = Math.max(0, Math.min(baralho.length - 1, novo));
      setPos(p);
      setVirado(false);
      setFim(false);
      setAviso(`Cartão ${p + 1} de ${baralho.length}`);
    },
    [baralho.length],
  );

  const virar = useCallback(() => {
    if (!atual) return;
    setVirado((v) => {
      const lado = !v;
      const mostra = lado === (sentido === 'en') ? atual.verso : atual.frente;
      setAviso(lado ? `Resposta: ${mostra}${atual.exemplo ? `. Exemplo: ${atual.exemplo}` : ''}` : `Frente: ${sentido === 'en' ? atual.frente : atual.verso}`);
      return lado;
    });
  }, [atual, sentido]);

  const marcar = useCallback(
    (valor) => {
      if (!atual) return;
      const novas = {...lerMarcas(), [atual.chave]: valor};
      gravarMarcas(novas);
      setMarcas(novas);
      if (pos + 1 < baralho.length) irPara(pos + 1);
      else {
        setFim(true);
        setVirado(false);
        setAviso('Fim do baralho.');
      }
    },
    [atual, pos, baralho.length, irPara],
  );

  const novoBaralho = (indices, msg) => {
    setBaralho(indices);
    setPos(0);
    setVirado(false);
    setFim(false);
    setAviso(msg);
    cartaoRef.current?.focus();
  };

  const revisarErrados = () => {
    const chaves = new Set(errados.map((c) => c.chave));
    novoBaralho(embaralhar(todos.filter((i) => chaves.has(cartoes[i].chave))), `Revisando ${chaves.size} cartões que você ainda não sabe.`);
  };

  const recomecar = () => {
    const novas = lerMarcas();
    for (const c of cartoes) delete novas[c.chave];
    gravarMarcas(novas);
    setMarcas(novas);
    novoBaralho(todos, 'Marcações desta página apagadas. Começando do primeiro cartão.');
  };

  const trocarSentido = () => {
    const novo = sentido === 'en' ? 'pt' : 'en';
    setSentido(novo);
    setVirado(false);
    try {
      window.localStorage.setItem(SENTIDO, novo);
    } catch {
      // só nesta visita
    }
    setAviso(novo === 'en' ? 'Inglês na frente.' : 'Português na frente.');
  };

  const teclas = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const noCartao = e.target === cartaoRef.current;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      irPara(pos + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      irPara(pos - 1);
    } else if (noCartao && (e.key === 's' || e.key === 'S') && !fim) {
      marcar(1);
    } else if (noCartao && (e.key === 'n' || e.key === 'N') && !fim) {
      marcar(0);
    }
  };

  // deslizar o dedo no cartão: esquerda = próximo, direita = anterior
  const inicioToque = (e) => {
    const t = e.touches[0];
    toque.current = {x: t.clientX, y: t.clientY};
  };
  const fimToque = (e) => {
    if (!toque.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - toque.current.x;
    const dy = t.clientY - toque.current.y;
    toque.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      ignorarClique.current = true;
      irPara(dx < 0 ? pos + 1 : pos - 1);
    }
  };

  if (!total) return null;

  const frenteTxt = atual ? (sentido === 'en' ? atual.frente : atual.verso) : '';
  const marca = atual ? marcas[atual.chave] : undefined;

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section className={styles.flashcards} aria-label={`Flashcards ${escopo}`} onKeyDown={teclas}>
      <div className={styles.topo}>
        <p className={styles.resumo}>
          <strong>{total}</strong> {total === 1 ? 'cartão' : 'cartões'} {escopo} · <span className={styles.sei}>✓ {sei} sei</span>
          {errados.length > 0 && <span className={styles.naoSei}> · ✗ {errados.length} ainda não</span>}
        </p>
        <div className={styles.barra} role="progressbar" aria-label="Cartões que você já sabe" aria-valuemin={0} aria-valuemax={total} aria-valuenow={sei}>
          <span style={{width: `${(sei / total) * 100}%`}} />
        </div>
      </div>

      {fim ? (
        <div className={styles.fim} role="status">
          <p className={styles.fimTitulo}>Fim do baralho! 🎉</p>
          <p>
            Você sabe {sei} de {total}.{' '}
            {errados.length ? `Faltam ${errados.length} para fixar.` : 'Todos fixados. Volte daqui a uns dias para ver se ficou.'}
          </p>
          <div className={styles.acoesFim}>
            {errados.length > 0 && (
              <button type="button" className="button button--primary" onClick={revisarErrados}>
                Revisar os {errados.length} que errei
              </button>
            )}
            <button type="button" className="button button--secondary" onClick={() => novoBaralho(embaralhar(todos), 'Baralho embaralhado.')}>
              Embaralhar e recomeçar
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.palco}>
            <button
              ref={cartaoRef}
              type="button"
              className={clsx(styles.cartao, virado && styles.virado, marca === 1 && styles.marcadoSei, marca === 0 && styles.marcadoNao)}
              aria-label={`${virado ? 'Verso' : 'Frente'}: ${virado ? (sentido === 'en' ? atual.verso : atual.frente) : frenteTxt}. Toque para virar.`}
              onClick={() => {
                if (ignorarClique.current) {
                  ignorarClique.current = false;
                  return;
                }
                virar();
              }}
              onTouchStart={inicioToque}
              onTouchEnd={fimToque}>
              <span className={styles.miolo} aria-hidden="true">
                <span className={clsx(styles.face, styles.faceFrente)}>
                  <span className={styles.rotulo}>{sentido === 'en' ? 'Inglês' : 'Português'}</span>
                  <span className={styles.texto} lang={sentido === 'en' ? 'en' : 'pt-BR'}>{frenteTxt}</span>
                  <span className={styles.dicaVirar}>Toque ou espaço para virar</span>
                </span>
                <span className={clsx(styles.face, styles.faceVerso)}>
                  <span className={styles.rotulo}>{sentido === 'en' ? 'Português' : 'Inglês'}</span>
                  <span className={styles.texto} lang={sentido === 'en' ? 'pt-BR' : 'en'}>{sentido === 'en' ? atual.verso : atual.frente}</span>
                  {atual.exemplo && (
                    <span className={styles.exemplo} lang="en">
                      {atual.exemplo}
                    </span>
                  )}
                  {atual.dica && <span className={styles.pronuncia}>🗣️ {atual.dica}</span>}
                </span>
              </span>
            </button>
            <Falar texto={atual.frente} />
          </div>

          <div className={styles.marcar}>
            <button type="button" className={clsx(styles.botao, styles.botaoNao)} onClick={() => marcar(0)} aria-keyshortcuts="N">
              ✗ Ainda não
            </button>
            <button type="button" className={clsx(styles.botao, styles.botaoSei)} onClick={() => marcar(1)} aria-keyshortcuts="S">
              ✓ Sei
            </button>
          </div>

          <div className={styles.nav}>
            <button type="button" className={styles.seta} onClick={() => irPara(pos - 1)} disabled={pos === 0} aria-label="Cartão anterior">
              ‹
            </button>
            <span className={styles.contador}>
              {pos + 1} / {baralho.length}
              {baralho.length !== total && <small> (revisão)</small>}
            </span>
            <button type="button" className={styles.seta} onClick={() => irPara(pos + 1)} disabled={pos >= baralho.length - 1} aria-label="Próximo cartão">
              ›
            </button>
          </div>
        </>
      )}

      <div className={styles.ferramentas}>
        <button type="button" className={styles.ferramenta} onClick={() => novoBaralho(embaralhar(todos), 'Baralho embaralhado.')}>
          🔀 Embaralhar
        </button>
        <button type="button" className={styles.ferramenta} onClick={revisarErrados} disabled={!errados.length}>
          ✗ Só os que errei ({errados.length})
        </button>
        {baralho.length !== total && (
          <button type="button" className={styles.ferramenta} onClick={() => novoBaralho(todos, 'Mostrando todos os cartões.')}>
            Todos
          </button>
        )}
        <button type="button" className={styles.ferramenta} onClick={trocarSentido} aria-pressed={sentido === 'pt'}>
          ⇄ {sentido === 'en' ? 'Português na frente' : 'Inglês na frente'}
        </button>
        <button type="button" className={styles.ferramenta} onClick={recomecar}>
          ↺ Recomeçar
        </button>
      </div>
      <p className={styles.atalhos}>Teclado: espaço vira · ← → navegam · S sei · N ainda não</p>
      <div className={styles.soLeitor} aria-live="polite" aria-atomic="true">
        {aviso}
      </div>
    </section>
  );
}
