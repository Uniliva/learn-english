// Fim de cada lição, revisão ou chefão: botão para marcar como concluída.
// Abrir a página também registra onde o aluno parou ("Continuar de onde parei" na home).
import React, {useEffect} from 'react';
import clsx from 'clsx';
import {progresso, useProgresso} from '@site/src/progresso/armazem';

const formatarData = (iso) =>
  new Date(iso).toLocaleDateString('pt-BR', {day: 'numeric', month: 'long', year: 'numeric'});

export default function ConcluirLicao({item}) {
  const estado = useProgresso();
  const concluidaEm = estado.licoes[item.id];

  useEffect(() => {
    progresso.visitar(item.id);
  }, [item.id]);

  return (
    <div className={clsx('concluir-licao', concluidaEm && 'concluir-licao--feita')}>
      <p className="concluir-licao__texto" aria-live="polite">
        {concluidaEm ? `✅ Concluída em ${formatarData(concluidaEm)}.` : 'Terminou? Marque para acompanhar seu progresso.'}
      </p>
      <button
        type="button"
        className={clsx('button', concluidaEm ? 'button--secondary button--outline' : 'button--primary')}
        aria-pressed={Boolean(concluidaEm)}
        onClick={() => (concluidaEm ? progresso.desmarcar(item.id) : progresso.concluir(item.id))}>
        {concluidaEm ? 'Desmarcar' : 'Concluir'}
      </button>
    </div>
  );
}
