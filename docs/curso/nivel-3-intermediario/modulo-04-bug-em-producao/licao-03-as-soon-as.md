---
tipo: licao
titulo: "As soon as it's green, we'll go"
nivel: 3
modulo: 04
licao: 03
duracao: 20 min
gramatica: orações de tempo no futuro com presente simples (as soon as, when, until, before, after); when x if
vocabulario: config file, environment variable, typo, review, approve, merge, hotfix, deploy, monitor, error rate, back up, up and running, sigh of relief
status: pronto
criado: 2026-12-04
---

# As soon as it's green, we'll go

> **Nível 3 · Módulo 04 · Lição 03** · ⏱️ 20 min

## 🔁 Lembra?

1. Reescreva com *unless*: "If we don't fix it, nobody can pay."
   <details><summary>Resposta</summary>Unless we fix it, nobody can pay.</details>

2. Corrija: "Unless we don't hurry, we'll be late."
   <details><summary>Resposta</summary>Unless we hurry, we'll be late.</details>

3. Como se pergunta "Quem está cuidando disso?"
   <details><summary>Resposta</summary>Who's on it?</details>

## 🎬 Cena

*Sexta, 16 de julho, 17h21. Rafa está com o arquivo de configuração aberto. Ele lê a linha do banco de dados. Uma vez. Duas vezes. Como aprendeu em março.*

**Rafa:** Found it. Look. The database address in production is "payments-db-**staging**". Not "payments-db-**prod**".

**Priya:** *(se aproximando da tela)* Oh no. Someone copied the staging config into the release. The service is trying to connect to a database that production can't see.

**Maya:** So it's not the migration. It's one word.

**Rafa:** One word. "Staging".

**Fiona:** *(na chamada, ainda dirigindo)* Brilliant. How long to fix it?

**Rafa:** As soon as I change the address, we can deploy a hotfix. But someone has to review it first.

**Priya:** I'll review it as soon as you open the pull request. Go!

*17h29. Rafa abre o pull request. Uma linha mudada. Priya aprova em vinte segundos.*

**Maya:** OK. When the hotfix is live, we'll watch the error rate for fifteen minutes. Nobody leaves until it's zero.

**Jake:** *(atualizando a página de status)* I'll update the status page as soon as you tell me. I've written "We've identified the issue". With a little blue icon. Very calming.

*17h35. Deploy. A barra de progresso anda devagar. Ninguém respira.*

**Priya:** Deployed.

*O gráfico de erros na tela grande: 94%... 60%... 12%... 0%.*

**Maya:** *(soltando o ar)* Zero. We're back up and running.

*A sala explode em aplausos. Jake joga o chapéu para cima. Ele cai em cima da Priya.*

**Fiona:** Well done, everyone. Maya, before you leave, send me a short summary. And Rafa?

**Rafa:** Yes?

**Fiona:** When you get to the office on Monday, come and see me. Ten o'clock.

*A chamada desliga. Rafa olha para Maya, pálido.*

**Rafa:** Is that good or bad?

**Maya:** *(sorrindo)* We'll find out on Monday. Now... pub. I promised the first round. I'll pay as soon as we get there.

## 🔍 O que rolou aqui

| Inglês | Pronúncia aproximada | O que significa |
|---|---|---|
| **Found it.** | fáund it | Achei. |
| **the database address** | dâ dêi-ta-bêis a-drés | o endereço do banco de dados |
| **Someone copied the staging config.** | sâm-uân kó-pid dâ stêi-djin kón-fig | Alguém copiou a configuração de staging. |
| **It's one word.** | its uân uârd | É uma palavra. |
| **As soon as I change it, we can deploy.** | éz sún éz ái tchêindj it, uí kén di-plói | Assim que eu mudar, a gente pode fazer deploy. |
| **I'll review it as soon as you open the PR.** | áil ri-viú it éz sún éz iú ôu-pân dâ pí-ár | Eu reviso assim que você abrir o PR. |
| **When the hotfix is live...** | uén dâ rót-fiks iz láiv | Quando a correção estiver no ar... |
| **Nobody leaves until it's zero.** | nôu-bó-di lívz ân-til its zí-rôu | Ninguém sai até chegar a zero. |
| **We've identified the issue.** | uív ai-dén-ti-fáid di í-xu | Identificamos o problema. |
| **We're back up and running.** | uír bék âp énd râ-nin | Voltamos a funcionar. |
| **before you leave** | bi-fór iú lív | antes de você sair |
| **come and see me** | kâm énd sí mi | venha falar comigo |
| **We'll find out on Monday.** | uíl fáind áut ón mân-dêi | A gente descobre na segunda. |

## 🧠 Gramática de bolso

**Bia:** "As soon as I **change** it" e "when the hotfix **is** live"... eles estão falando do futuro, mas usam o presente de novo!

É a mesma regra do *if*! Depois de **palavras de tempo** (*when, as soon as, until, before, after*), quando se fala do futuro, usa-se o **presente simples**. O *will* fica na outra parte da frase.

### Palavras de tempo + presente

| Palavra | Significado | Exemplo |
|---|---|---|
| **as soon as** | assim que | I'll review it **as soon as** you **open** the PR. |
| **when** | quando | **When** the hotfix **is** live, we'll watch the errors. |
| **until** | até (que) | Nobody leaves **until** it**'s** zero. |
| **before** | antes de / antes que | Send me a summary **before** you **leave**. |
| **after** | depois de / depois que | **After** we **fix** it, we'll go to the pub. |

