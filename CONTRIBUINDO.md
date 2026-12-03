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
- [ ] Cards adicionados em `docs/flashcards/nivel-N.csv`
- [ ] Link da lição no `index.md` do módulo
- [ ] Anotou no diário de continuidade o que aconteceu na história
- [ ] Rodou `python3 scripts/curso.py indice`
- [ ] (Opcional) Conferiu no site com `npm start`

## Língua das explicações

| Nível | Explicações |
|---|---|
| 0 e 1 | Português |
| 2 | Português, com títulos e instruções em inglês |
| 3 | Metade a metade |
| 4 | Inglês, com notas em português nas partes difíceis |
| 5 e 6 | Inglês |
