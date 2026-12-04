---
tipo: licao
titulo: "Unless we fix it, nobody can pay"
nivel: 3
modulo: 04
licao: 02
duracao: 20 min
gramatica: unless (= if... not) no first conditional; if x unless; frases de reunião de crise (What's the impact? Who's on it?)
vocabulario: incident, outage, impact, customers, migration, database, roll back, rollback fails, logs, root cause, CTO, war room, status page, on it
status: pronto
criado: 2026-12-04
---

# Unless we fix it, nobody can pay

> **Nível 3 · Módulo 04 · Lição 02** · ⏱️ 20 min

## 🔁 Lembra?

1. Complete: "If something ___ (go) wrong, we ___ (roll) back."
   <details><summary>Resposta</summary>goes / 'll roll</details>

2. Corrija: "If it will rain, I'll stay home."
   <details><summary>Resposta</summary>If it rains, I'll stay home.</details>

3. Como se diz "Eu avisei"?
   <details><summary>Resposta</summary>I told you so.</details>

## 🎬 Cena

*Sexta, 16 de julho, 17h05. A sala "Liffey" virou uma *war room*. Casacos de volta nas cadeiras. Uma chamada de vídeo aberta na tela grande.*

**Maya:** OK, everybody. Incident. Priya, roll back, please.

**Priya:** *(digitando rápido)* Rolling back... *(pausa)* Maya, the rollback failed.

**Maya:** Failed? Why?

**Priya:** The release had a database migration. Unless we undo the migration first, the old version won't work with the new database.

**Jake:** *(baixinho)* I'm still not saying it.

*Um rosto novo aparece na chamada: mulher de uns cinquenta anos, cabelo grisalho curto, óculos de armação vermelha, num carro. Fiona Gallagher, a CTO.*

**Fiona:** Maya. I've just seen the alert. What's the impact?

**Maya:** Payments are down, Fiona. Nobody can pay on the platform. It started at five.

**Fiona:** How many customers?

**Maya:** About two thousand transactions per hour on a Friday evening.

**Fiona:** Right. Unless we fix this in the next hour, we'll have a very bad weekend. Who's on it?

**Maya:** Priya is on the migration. Rafa is on the logs. Jake is on the status page.

**Jake:** Me? I'm a designer!

**Maya:** Exactly. Make "we're fixing it" look beautiful.

**Fiona:** Good. I'll stay on the call. Don't mind me. I'm driving. *(pausa)* Unless you need me, I'll stay quiet.

*Rafa abre os logs. Milhares de linhas vermelhas. Ele lê devagar. Uma, duas, três vezes.*

**Rafa:** Maya... the errors aren't from the migration. The payment service can't connect to the database at all. "Connection refused."

**Priya:** That's impossible. Unless... unless the address is wrong.

**Maya:** Rafa, check the configuration. Priya, don't touch the migration unless we're sure.

**Rafa:** *(abrindo o arquivo de configuração, o coração acelerado)* Checking it now.

## 🔍 O que rolou aqui

| Inglês | Pronúncia aproximada | O que significa |
|---|---|---|
| **a war room** | a uór rúm | sala de crise |
| **Rolling back...** | rôu-lin bék | Voltando a versão... |
| **The rollback failed.** | dâ rôul-bék fêild | O rollback falhou. |
| **a database migration** | a dêi-ta-bêis mai-grêi-xân | uma migração de banco de dados |
| **Unless we undo the migration...** | ân-lés uí ân-dú dâ mai-grêi-xân | A não ser que a gente desfaça a migração... |
| **What's the impact?** | uóts di ím-pékt | Qual é o impacto? |
| **Nobody can pay.** | nôu-bó-di kén pêi | Ninguém consegue pagar. |
| **Who's on it?** | rúz ón it | Quem está cuidando disso? |
| **Priya is on the migration.** | prí-ia iz ón dâ mai-grêi-xân | A Priya está cuidando da migração. |
| **the status page** | dâ stêi-tâs pêidj | a página de status |
| **Don't mind me.** | dôunt máind mi | Não liguem para mim. |
| **Connection refused.** | kâ-nék-xân ri-fiúzd | Conexão recusada. |
| **unless we're sure** | ân-lés uír xúr | a não ser que a gente tenha certeza |

## 🧠 Gramática de bolso

**Bia:** *Unless* aparece umas cinco vezes na cena! É tipo "a não ser que"?

Exatamente! **unless** = **if... not** = "a não ser que", "a menos que", "se não". E ele funciona como o *if*: depois dele, **presente simples**.

### unless = if... not

| Com if... not | Com unless |
|---|---|
| **If** we **don't** fix it, we'll have a bad weekend. | **Unless** we fix it, we'll have a bad weekend. |
| **If** you **don't** need me, I'll stay quiet. | **Unless** you need me, I'll stay quiet. |
| Don't touch it **if** we're **not** sure. | Don't touch it **unless** we're sure. |

Repare: com *unless*, o verbo fica na **afirmativa**. O "não" já está dentro do *unless*.

### Unless + presente (nunca will)

> ✅ **Unless** we **fix** it in an hour... ❌ ~~Unless we will fix it~~

### Quando usar cada um?

