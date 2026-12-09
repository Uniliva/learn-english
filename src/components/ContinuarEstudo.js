// Home: com progresso salvo, o botão principal leva para onde o aluno parou.
import React from 'react';
import Link from '@docusaurus/Link';
import {useProgresso} from '@site/src/progresso/armazem';
import {useItens} from '@site/src/progresso/itens';
import {proximoId, totalConcluido} from '@site/src/progresso/nucleo.mjs';

export default function ContinuarEstudo({primeiraLicao, className}) {
  const estado = useProgresso();
  const {ids, porId} = useItens();
  const feitas = totalConcluido(ids, estado);
  const comecou = feitas > 0 || estado.ultima;

  if (!comecou) {
    return (
      <Link className={className} to={primeiraLicao}>
        Começar pela lição 1
      </Link>
    );
  }
  const proximo = porId.get(proximoId(ids, estado));
  return (
    <>
      {proximo ? (
        <Link className={className} to={proximo.url}>
          Continuar: {proximo.titulo}
        </Link>
      ) : (
        <span className={className}>Curso concluído! 🎉</span>
      )}
      <p className="continuar-estudo__contagem">
        {feitas} de {ids.length} lições concluídas
      </p>
    </>
  );
}
