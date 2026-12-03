# 🌐 Como o site é publicado

O site **https://english.uniii.com.br** é feito com [Docusaurus](https://docusaurus.io/), na estrutura padrão:

```
docs/                  todo o conteúdo do curso (vira /docs/... no site)
src/pages/index.js     página inicial
src/css/custom.css     cores e estilo
static/                arquivos servidos como estão (ícone e CNAME do domínio)
sidebars.js            barras laterais (Curso, Trilhas extras, Referência)
docusaurus.config.js   configuração do site
```

## Como funciona

- A cada push na branch `main`, o workflow `.github/workflows/deploy.yml` regera o `docs/indice.md`, gera o site e publica no GitHub Pages.
- As barras laterais são geradas pelas pastas de `docs/`. Lição, módulo, nível ou trilha nova aparece sozinha. O nome de cada pasta na barra vem do título do `index.md` dela, e a ordem vem do número no nome (`modulo-01`, `modulo-02`...).
- Pastas e arquivos que começam com `_` (como `docs/_modelos/`) não viram página.
- O domínio vem do arquivo `static/CNAME`.
- Arquivos `.md` são Markdown comum, então `<details>` e comentários `<!-- -->` funcionam. Use `.mdx` só se quiser componentes React numa página.
- Um link quebrado faz o build falhar, de propósito.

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
3. Na aba **Actions**, rode de novo o workflow "Publicar site" (ou faça um push na `main`).

### 2. Apontar o domínio
No painel de DNS de **uniii.com.br**, crie:

| Tipo | Nome | Valor |
|---|---|---|
| CNAME | `english` | `uniliva.github.io` |

Depois:
1. Volte em https://github.com/Uniliva/learn-english/settings/pages
2. Em **Custom domain**, confirme `english.uniii.com.br` e salve.
3. Quando o certificado sair (de minutos a algumas horas), marque **Enforce HTTPS**.

Para conferir se o DNS já propagou: `dig english.uniii.com.br +short` deve mostrar `uniliva.github.io.`
