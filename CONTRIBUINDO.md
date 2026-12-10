# ➕ Como adicionar conteúdo

O curso foi montado para crescer sem precisar reorganizar nada. Todo o conteúdo fica em `docs/` (padrão do Docusaurus), tudo segue as mesmas convenções e o índice se regera sozinho.

## Convenções de nome

| O quê | Padrão | Exemplo |
|---|---|---|
| Nível | `docs/curso/nivel-N-nome/` (com `index.md`) | `docs/curso/nivel-1-basico/` |
| Módulo | `modulo-NN-nome/` (com `index.md`) | `modulo-04-supermercado/` |
| Lição | `licao-NN-nome.md` | `licao-02-some-or-any.md` |
| Revisão do módulo | `revisao.md` | |
| Chefão do nível | `chefao.md` (na pasta do nível) | |
| Trilha extra | `docs/trilhas/nome/NN-item.md` | `docs/trilhas/phrasal-verbs/03-out.md` |
| Vocabulário | `docs/vocabulario/tema.md` | `docs/vocabulario/comida.md` |
| Gramática (consulta) | `docs/gramatica/topico.md` | `docs/gramatica/present-perfect.md` |
| Flashcards | `docs/flashcards/nivel-N.csv` | `docs/flashcards/nivel-1.csv` |
| Modelos | `docs/_modelos/` | pastas com `_` não viram página no site |

Nomes sempre em minúsculas, sem acento, com hífen. Números com dois dígitos (`01`, `02`...) para a ordem ficar certa.

**Precisa encaixar algo no meio?** Use uma letra: `licao-02b-...md` fica entre a 02 e a 03, sem renumerar nada.

## Cabeçalho (frontmatter)

Todo arquivo de conteúdo começa com um cabeçalho. É dele que o índice tira título e status:

```yaml
---
tipo: licao
titulo: Hi, I'm Rafa!
nivel: 0
modulo: 01
licao: 01
status: pronto
---
```

**Status:** `planejado` (só a ideia) → `rascunho` (escrito, falta revisar) → `pronto`.

## Comandos

```bash
# nova lição no módulo (pega o próximo número sozinho)
python3 scripts/curso.py nova-licao docs/curso/nivel-1-basico/modulo-02-primeiro-dia "Título"

# novo módulo no nível
python3 scripts/curso.py novo-modulo docs/curso/nivel-1-basico "Título do módulo"

# novo nível
python3 scripts/curso.py novo-nivel "Nome do nível" C2

# novo item numa trilha extra
python3 scripts/curso.py novo-item docs/trilhas/ingles-para-tech "Título"

# regerar o docs/indice.md (rode sempre depois de adicionar ou mudar status)
python3 scripts/curso.py indice
```

Nova trilha extra: crie a pasta em `docs/trilhas/` com um `index.md` igual ao das outras e adicione na tabela de `docs/trilhas/index.md`.

**Links entre páginas** apontam para o arquivo `.md` (`../modulo-02-sons-do-ingles/index.md`), nunca para a pasta. Link quebrado faz o build do site falhar.

## Checklist para uma lição nova

- [ ] Partiu do modelo (`docs/_modelos/licao.md`), com todas as seções
- [ ] A cena continua a história (veja o diário em `docs/historia/arco-da-historia.md`) e usa os [personagens](docs/historia/personagens.md)
- [ ] Uma regra de gramática só
- [ ] Tem o 🚫 erro clássico de brasileiro
- [ ] O 🔁 Lembra? puxa itens de 1, 3 e 7 lições atrás
- [ ] 5 a 8 exercícios variados, com respostas em `<details>`
- [ ] Missão pequena e concreta
- [ ] Falas da cena separadas por linha em branco
- [ ] Cards na seção `## 🃏 Flashcards` (tabela) e/ou em `docs/flashcards/nivel-N.csv`
- [ ] Link da lição no `index.md` do módulo
- [ ] Anotou no diário de continuidade o que aconteceu na história
- [ ] Rodou `python3 scripts/curso.py indice`
- [ ] (Opcional) Conferiu no site com `npm start`

