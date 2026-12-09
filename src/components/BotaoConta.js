// Navbar: "Entrar" (login opcional com Google) ou o menu da conta (sair, apagar meus dados).
import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {apagarDados, entrar, iniciarConta, preparar, sair, useConta} from '@site/src/progresso/conta';

const TEXTO_SYNC = {
  ok: 'Progresso salvo na sua conta.',
  pendente: 'Salvando na sua conta…',
  enviando: 'Salvando na sua conta…',
  offline: 'Sem conexão: o progresso fica aqui e vai para a conta quando a internet voltar.',
  limite: 'Limite diário atingido: o progresso fica aqui e vai para a conta amanhã.',
  erro: 'Não foi possível salvar na conta agora. O progresso continua salvo neste navegador.',
};

function IconeGoogle() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function BotaoConta({mobile, className}) {
  const {fase, usuario, sync, erro} = useConta();
  const [aberto, setAberto] = useState(false);
  const caixa = useRef(null);

  useEffect(() => iniciarConta(), []);

  // fecha o menu ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (e) => caixa.current && !caixa.current.contains(e.target) && setAberto(false);
    const esc = (e) => e.key === 'Escape' && setAberto(false);
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [aberto]);

  if (fase === 'inicio' || fase === 'carregando') {
    return <span className={clsx('conta conta--carregando', className)} aria-hidden="true" />;
  }

  if (fase !== 'entrou') {
    return (
      <div className={clsx('conta', mobile && 'conta--mobile', className)}>
        <button
          type="button"
          className="conta__entrar"
          onClick={entrar}
          onPointerEnter={preparar}
          onFocus={preparar}
          onTouchStart={preparar}
          title="Entrar com Google para salvar o progresso na sua conta">
          <IconeGoogle />
          <span>Entrar</span>
        </button>
        {erro && (
          <p className="conta__erro" role="alert">
            {erro}
          </p>
        )}
      </div>
    );
  }

  const inicial = (usuario.nome || usuario.email || '?').trim().charAt(0).toUpperCase();
  const confirmarApagar = () => {
    // confirm() é síncrono, então o popup do Google ainda abre sem bloqueio logo depois
    // eslint-disable-next-line no-alert
    if (window.confirm('Apagar seu progresso salvo na conta e sair? Isso não pode ser desfeito.')) apagarDados();
  };

  return (
    <div className={clsx('conta', mobile && 'conta--mobile', className)} ref={caixa}>
      <button
        type="button"
        className="conta__avatar"
        aria-haspopup="true"
        aria-expanded={aberto}
        aria-label={`Sua conta: ${usuario.email}`}
        title={usuario.email}
        onClick={() => setAberto((v) => !v)}>
        {inicial}
        {sync !== 'ok' && <span className={clsx('conta__sinal', `conta__sinal--${sync}`)} aria-hidden="true" />}
      </button>
      {aberto && (
        <div className="conta__menu" role="menu">
          <p className="conta__quem">
            {usuario.nome && <strong>{usuario.nome}</strong>}
            <span>{usuario.email}</span>
          </p>
          <p className="conta__sync" aria-live="polite">
            {TEXTO_SYNC[sync] || TEXTO_SYNC.ok}
          </p>
          {erro && (
            <p className="conta__erro" role="alert">
              {erro}
            </p>
          )}
          <button type="button" role="menuitem" className="conta__item" onClick={sair}>
            Sair
          </button>
          <button type="button" role="menuitem" className="conta__item conta__item--perigo" onClick={confirmarApagar}>
            Apagar meus dados
          </button>
          <Link className="conta__privacidade" to="/privacidade" onClick={() => setAberto(false)}>
            Privacidade
          </Link>
        </div>
      )}
    </div>
  );
}
