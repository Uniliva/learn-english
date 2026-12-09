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

Precisa de Node 24.12 ou mais novo.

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

## 🔐 Progresso e login com Google

- O progresso (lições concluídas e "continuar de onde parei") fica no navegador (`src/progresso/armazem.js`). As regras puras estão em `src/progresso/nucleo.mjs`, com testes em `tests/progresso.test.mjs` (`npm test`).
- O login é **opcional** e usa o Firebase (projeto `learn-english-ebea4`): Authentication com Google e Cloud Firestore em `southamerica-east1`. O código fica em `src/progresso/conta.js` e o botão em `src/components/BotaoConta.js`. O SDK só é baixado quando o aluno vai entrar.
- A configuração web do Firebase em `docusaurus.config.js` é **pública**. Não existe nenhum segredo no repositório nem no GitHub.
- As regras do banco ficam em `firestore.rules`: cada conta só acessa `progresso/{uid}`, com formato fixo e limite de 1 gravação a cada 10 s e 200 por dia. Os testes estão em `tests/regras.test.mjs` e rodam no emulador com `npm run test:regras` (precisa de Java).

### Publicar as regras do Firestore

As regras **não** são publicadas pelo GitHub Actions, de propósito: assim não fica nenhuma credencial guardada lá. Rode no seu computador:

```bash
npx firebase login                              # só na primeira vez, abre o navegador
npm run test:regras                             # as regras precisam passar nos testes
npx firebase deploy --only firestore:rules
```

### Testar o login no seu computador sem tocar no projeto real

```bash
npm run emuladores                              # terminal 1: Auth e Firestore locais
FIREBASE_EMULADOR=1 npm start                   # terminal 2: o site usa os emuladores
```
