// Marca com ✓ (via CSS) o módulo ou nível em que todas as lições foram concluídas.
import React, {useMemo} from 'react';
import Category from '@theme-original/DocSidebarItem/Category';
import clsx from 'clsx';
import {useProgresso} from '@site/src/progresso/armazem';
import {useItens} from '@site/src/progresso/itens';

function docIdsDentro(item, saida = []) {
  if (item.type === 'link' && item.docId) saida.push(item.docId);
  (item.items || []).forEach((filho) => docIdsDentro(filho, saida));
  return saida;
}

export default function CategoriaComProgresso({item, ...props}) {
  const estado = useProgresso();
  const {porDocId} = useItens();
  const ids = useMemo(
    () => docIdsDentro(item).map((d) => porDocId.get(d)?.id).filter(Boolean),
    [item, porDocId],
  );
  const completa = ids.length > 0 && ids.every((id) => estado.licoes[id]);
  if (!completa) return <Category item={item} {...props} />;
  return <Category item={{...item, className: clsx(item.className, 'item-concluido')}} {...props} />;
}
