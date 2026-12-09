// Plugin do build: monta a lista das páginas que contam como progresso
// (lições, revisões e chefões), na ordem do curso, e publica como "global data".
// O site usa essa lista para o botão "Concluir", o ✓ na barra lateral e o "Continuar".
// O id de cada página vem do frontmatter (nivel, modulo, licao), não do nome do arquivo,
// para o progresso do aluno não se perder quando uma lição for renomeada ou movida.
// Dois arquivos com o mesmo id fazem o build falhar.
import {compararIds, idDoFrontmatter} from '../progresso/nucleo.mjs';

const TIPOS = new Set(['licao', 'revisao', 'chefao']);

export default function progressoLicoes() {
  return {
    name: 'progresso-licoes',
    async allContentLoaded({allContent, actions}) {
      const docs = allContent['docusaurus-plugin-content-docs']?.default;
      if (!docs) throw new Error('[progresso-licoes] plugin de docs não encontrado');
      const porId = new Map();
      for (const versao of docs.loadedVersions) {
        for (const doc of versao.docs) {
          const fm = doc.frontMatter || {};
          if (!TIPOS.has(fm.tipo)) continue;
          const id = idDoFrontmatter(fm);
          if (!id) {
            throw new Error(`[progresso-licoes] ${doc.source}: frontmatter sem nivel/modulo/licao para tipo "${fm.tipo}"`);
          }
          if (porId.has(id)) {
            throw new Error(`[progresso-licoes] id repetido "${id}" em ${doc.source} e ${porId.get(id).fonte}`);
          }
          porId.set(id, {id, docId: doc.id, url: doc.permalink, titulo: doc.title, fonte: doc.source});
        }
      }
      const itens = [...porId.values()]
        .sort((a, b) => compararIds(a.id, b.id))
        .map(({id, docId, url, titulo}) => ({id, docId, url, titulo}));
      actions.setGlobalData({itens});
    },
  };
}
