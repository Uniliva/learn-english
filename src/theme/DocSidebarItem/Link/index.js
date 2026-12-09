// Marca com ✓ (via CSS) as lições concluídas na barra lateral.
import React from 'react';
import Link from '@theme-original/DocSidebarItem/Link';
import clsx from 'clsx';
import {useProgresso} from '@site/src/progresso/armazem';
import {useItens} from '@site/src/progresso/itens';

export default function LinkComProgresso({item, ...props}) {
  const estado = useProgresso();
  const licao = useItens().porDocId.get(item.docId);
  const feita = licao && estado.licoes[licao.id];
  if (!feita) return <Link item={item} {...props} />;
  return <Link item={{...item, className: clsx(item.className, 'item-concluido')}} {...props} />;
}
