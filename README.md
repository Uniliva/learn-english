---
sidebar_label: Início
---

# 📘 Learn English

**Um curso de inglês do zero à fluência, contado como uma série.**

Rafa é dev em Recife, recebe uma proposta para trabalhar em Dublin e não fala quase nada de inglês. Você aprende junto: cada lição é uma cena da história, cada módulo é um episódio e cada nível é uma temporada. No básico, Rafa pede café e se apresenta. No fim, negocia salário, entende piada e conta sua história num palco.

## ✨ Por que este curso não é chato

- 🎬 **Uma história de verdade**, com personagens fixos e gancho no fim das lições
- ⏱️ **Lições de 15 a 20 minutos**, uma regra de gramática por vez
- 🧠 **Gramática explicada como um amigo explicaria**, em português no começo, virando inglês aos poucos
- 🚫 **Erro clássico de brasileiro** em toda lição
- ✍️ **Exercícios curtos** com resposta escondida para clicar
- 🎯 **Missões da vida real** em vez de dever de casa
- 🔁 **Revisão espaçada** embutida: toda lição começa relembrando coisas de 1, 3 e 7 lições atrás
- 👾 **Chefão no fim de cada nível** para saber se pode avançar
- 🃏 **Flashcards** prontos para o Anki

## 🚀 Comece por aqui

1. Leia [COMO-ESTUDAR.md](COMO-ESTUDAR.md) (5 minutos, prometo)
2. Conheça os [personagens](historia/personagens.md)
3. Primeira lição: [Hi, I'm Rafa!](curso/nivel-0-arrancada/modulo-01-primeiro-contato/licao-01-hi-im-rafa.md)

## 🗺️ Mapa

| Nível | CEFR | Temporada | |
|---|---|---|---|
| [0 Arrancada](curso/nivel-0-arrancada/README.md) | A0 | A Oferta | primeiras frases, sons, sobrevivência |
| [1 Básico](curso/nivel-1-basico/README.md) | A1 | Chegando em Dublin | presente, rotina, dia a dia |
| [2 Pré-intermediário](curso/nivel-2-pre-intermediario/README.md) | A2 | Fazendo a vida | passado, futuro, contar histórias |
| [3 Intermediário](curso/nivel-3-intermediario/README.md) | B1 | Raízes | present perfect, condicionais, reuniões |
| [4 Intermediário avançado](curso/nivel-4-intermediario-avancado/README.md) | B2 | Subindo de nível | voz passiva, apresentações, debate |
| [5 Fluência](curso/nivel-5-fluencia/README.md) | C1 | Em casa | idioms, negociação, humor, storytelling |
| [6 Além](curso/nivel-6-alem/README.md) | C2 | em aberto | |

- 📋 Plano completo, módulo por módulo: [PLANO.md](PLANO.md)
- 📑 O que já está escrito: [INDICE.md](INDICE.md)
- 🛤️ Trilhas extras (pronúncia, phrasal verbs, inglês para tech...): [trilhas/](trilhas/README.md)
- 🧠 Gramática por tópico: [gramatica/](gramatica/README.md)
- 📚 Vocabulário por tema: [vocabulario/](vocabulario/README.md)
- 🃏 Flashcards: [flashcards/](flashcards/README.md)

## 📁 Estrutura

```
learn-english/
├── README.md               você está aqui
├── COMO-ESTUDAR.md         rotina, revisão espaçada, configurações
├── PLANO.md                mapa completo de níveis e módulos
├── INDICE.md               gerado automaticamente: o que já existe
├── CONTRIBUINDO.md         como adicionar conteúdo novo
├── SITE.md                 como o site é publicado
├── curso/
│   └── nivel-N-nome/
│       ├── README.md
│       ├── chefao.md
│       └── modulo-NN-nome/
│           ├── README.md
│           ├── licao-NN-nome.md
│           └── revisao.md
├── trilhas/<trilha>/NN-item.md
├── historia/               personagens e arco da história
├── gramatica/              referência por tópico
├── vocabulario/            listas por tema
├── flashcards/             um CSV por nível (Anki)
├── modelos/                modelos de lição, módulo, revisão, chefão
├── scripts/curso.py        gera o índice e cria lições e módulos novos
├── docusaurus.config.js    configuração do site
├── sidebars.js             barras laterais do site (geradas pelas pastas)
├── src/, static/           estilo, ícone e CNAME do site
└── .github/workflows/      deploy automático no GitHub Pages
```

## ➕ Adicionando conteúdo

```bash
python3 scripts/curso.py nova-licao curso/nivel-0-arrancada/modulo-01-primeiro-contato "Título"
python3 scripts/curso.py novo-modulo curso/nivel-1-basico "Título do módulo"
python3 scripts/curso.py novo-item trilhas/phrasal-verbs "Título"
python3 scripts/curso.py indice
```

Detalhes e convenções em [CONTRIBUINDO.md](CONTRIBUINDO.md).

## 🌐 Site

O curso também é publicado como site em **https://english.uniii.com.br**, feito com [Docusaurus](https://docusaurus.io/).
O site lê direto as pastas do repositório: criou uma lição, ela aparece no site no próximo push para `main`.
Como funciona e o que configurar uma única vez: [SITE.md](SITE.md).

## 📊 Progresso

Lições prontas e em rascunho: veja o rodapé do [INDICE.md](INDICE.md).
