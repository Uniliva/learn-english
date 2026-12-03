# 🌐 Como o site é publicado

O site **https://english.uniii.com.br** é gerado com [Docusaurus](https://docusaurus.io/) a partir das mesmas pastas do curso.
Não existe uma cópia do conteúdo para o site: o Markdown de `curso/`, `trilhas/`, `historia/`, `gramatica/`, `vocabulario/` e `flashcards/` vira página direto.

## Como funciona

- A cada push na branch `main`, o workflow `.github/workflows/deploy.yml` regera o `INDICE.md`, gera o site e publica no GitHub Pages.
- As barras laterais são montadas pelas pastas. Lição, módulo, nível ou trilha nova aparece no site sozinha, com o nome tirado do título do `README.md` da pasta.
- A pasta `modelos/` não vai para o site.
- O domínio vem do arquivo `static/CNAME`.
- Arquivos `.md` são Markdown comum, então `<details>` e comentários `<!-- -->` funcionam. Use `.mdx` só se quiser componentes React numa página.
- Links entre páginas devem apontar para o arquivo (`../modulo-02-sons-do-ingles/README.md`), não para a pasta. Assim funcionam no GitHub e no site. Um link quebrado faz o build falhar de propósito.
- Títulos com `:` no cabeçalho precisam de aspas (`titulo: "Listening: séries"`). O script `curso.py` já faz isso sozinho.

## Ver o site no seu computador

```bash
npm install        # só na primeira vez
npm start          # abre em http://localhost:3000 e atualiza enquanto você edita
npm run build      # gera a versão final em build/, igual ao que vai para o ar
```

Precisa de Node 20 ou mais novo.

## ✅ Configuração única (só uma vez)

### 1. Ativar o GitHub Pages
1. Abra https://github.com/Uniliva/learn-english/settings/pages
2. Em **Build and deployment → Source**, escolha **GitHub Actions**.
3. Faça um push na `main` (ou rode o workflow "Publicar site" na aba Actions).

### 2. Apontar o domínio
No painel de DNS de **uniii.com.br** (onde o domínio está registrado ou hospedado), crie:

| Tipo | Nome | Valor |
|---|---|---|
| CNAME | `english` | `uniliva.github.io` |

Depois:
1. Volte em https://github.com/Uniliva/learn-english/settings/pages
2. Em **Custom domain**, confirme `english.uniii.com.br` e salve.
3. Quando o certificado sair (de minutos a algumas horas), marque **Enforce HTTPS**.

Para conferir se o DNS já propagou: `dig english.uniii.com.br +short` deve mostrar `uniliva.github.io.`