> ❌ I'll call you as soon as I **will arrive**. → ✅ I'll call you as soon as I **arrive**.

### when x if

| when | if |
|---|---|
| **Vai** acontecer, com certeza. | **Talvez** aconteça. |
| **When** I get home, I'll call you. *(eu vou chegar em casa)* | **If** I get the job, I'll celebrate. *(talvez eu consiga)* |

> **When** you get to the office on Monday, come and see me. *(Fiona sabe que Rafa vai ao escritório)*
> **If** the error comes back, call me. *(talvez volte)*

### Português x inglês

O português usa o futuro do subjuntivo: "assim que eu **chegar**", "quando ele **estiver** pronto", "até **chegar** a zero". O inglês usa o **presente**: *as soon as I **arrive***, *when it**'s** ready*, *until it**'s** zero*.

### 🚫 Erro clássico de brasileiro

**Usar will depois de when / as soon as, e confundir when com if.**

> ❌ When I **will finish**, I'll call you. → ✅ When I **finish**, I'll call you.
> ❌ **If** I get home tonight, I'll call you. *(soa como se você talvez não voltasse para casa!)* → ✅ **When** I get home tonight, I'll call you.
> ❌ Wait here **until** I **will come** back. → ✅ Wait here **until** I **come** back.

## 🗣️ Fala aí

Complete em voz alta com o seu futuro real:

1. As soon as I finish this lesson, I'll...
2. When I get home today, I'll...
3. I won't stop studying English until I...
4. Before I go to bed tonight, I'll...
5. After I have dinner, I'll...

**Dica de ouro:** *as soon as* na fala vira quase uma palavra só: "â-**sún**-âz". O primeiro e o último *as* ficam fraquinhos, só "âz". O *soon* é o que importa: "**súúún**". E *up and running* soa "â-pân-**râ**-nin", tudo ligado.

## ✍️ Mão na massa

**1. Complete com o verbo no presente ou com will:**

a) As soon as Rafa ___ (open) the PR, Priya ___ (review) it.
b) When the hotfix ___ (be) live, we ___ (watch) the errors.
c) Nobody ___ (leave) until the error rate ___ (be) zero.
d) Send me a summary before you ___ (leave).

<details><summary>Resposta</summary>a) opens / 'll review b) is / 'll watch c) will leave / is d) leave</details>

**2. when ou if?**

a) ___ I get to Dublin, I'll text you. *(o voo já está marcado)*
b) ___ I get the promotion, I'll buy a new bike. *(talvez)*
c) ___ the system goes down again, call me. *(talvez)*
d) ___ you get to the office on Monday, come and see me.

<details><summary>Resposta</summary>a) When b) If c) If d) When</details>

**3. Escolha (as soon as, until, before, after):**

a) Wait here ___ I come back.
b) Brush your teeth ___ you go to bed.
c) I'll call you ___ I land. *(imediatamente)*
d) ___ we fix it, we'll go to the pub.

<details><summary>Resposta</summary>a) until b) before c) as soon as d) After</details>

**4. Corrija:**

a) I'll call you as soon as I will arrive.
b) When I will finish, I'll tell you.
c) Wait until I will come back.
d) If I go to bed tonight, I'll read a book.

<details><summary>Resposta</summary>a) I'll call you as soon as I arrive. b) When I finish, I'll tell you. c) Wait until I come back. d) When I go to bed tonight, I'll read a book.</details>

**5. Responda sobre a cena:**

a) What was the problem?
b) What did Priya do as soon as Rafa opened the PR?
c) What happened to the error rate after the hotfix?
d) What does Fiona want Rafa to do on Monday?

<details><summary>Resposta</summary>a) The production config had the staging database address ("payments-db-staging"). b) She reviewed and approved it (in twenty seconds). c) It went down to zero. d) To come and see her at ten o'clock.</details>

**6. Traduza:**

a) Assim que eu chegar, te ligo.
b) Quando você estiver pronto, me avisa.
c) Ninguém sai até chegar a zero.

<details><summary>Resposta</summary>a) As soon as I arrive, I'll call you. b) When you're ready, let me know. (ou tell me) c) Nobody leaves until it's zero.</details>

## 🎯 Missão do dia

Escreva o **plano de amanhã** em **8 frases**, ligando as ações com **as soon as, when, before, after** e **until**:

> *As soon as I wake up, I'll drink a glass of water. Before I leave home, I'll check my e-mails...*

## 💡 Você sabia?

Uma quantidade enorme de incidentes em produção no mundo da tecnologia não vem de código complicado, mas de **configuração**: um endereço errado, uma variável de ambiente esquecida, uma vírgula fora do lugar. Por isso, muitas equipes revisam mudanças de configuração com o mesmo cuidado que revisam código, e usam **nomes muito diferentes** para cada ambiente, justamente para o erro saltar aos olhos. O hábito do Rafa de **ler o nome do servidor duas vezes**, aprendido com o susto de março, é exatamente o tipo de lição que os *post-mortems* tentam transformar em regra.

## 📌 Resumo em 3 linhas

1. Depois de **when, as soon as, until, before, after** (futuro): **presente simples**.
2. **when** = vai acontecer. **if** = talvez aconteça.
3. "Assim que eu chegar" = *as soon as I **arrive***, nunca *as soon as I will arrive*.

## 🃏 Flashcards

Os cards desta lição estão em [flashcards/nivel-3.csv](../../../flashcards/nivel-3.csv).