## 🃏 Flashcards no site

Toda lição, revisão, página de módulo e chefão ganha um baralho interativo no site: o cartão vira com clique, toque ou espaço, ← → navegam, dá para marcar **Sei** / **Ainda não**, embaralhar, revisar só os que errou, trocar o lado (português na frente) e ouvir a pronúncia. O que o aluno marcou fica no navegador (`localStorage`, chave `flashcards:v1`), pela frente do cartão: marcar numa lição vale no módulo e no chefão também.

Ninguém precisa reescrever as lições: os cartões são montados no build (`src/flashcards/extrair.mjs`, testes em `tests/flashcards.test.mjs`).

### Forma recomendada: seção `## 🃏 Flashcards` com tabela

```markdown
## 🃏 Flashcards

| Frente | Verso | Exemplo |
|---|---|---|
| Nice to meet you. | Prazer em te conhecer. | Hi, I'm Rafa. Nice to meet you. |
| See you! | Até mais! | |

Os cards desta lição também estão em [flashcards/nivel-0.csv](../../../flashcards/nivel-0.csv).
```

- Vale qualquer título `##` que tenha a palavra **Flashcards** (com ou sem 🃏).
- A tabela precisa das colunas **Frente** e **Verso** (ou **Inglês** e **Português**); **Exemplo** é opcional. Frente em inglês, verso em português.
- No site, o componente entra logo abaixo do título e **as tabelas dessa seção somem** (viraram cartões). O resto da seção, como a linha do CSV, continua aparecendo.

### Bloco rápido ```` ```flashcards ````

Em qualquer página (lição, trilha, referência), uma linha por cartão: `frente | verso | exemplo opcional`. Linhas vazias e linhas começando com `#` são ignoradas. O bloco nunca aparece como código.

````markdown
```flashcards
hello | olá | Hello, I'm Rafa.
bye | tchau
```
````

Se a página não tem seção Flashcards, o baralho entra no fim, com o título "🃏 Flashcards".

### O que entra sozinho

1. **Seção Flashcards e blocos** da própria página (têm prioridade).
2. **CSV do nível** (`docs/flashcards/nivel-N.csv`), pelas tags que batem com o frontmatter: lição pega `nN mMM lLL`; revisão e `index.md` do módulo pegam `nN mMM`; chefão pega `nN`.
3. **Vocabulário da lição**: a tabela da seção `## 🔍 ...` com uma coluna **Inglês** e uma de significado (**O que significa**, **Português**, **Significado**...). A pronúncia aproximada aparece no verso.
4. **Módulo e revisão** juntam também a seção Flashcards, os blocos e o vocabulário de todas as lições da pasta; o **chefão** junta as lições do nível inteiro.

Frentes repetidas entram uma vez só (sem diferenciar maiúsculas, pontuação, acentos e notas entre parênteses). Vale a primeira, na ordem acima; exemplo e pronúncia que faltarem são completados pelos repetidos. Página sem nenhum cartão não mostra nada.

### Desligar numa página

```yaml
---
flashcards: false
---
```

Com `flashcards: false`, a página não ganha baralho e também não entrega os cartões dela para o módulo ou o chefão.

**No `npm start`:** os cartões que vêm de outro arquivo (CSV, lições do módulo) só atualizam quando a própria página muda ou quando você reinicia o `npm start`. O `npm run build` sempre pega tudo (o plugin `src/plugins/flashcards-cache.mjs` refaz o cache quando algum cartão muda).

## Língua das explicações

| Nível | Explicações |
|---|---|
| 0 e 1 | Português |
| 2 | Português, com títulos e instruções em inglês |
| 3 | Metade a metade |
| 4 | Inglês, com notas em português nas partes difíceis |
| 5 e 6 | Inglês |
