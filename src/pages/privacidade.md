---
title: Privacidade
description: O que o site Learn English guarda sobre você, onde e por quê.
---

# Privacidade

*Atualizada em 9 de dezembro de 2026.*

Este site é um curso de inglês gratuito. Ele não mostra anúncios e não usa ferramentas de análise ou rastreamento. O login com Google é **opcional**: todo o curso funciona sem ele.

## O que fica guardado no seu navegador

O site guarda algumas informações no seu navegador (no `localStorage`). Sem login, elas ficam **só aí**:

| O quê | Para quê |
| --- | --- |
| Lições, revisões e chefões que você marcou como concluídos, com a data | Mostrar o ✓ na barra lateral e contar seu progresso |
| A última lição que você abriu | O botão "Continuar de onde parei" na página inicial |
| Se você ligou o tema sépia e o modo foco | Abrir o site do jeito que você deixou |

Sem login, outro aparelho ou outro navegador não vê o seu progresso. Quem usa o mesmo navegador que você, no mesmo computador, vê.

### Como apagar

- **Uma lição:** abra a lição e clique em **Desmarcar** no fim da página.
- **Tudo:** apague os dados do site `english.uniii.com.br` nas configurações do navegador (no Chrome: cadeado ao lado do endereço → Configurações do site → Excluir dados).

## Serviços de terceiros

Abrir o site faz o seu navegador falar com estes serviços, que recebem dados técnicos como o seu endereço IP e o navegador que você usa:

- **GitHub Pages**, que hospeda o site. Veja a [política de privacidade do GitHub](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement).
- **Google Fonts**, que fornece as fontes do texto. Veja a [política de privacidade do Google](https://policies.google.com/privacy?hl=pt-BR).

## Login com Google (opcional)

Se você clicar em **Entrar**, o seu progresso passa a ser salvo também na sua conta, para continuar de onde parou em qualquer aparelho.

**O que é guardado e onde.** O login é feito pelo Google, por meio do Firebase Authentication. Ele guarda seu nome, e-mail e um identificador da conta. O progresso fica no Cloud Firestore, num banco em São Paulo (`southamerica-east1`), num documento identificado só por esse identificador. O documento contém:

| O quê | Para quê |
| --- | --- |
| Lições concluídas, com a data | Ver o mesmo progresso em qualquer aparelho |
| A última lição aberta, com a data | "Continuar de onde parei" em qualquer aparelho |
| Dia e quantidade de gravações no dia | Limitar o uso de cada conta, para o serviço gratuito não esgotar |

O site não recebe sua senha, não vê seus e-mails ou contatos e não pede nenhuma permissão além do nome e do e-mail. Ninguém além de você consegue ler o seu progresso: as regras do banco só liberam o documento para a própria conta.

**Ao sair**, o progresso da conta é apagado deste navegador, para a próxima pessoa no mesmo computador não ver.

**Para apagar tudo**, entre, clique na sua inicial no topo e escolha **Apagar meus dados**. O Google pede para você confirmar o login, e então o seu progresso e a sua conta no Firebase são apagados na hora.

Firebase e Google Cloud são serviços do Google. Veja a [política de privacidade do Google](https://policies.google.com/privacy?hl=pt-BR) e a [privacidade no Firebase](https://firebase.google.com/support/privacy).

## Seus direitos (LGPD)

A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante que você pode saber quais dados seus são tratados, corrigi-los e pedir que sejam apagados. Sem login, tudo fica no seu navegador e você controla pelos passos de "Como apagar". Com login, você pode ver o seu progresso no próprio site e apagar tudo pelo botão **Apagar meus dados**; para qualquer outro pedido, use o contato abaixo.

## Contato

Dúvidas sobre privacidade: abra uma conversa em [github.com/Uniliva/learn-english/issues](https://github.com/Uniliva/learn-english/issues).
