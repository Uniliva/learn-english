---
tipo: revisao
titulo: "Revisão: Bug em produção"
nivel: 3
modulo: 04
status: pronto
criado: 2026-12-04
---

# 🔄 Revisão: Bug em produção

> **Nível 3 · Módulo 04 · Revisão** · ⏱️ 20 min

## 📖 Mini-história

*Quinta, 22 de julho, 11h. All-hands da Brightloop. Quarenta pessoas. Rafa projeta o post-mortem que escreveu. A voz treme na primeira frase e depois firma.*

> **Post-mortem: Payment outage, Friday 16 July** 🔴→🟢
>
> **Summary:** Payments were down for 40 minutes. Nobody could pay on the platform.
>
> **Timeline:**
> - 16:45 We deployed the weekly release.
> - 17:00 The alert fired. Error rate: 94%.
> - 17:05 The rollback failed because of a database migration.
> - 17:21 We found the root cause in the configuration.
> - 17:35 We deployed a hotfix.
> - 17:40 Error rate: 0%. We were back up and running.
>
> **Root cause:** The production config had the staging database address. One word: "staging".
>
> **Lessons learned:** Small changes can have big impacts. Configuration needs the same review as code.
>
> **Action items:**
> 1. If the production config has the word "staging", the pipeline will stop the deploy.
> 2. If a release has a migration, we'll test the rollback before we deploy.
> 3. Unless it's an emergency, we won't deploy after 3 p.m. on Fridays.

*Perguntas. Um rapaz do time de vendas levanta a mão: "Will customers get a refund for failed payments?" Rafa respira. "I don't know, but I'll find out. I'll send you an answer as soon as I talk to Finance." Fiona, no fundo da sala, faz um joinha discreto. Jake aplaude a terceira ação de pé.*

*22h. Flat. O celular toca. É a Bia, com a voz diferente.*

> **Bia:** Rafa, calma, tá tudo bem. Mas a vó caiu no banheiro hoje à tarde. Quebrou o pulso. Já engessou, já está em casa, reclamando de tudo. Ela não queria que eu te contasse. "Ele vai se preocupar."

*Rafa desliga, olha pela janela a chuva de julho em Dublin e, pela primeira vez desde que assinou o contrato, faz uma pergunta que não tem coragem de dizer em voz alta.*

## ✅ Checklist: eu consigo...

- [ ] usar o **first conditional** (*If + presente, will + verbo*) para consequências prováveis
- [ ] usar **unless** (= *if... not*) sem dupla negação
- [ ] usar **when, as soon as, until, before, after** + **presente** para o futuro
- [ ] diferenciar **when** (vai acontecer) de **if** (talvez)
- [ ] falar numa crise: *What's the impact? Who's on it? I'm on it.*
- [ ] responder o que não sei: *I don't know, but I'll find out. / Let me check and get back to you.*

## ✍️ Exercícios misturados

**1. Complete com o tempo certo:**

a) If a release ___ (have) a migration, we ___ (test) the rollback.
b) I ___ (send) you an answer as soon as I ___ (talk) to Finance.
c) Unless it ___ (be) an emergency, we ___ (not / deploy) on Friday afternoons.
d) When Rafa ___ (finish) the presentation, people ___ (ask) questions.

<details><summary>Resposta</summary>a) has / 'll test b) 'll send / talk c) 's / won't deploy d) finishes / will ask</details>

**2. Responda sobre o post-mortem:**

a) How long were payments down?
b) Why did the rollback fail?
c) What was the root cause?
d) What did Rafa say when he didn't know the answer?

<details><summary>Resposta</summary>a) For 40 minutes. b) Because of a database migration. c) The production config had the staging database address. d) "I don't know, but I'll find out."</details>

**3. if ou when?**

a) ___ the alert fires, check the logs. *(talvez)*
b) ___ I get home, I'll call Bia. *(com certeza)*
c) ___ customers ask for a refund, Finance will answer. *(talvez)*

<details><summary>Resposta</summary>a) If b) When c) If</details>

**4. Reescreva com unless:**

a) If it isn't urgent, don't call me.
b) If we don't test the rollback, we'll have problems.

<details><summary>Resposta</summary>a) Unless it's urgent, don't call me. b) Unless we test the rollback, we'll have problems.</details>

**5. Ache e corrija os erros:**

a) If we will deploy now, it will break.
b) I'll call you as soon as I will land.
c) Unless we don't hurry, we'll miss the train.
d) If I get home tonight, I'll cook. *(você com certeza vai para casa)*
e) I will verify and return to you.

<details><summary>Resposta</summary>a) If we deploy now, it will break. b) I'll call you as soon as I land. c) Unless we hurry, we'll miss the train. d) When I get home tonight, I'll cook. e) I'll check and get back to you.</details>

**6. Traduza:**

a) Se der errado, a gente volta a versão.
b) A não ser que seja urgente, não me liga.
c) Assim que eu souber, te aviso.
d) Não sei, mas vou descobrir.

<details><summary>Resposta</summary>a) If it goes wrong, we'll roll back. b) Unless it's urgent, don't call me. c) As soon as I know, I'll tell you. (ou I'll let you know) d) I don't know, but I'll find out.</details>

## 🎯 Missão do módulo

Pense num **problema real** do seu trabalho, estudo ou casa (um sistema lento, uma reunião que sempre atrasa, a pia que entope). Escreva um **plano de ação de 8 frases**:

- 3 frases com **if** (*If it happens again, I'll...*);
- 2 com **unless**;
- 2 com **as soon as** ou **when**;
- 1 com **until**.

Bônus: apresente o plano em voz alta, como o Rafa no all-hands, em menos de 1 minuto.

## 🔁 E lá de trás

1. look for ou look after? "I'm ___ my keys."
   <details><summary>Resposta</summary>looking for</details>

2. Coloque o pronome: "Put off the meeting." → "Put ___ ___."
   <details><summary>Resposta</summary>Put it off.</details>

3. for ou since? "I've worked here ___ two years."
   <details><summary>Resposta</summary>for</details>

4. Corrija: "I've seen him yesterday."
   <details><summary>Resposta</summary>I saw him yesterday.</details>

5. Faça a pergunta: "you / ever / give / a presentation in English?"
   <details><summary>Resposta</summary>Have you ever given a presentation in English?</details>