*If... not* e *unless* dizem quase a mesma coisa. *Unless* soa mais forte, como uma **condição única** ("só se..."), e aparece muito em **avisos** e **ameaças**:

> **Unless** you hurry, we'll miss the bus.
> I won't call you **unless** it's urgent. *(só ligo se for urgente)*

### Frases de reunião de crise

| Pergunta | Resposta |
|---|---|
| **What's the impact?** | Payments are down. / Nobody can log in. |
| **Who's on it?** | Priya is on it. / I'm on it. |
| **What's the status?** | We're investigating. / We've found the cause. |
| **What's the ETA?** | About 30 minutes. *(previsão)* |

### 🚫 Erro clássico de brasileiro

**Usar "unless" com negativa (dupla negação) ou com will.**

> ❌ Unless we **don't** fix it, we'll have problems. *(= se a gente consertar, vai ter problema!)*
> ✅ Unless we fix it, we'll have problems.
> ❌ Unless it **will** rain, we'll go to the beach. → ✅ Unless it **rains**, we'll go to the beach.

## 🗣️ Fala aí

Transforme em voz alta as frases com **if... not** em frases com **unless**:

1. If you don't study, you won't pass.
2. If it doesn't rain, we'll go to the beach.
3. I won't call you if it isn't urgent.
4. If we don't leave now, we'll be late.
5. You can't come in if you don't have a ticket.

**Dica de ouro:** *unless* tem o tônico no fim: "ân-**lés**". E na fala, ele costuma ser seguido de uma mini-pausa: "Unless... we fix it". Essa pausa dá o tom de suspense que a cena teve. E *I'm on it* ("ái-mó-nit") é a resposta mais tranquilizadora que um chefe pode ouvir numa crise.

## ✍️ Mão na massa

**1. Reescreva com unless:**

a) If we don't fix it, nobody can pay.
b) If you don't need me, I'll stay quiet.
c) Don't touch the migration if you aren't sure.

<details><summary>Resposta</summary>a) Unless we fix it, nobody can pay. b) Unless you need me, I'll stay quiet. c) Don't touch the migration unless you're sure.</details>

**2. if ou unless?**

a) ___ you hurry, you'll miss the bus.
b) ___ you hurry, you'll catch the bus.
c) I'll come to the pub ___ I finish early.
d) I won't come ___ you invite me.

<details><summary>Resposta</summary>a) Unless b) If c) if d) unless</details>

**3. Complete a conversa de crise:**

> **A:** What's the ___?
> **B:** Nobody can log in.
> **A:** Who's ___ it?
> **B:** I'm ___ it.

<details><summary>Resposta</summary>impact / on / on</details>

**4. Corrija:**

a) Unless we don't fix it, we'll lose money.
b) Unless it will rain, we'll go out.
c) I won't call you unless it isn't urgent.

<details><summary>Resposta</summary>a) Unless we fix it, we'll lose money. b) Unless it rains, we'll go out. c) I won't call you unless it's urgent.</details>

**5. Responda sobre a cena:**

a) Why did the rollback fail?
b) Who is Fiona Gallagher?
c) What is each person on?
d) What did Rafa find in the logs?

<details><summary>Resposta</summary>a) Because the release had a database migration: the old version won't work with the new database unless they undo it. b) The CTO. c) Priya is on the migration, Rafa is on the logs, Jake is on the status page. d) The payment service can't connect to the database ("Connection refused").</details>

**6. Traduza:**

a) A não ser que a gente conserte isso, ninguém consegue pagar.
b) Qual é o impacto?
c) Deixa comigo. *(estou cuidando disso)*

<details><summary>Resposta</summary>a) Unless we fix this, nobody can pay. b) What's the impact? c) I'm on it.</details>

## 🎯 Missão do dia

Escreva **5 avisos ou regras** do seu trabalho, da sua casa ou do seu prédio usando **unless**:

> *Don't call me on Sunday unless it's an emergency.*
> *Unless you clean the kitchen, you can't use it.*

E escreva um **mini diálogo de crise** de 6 falas com *What's the impact? / Who's on it? / I'm on it.*

## 💡 Você sabia?

Muitas empresas de tecnologia têm uma ***status page***, uma página pública onde avisam os clientes quando algo está fora do ar (***an outage***) e quando volta. As palavras são escolhidas com cuidado: *investigating* (investigando), *identified* (causa identificada), *monitoring* (consertado, observando) e *resolved* (resolvido). E depois de um incidente sério, é comum escrever um ***post-mortem***: um relatório sobre o que aconteceu, a causa (***root cause***) e o que vai mudar, sem culpar pessoas. Esse estilo se chama ***blameless***, "sem culpados". Você vai ver um na Lição 04.

## 📌 Resumo em 3 linhas

1. **unless** = **if... not** = a não ser que (*Unless we fix it...*).
2. Depois de *unless*: **presente simples, afirmativo**. Nunca *will*, nunca dupla negação.
3. Crise: **What's the impact? Who's on it? I'm on it. What's the ETA?**

## 🃏 Flashcards

Os cards desta lição estão em [flashcards/nivel-3.csv](../../../flashcards/nivel-3.csv).
