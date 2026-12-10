// Testes da montagem dos cartões: `npm test`
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  cartoesDaPagina, cartoesDeBlocos, cartoesDoTexto, chaveDaFrente, juntar, lerCsv, lerFrontmatter, limparMd, tagsDaPagina,
} from '../src/flashcards/extrair.mjs';
import {cartoesDoArquivo} from '../src/plugins/rehype-flashcards.mjs';

const fm = (campos) => `---\n${Object.entries(campos).map(([k, v]) => `${k}: ${v}`).join('\n')}\n---\n`;
const LICAO = fm({tipo: 'licao', nivel: 0, modulo: '01', licao: '02'});

const VOCAB = `
## 🔍 O que rolou aqui

| Inglês | Pronúncia aproximada | O que significa |
|---|---|---|
| **Hi! / Hello!** | rái / rêlôu | Oi! / Olá! |
| **See you!** | sí iú | Até mais! |
`;

const CSV = `frente;verso;tags
Hi! / Hello!;Oi! / Olá! (do CSV);n0 m01 l02
Thank you!;Obrigado!;n0 m01 l02
maybe x may be;maybe = talvez; may be = pode ser;n0 m01 l02
Outra lição;Outra;n0 m01 l03
Outro módulo;Outro;n0 m02 l01
`;

test('frontmatter: tipos, números como texto e flashcards: false', () => {
  const {fm: f, corpo} = lerFrontmatter(`${fm({tipo: 'licao', titulo: '"Oi: tudo"', flashcards: false})}# Título`);
  assert.equal(f.tipo, 'licao');
  assert.equal(f.titulo, 'Oi: tudo');
  assert.equal(f.flashcards, false);
  assert.equal(corpo, '# Título');
});

test('limpa Markdown das células', () => {
  assert.equal(limparMd('**Hi!** *(rindo)* `code` [link](x.md)'), 'Hi! (rindo) code link');
  assert.equal(limparMd('a<br>b'), 'a / b');
});

test('frentes iguais têm a mesma chave, sem notas entre parênteses', () => {
  assert.equal(chaveDaFrente('**Hi! / Hello!**'), chaveDaFrente('hi / hello'));
  assert.equal(chaveDaFrente('There\'s a park. (não "have")'), chaveDaFrente("There's a park."));
  assert.notEqual(chaveDaFrente('ship'), chaveDaFrente('sheep'));
});

test('CSV: ponto e vírgula a mais fica no verso, tags separadas', () => {
  const c = lerCsv(CSV);
  assert.equal(c.length, 5);
  assert.deepEqual(c[2], {frente: 'maybe x may be', verso: 'maybe = talvez; may be = pode ser', tags: ['n0', 'm01', 'l02']});
});

test('tags da página pelo frontmatter', () => {
  assert.deepEqual(tagsDaPagina({tipo: 'licao', nivel: '0', modulo: '1', licao: '2'}), ['n0', 'm01', 'l02']);
  assert.deepEqual(tagsDaPagina({tipo: 'revisao', nivel: '1', modulo: '03'}), ['n1', 'm03']);
  assert.deepEqual(tagsDaPagina({tipo: 'modulo', nivel: '1', modulo: '03'}), ['n1', 'm03']);
  assert.deepEqual(tagsDaPagina({tipo: 'chefao', nivel: '2'}), ['n2']);
  assert.equal(tagsDaPagina({tipo: 'nivel', nivel: '2'}), null);
  assert.equal(tagsDaPagina({titulo: 'x'}), null);
});

test('lição: seção Flashcards primeiro, depois CSV, depois vocabulário, sem repetir frentes', () => {
  const texto = `${LICAO}# Lição
${VOCAB}
## 🃏 Flashcards

| Frente | Verso | Exemplo |
|---|---|---|
| See you! | Até mais! (manual) | See you tomorrow! |

Os cards também estão em [flashcards/nivel-0.csv](../../../flashcards/nivel-0.csv).
`;
  const c = cartoesDaPagina(texto, {csv: lerCsv(CSV)});
  assert.deepEqual(c.map((x) => x.frente), ['See you!', 'Hi! / Hello!', 'Thank you!', 'maybe x may be']);
  assert.equal(c[0].verso, 'Até mais! (manual)');
  assert.equal(c[0].exemplo, 'See you tomorrow!');
  assert.equal(c[0].dica, 'sí iú', 'ganha a pronúncia do vocabulário');
  assert.equal(c[1].verso, 'Oi! / Olá! (do CSV)', 'CSV vence o vocabulário');
  assert.ok(!c.some((x) => /csv/i.test(x.frente)), 'o link do CSV não vira cartão');
});

