import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import ContinuarEstudo from '@site/src/components/ContinuarEstudo';
import styles from './index.module.css';

const PRIMEIRA_LICAO = '/docs/curso/nivel-0-arrancada/modulo-01-primeiro-contato/licao-01-hi-im-rafa';

const temporadas = [
  {n: 0, cefr: 'A0', nome: 'Arrancada', temporada: 'A Oferta', resumo: 'O primeiro “hi”, a entrevista e a imigração.', pasta: 'nivel-0-arrancada'},
  {n: 1, cefr: 'A1', nome: 'Básico', temporada: 'Chegando em Dublin', resumo: 'Casa nova, primeiro dia de trabalho, supermercado.', pasta: 'nivel-1-basico'},
  {n: 2, cefr: 'A2', nome: 'Pré-intermediário', temporada: 'Fazendo a vida', resumo: 'Contar histórias, fazer planos, ir ao médico.', pasta: 'nivel-2-pre-intermediario'},
  {n: 3, cefr: 'B1', nome: 'Intermediário', temporada: 'Raízes', resumo: 'Bug em produção, choque cultural, primeiro date.', pasta: 'nivel-3-intermediario'},
  {n: 4, cefr: 'B2', nome: 'Intermediário avançado', temporada: 'Subindo de nível', resumo: 'Promoção, apresentação para a empresa, debates.', pasta: 'nivel-4-intermediario-avancado'},
  {n: 5, cefr: 'C1', nome: 'Fluência', temporada: 'Em casa', resumo: 'Negociar salário, entender piada, contar a própria história.', pasta: 'nivel-5-fluencia'},
  {n: 6, cefr: 'C2', nome: 'Além', temporada: 'Em aberto', resumo: 'Para quando o resto estiver pronto.', pasta: 'nivel-6-alem'},
];

const passos = [
  ['🔁', 'Lembra?', 'Três perguntas sobre o que você viu antes.'],
  ['🎬', 'Cena', 'Um pedaço da história de Rafa.'],
  ['🔍', 'O que rolou aqui', 'As expressões da cena, com pronúncia.'],
  ['🧠', 'Gramática de bolso', 'Uma regra só, e o erro clássico de brasileiro.'],
  ['🗣️', 'Fala aí', 'Frases para repetir em voz alta.'],
  ['✍️', 'Mão na massa', 'Exercícios curtos, resposta a um clique.'],
  ['🎯', 'Missão', 'Uma tarefa pequena da vida real.'],
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Início" description={siteConfig.tagline}>
      <main className={styles.pagina}>
        <section className={styles.hero}>
          <div className={styles.heroTexto}>
            <h1 className={styles.titulo}>
              Rafa não fala inglês.
              <br />
              Ainda.
            </h1>
            <p className={styles.lead}>
              Um dev de Recife ganha uma vaga em Dublin. Você aprende inglês junto, do primeiro “hi” até
              negociar salário. Cada lição é uma cena de 15 minutos, e cada nível é uma temporada.
            </p>
            <div className={styles.botoes}>
              <ContinuarEstudo className="button button--primary button--lg" primeiraLicao={PRIMEIRA_LICAO} />
              <Link className="button button--outline button--secondary button--lg" to="/docs/como-estudar">
                Como estudar
              </Link>
            </div>
          </div>

          <nav className={styles.linha} aria-label="Temporadas do curso">
            <ol>
              {temporadas.map((t) => (
                <li key={t.n} className={`${styles.parada} nivel-${t.n}`}>
                  <Link to={`/docs/curso/${t.pasta}`} className={styles.paradaLink}>
                    <span className={styles.porta} aria-hidden="true" />
                    <span className={styles.paradaTexto}>
                      <span className={styles.paradaNome}>
                        {t.temporada}
                        <span className={styles.cefr}>{t.cefr}</span>
                      </span>
                      <span className={styles.paradaResumo}>
                        Nível {t.n}, {t.nome.toLowerCase()}. {t.resumo}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <section className={styles.licao}>
          <h2>Como é uma lição</h2>
          <ol className={styles.passos}>
            {passos.map(([emoji, nome, texto]) => (
              <li key={nome}>
                <span className={styles.passoEmoji} aria-hidden="true">{emoji}</span>
                <strong>{nome}</strong>
                <span>{texto}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.extras}>
          <div>
            <h2>Fora da história</h2>
            <p>
              Trilhas para fazer em paralelo, quando quiser: pronúncia, phrasal verbs, falsos cognatos, inglês
              para tech, séries e podcasts por nível, conversação com IA.
            </p>
            <Link to="/docs/trilhas">Ver as trilhas extras</Link>
          </div>
          <div>
            <h2>Para consultar</h2>
            <p>
              Gramática por tópico, vocabulário por tema, os personagens da série e flashcards prontos para
              importar no Anki.
            </p>
            <Link to="/docs/plano">Ver o plano completo</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
