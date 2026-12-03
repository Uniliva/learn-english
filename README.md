# 📘 Learn English

**Um curso de inglês do zero à fluência, contado como uma série.**

Rafa é dev em Recife, recebe uma proposta para trabalhar em Dublin e não fala quase nada de inglês. Você aprende junto: cada lição é uma cena da história, cada módulo é um episódio e cada nível é uma temporada.

👉 **Leia o curso no site: https://english.uniii.com.br**

## 📁 Estrutura

```
learn-english/
├── docs/                    todo o conteúdo do curso
│   ├── intro.md             apresentação do curso
│   ├── como-estudar.md      rotina, revisão espaçada, configurações
│   ├── plano.md             mapa completo de níveis e módulos
│   ├── indice.md            gerado automaticamente: o que já existe
│   ├── curso/
│   │   └── nivel-N-nome/
│   │       ├── index.md
│   │       ├── chefao.md
│   │       └── modulo-NN-nome/
│   │           ├── index.md
│   │           ├── licao-NN-nome.md
│   │           └── revisao.md
│   ├── trilhas/<trilha>/NN-item.md
│   ├── historia/            personagens e arco da história
│   ├── gramatica/           referência por tópico
│   ├── vocabulario/         listas por tema
│   ├── flashcards/          um CSV por nível (Anki)
│   └── _modelos/            modelos de lição, módulo, revisão, chefão (não vão para o site)
├── scripts/curso.py         gera o índice e cria lições e módulos novos
├── src/                     página inicial e estilo do site
├── static/                  ícone e CNAME do domínio
├── docusaurus.config.js
├── sidebars.js
├── CONTRIBUINDO.md          como adicionar conteúdo novo
└── SITE.md                  como o site é publicado e configurado
```

## ➕ Adicionando conteúdo

```bash
python3 scripts/curso.py nova-licao docs/curso/nivel-0-arrancada/modulo-01-primeiro-contato "Título"
python3 scripts/curso.py novo-modulo docs/curso/nivel-1-basico "Título do módulo"
python3 scripts/curso.py novo-item docs/trilhas/phrasal-verbs "Título"
python3 scripts/curso.py indice
```

Convenções e checklist em [CONTRIBUINDO.md](CONTRIBUINDO.md).

## 🌐 Site

```bash
npm install
npm start
```

Publicação automática no GitHub Pages a cada push na `main`. Detalhes em [SITE.md](SITE.md).
