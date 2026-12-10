// Os cartões de uma página podem vir de outros arquivos (CSV do nível, lições do módulo).
// O cache do webpack só olha o próprio arquivo, então um build local poderia mostrar
// cartões velhos. Este plugin põe na versão do cache uma impressão digital de todos os
// cartões do curso: se algum mudar, o cache é refeito; se não, nada muda.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {cartoesDoArquivo} from './rehype-flashcards.mjs';

function arquivosMd(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((d) => {
    if (d.name.startsWith('_') || d.name.startsWith('.')) return [];
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return arquivosMd(p);
    return /\.mdx?$/.test(d.name) ? [p] : [];
  });
}

export function impressaoDosCartoes(raizDocs) {
  const h = crypto.createHash('sha256');
  for (const f of arquivosMd(raizDocs).sort()) h.update(f).update(JSON.stringify(cartoesDoArquivo(f)));
  return h.digest('hex').slice(0, 12);
}

export default function flashcardsCache(context) {
  const raizDocs = path.join(context.siteDir, 'docs');
  let impressao = null;
  return {
    name: 'flashcards-cache',
    getPathsToWatch: () => [path.join(raizDocs, 'flashcards', '*.csv')],
    configureWebpack(config) {
      if (!config.cache || typeof config.cache !== 'object') return {};
      impressao ??= impressaoDosCartoes(raizDocs);
      return {cache: {...config.cache, version: `${config.cache.version || ''}-cartoes-${impressao}`}};
    },
  };
}