test('seção "## Flashcards" sem emoji também vale', () => {
  const c = cartoesDoTexto(`${LICAO}## Flashcards\n\n| Frente | Verso |\n|---|---|\n| cat | gato |\n`);
  assert.deepEqual(c, [{frente: 'cat', verso: 'gato'}]);
});

test('tabela fora da seção Flashcards e do 🔍 não vira cartão', () => {
  const c = cartoesDoTexto(`${LICAO}## 🧠 Gramática\n\n| Inglês | Português |\n|---|---|\n| I am | eu sou |\n`);
  assert.deepEqual(c, []);
});

test('bloco ```flashcards: frente | verso | exemplo, ignora linhas vazias e comentários', () => {
  const corpo = 'Texto\n\n```flashcards\n# comentário\nhello | olá | Hello, I\'m Rafa.\n\nbye | tchau\nsó frente\n```\n';
  assert.deepEqual(cartoesDeBlocos(corpo), [
    {frente: 'hello', verso: 'olá', exemplo: "Hello, I'm Rafa."},
    {frente: 'bye', verso: 'tchau'},
  ]);
  // "## Flashcards" dentro de um bloco de código não conta como seção
  assert.deepEqual(cartoesDoTexto(`${LICAO}\`\`\`md\n## Flashcards\n| Frente | Verso |\n|---|---|\n| a | b |\n\`\`\`\n`), []);
});

test('flashcards: false desliga a página', () => {
  const texto = `${fm({tipo: 'licao', nivel: 0, modulo: '01', licao: '02', flashcards: false})}${VOCAB}`;
  assert.deepEqual(cartoesDaPagina(texto, {csv: lerCsv(CSV)}), []);
});

test('módulo e revisão juntam o CSV do módulo e as lições irmãs', () => {
  const irma = `${LICAO}${VOCAB}\n\`\`\`flashcards\nwave | acenar\n\`\`\`\n`;
  const desligada = `${fm({tipo: 'licao', nivel: 0, modulo: '01', licao: '03', flashcards: false})}${'```flashcards\nnão | entra\n```'}`;
  const modulo = cartoesDaPagina(`${fm({tipo: 'modulo', nivel: 0, modulo: '01'})}# Módulo`, {csv: lerCsv(CSV), irmas: [irma, desligada]});
  assert.deepEqual(modulo.map((x) => x.frente), ['Hi! / Hello!', 'Thank you!', 'maybe x may be', 'Outra lição', 'wave', 'See you!']);
});

test('página sem nada não tem cartões', () => {
  assert.deepEqual(cartoesDaPagina('# Só texto\n\nNada aqui.'), []);
});

test('juntar completa exemplo e dica com os repetidos', () => {
  const r = juntar([{frente: 'a', verso: '1'}], [{frente: 'A', verso: '2', exemplo: 'ex', dica: 'ê'}]);
  assert.deepEqual(r, [{frente: 'a', verso: '1', exemplo: 'ex', dica: 'ê'}]);
});

test('curso de verdade: toda lição, revisão, módulo e chefão com CSV tem cartões', () => {
  const raiz = path.resolve('docs/curso');
  const semCartoes = [];
  const andar = (dir) => {
    for (const d of fs.readdirSync(dir, {withFileTypes: true})) {
      const p = path.join(dir, d.name);
      if (d.isDirectory()) andar(p);
      else if (/\.md$/.test(d.name)) {
        const {fm: f} = lerFrontmatter(fs.readFileSync(p, 'utf8'));
        if (!['licao', 'revisao', 'modulo', 'chefao'].includes(f.tipo) || f.status === 'planejado') continue;
        if (!fs.existsSync(path.resolve(`docs/flashcards/nivel-${f.nivel}.csv`))) continue;
        if (!cartoesDoArquivo(p).length) semCartoes.push(path.relative(raiz, p));
      }
    }
  };
  andar(raiz);
  assert.deepEqual(semCartoes, []);
});
