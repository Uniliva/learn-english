# ➕ Como adicionar conteúdo

O curso foi montado para crescer sem precisar reorganizar nada. Tudo segue as mesmas convenções e o índice se regera sozinho.

## Convenções de nome

| O quê | Padrão | Exemplo |
|---|---|---|
| Nível | `curso/nivel-N-nome/` | `curso/nivel-1-basico/` |
| Módulo | `modulo-NN-nome/` | `modulo-04-supermercado/` |
| Lição | `licao-NN-nome.md` | `licao-02-some-or-any.md` |
| Revisão do módulo | `revisao.md` | |
| Chefão do nível | `chefao.md` (na pasta do nível) | |
| Trilha extra | `trilhas/nome/NN-item.md` | `trilhas/phrasal-verbs/03-out.md` |
| Vocabulário | `vocabulario/tema.md` | `vocabulario/comida.md` |
| Gramática (consulta) | `gramatica/topico.md` | `gramatica/present-perfect.md` |
| Flashcards | `flashcards/nivel-N.csv` | `flashcards/nivel-1.csv` |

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
python3 scripts/curso.py nova-licao curso/nivel-1-basico/modulo-02-primeiro-dia "Título"

# novo módulo no nível
python3 scripts/curso.py novo-modulo curso/nivel-1-basico "Título do módulo"

# novo nível
python3 scripts/curso.py novo-nivel "Nome do nível" C2

# novo item numa trilha extra
python3 scripts/curso.py novo-item trilhas/ingles-para-tech "Título"

# regerar o INDICE.md (rode sempre depois de adicionar ou mudar status)
python3 scripts/curso.py indice
```

Nova trilha extra: crie a pasta em `trilhas/` com um `README.md` igual ao das outras e adicione na tabela de `trilhas/README.md`.

## Checklist para uma lição nova

- [ ] Partiu do modelo (`modelos/licao.md`), com todas as seções
- [ ] A cena continua a história (veja o diário em `historia/arco-da-historia.md`) e usa os [personagens](historia/personagens.md)
- [ ] Uma regra de gramática só
- [ ] Tem o 🚫 erro clássico de brasileiro
- [ ] O 🔁 Lembra? puxa itens de 1, 3 e 7 lições atrás
- [ ] 5 a 8 exercícios variados, com respostas em `<details>`
- [ ] Missão pequena e concreta
- [ ] Cards adicionados em `flashcards/nivel-N.csv`
- [ ] Link da lição no `README.md` do módulo
- [ ] Anotou no diário de continuidade o que aconteceu na história
- [ ] Rodou `python3 scripts/curso.py indice`

## Língua das explicações

| Nível | Explicações |
|---|---|
| 0 e 1 | Português |
| 2 | Português, com títulos e instruções em inglês |
| 3 | Metade a metade |
| 4 | Inglês, com notas em português nas partes difíceis |
| 5 e 6 | Inglês |
