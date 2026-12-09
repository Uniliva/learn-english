// Lista das lições, revisões e chefões montada no build pelo plugin progresso-licoes.
import {usePluginData} from '@docusaurus/useGlobalData';
import {useMemo} from 'react';

export function useItens() {
  const {itens} = usePluginData('progresso-licoes');
  return useMemo(() => {
    const porDocId = new Map(itens.map((i) => [i.docId, i]));
    const porId = new Map(itens.map((i) => [i.id, i]));
    return {itens, ids: itens.map((i) => i.id), porDocId, porId};
  }, [itens]);
}
