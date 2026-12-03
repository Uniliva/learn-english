import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const destaques = [
  {emoji: '🎬', titulo: 'Uma história de verdade', texto: 'Rafa sai de Recife para trabalhar em Dublin. Cada lição é uma cena, cada nível é uma temporada.'},
  {emoji: '⏱️', titulo: 'Lições de 15 a 20 minutos', texto: 'Uma regra de gramática por vez, explicada como um amigo explicaria.'},
  {emoji: '🔁', titulo: 'Revisão espaçada', texto: 'Toda lição relembra o que você viu 1, 3 e 7 lições atrás. Flashcards prontos para o Anki.'},
  {emoji: '🎯', titulo: 'Missões da vida real', texto: 'Nada de dever de casa: tarefas curtas para usar o inglês de verdade.'},
  {emoji: '🚫', titulo: 'Erros de brasileiro', texto: 'Em toda lição, o erro que todo brasileiro comete e como fugir dele.'},
  {emoji: '👾', titulo: 'Chefão no fim do nível', texto: 'Um teste para saber se você já pode avançar.'},
];

const niveis = [
  ['0', 'Arrancada', 'A0', 'nivel-0-arrancada'],
  ['1', 'Básico', 'A1', 'nivel-1-basico'],
  ['2', 'Pré-intermediário', 'A2', 'nivel-2-pre-intermediario'],
  ['3', 'Intermediário', 'B1', 'nivel-3-intermediario'],
  ['4', 'Intermediário avançado', 'B2', 'nivel-4-intermediario-avancado'],
  ['5', 'Fluência', 'C1', 'nivel-5-fluencia'],
  ['6', 'Além', 'C2', 'nivel-6-alem'],
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Início" description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.titulo}>📘 {siteConfig.title}</h1>
          <p className={styles.subtitulo}>{siteConfig.tagline}</p>
          <div className={styles.botoes}>
            <Link className="button button--primary button--lg" to="/docs/curso/nivel-0-arrancada/modulo-01-primeiro-contato/licao-01-hi-im-rafa">
              Começar a primeira lição
            </Link>
            <Link className="button button--secondary button--lg" to="/docs/intro">
              Conhecer o curso
            </Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <div className={styles.grade}>
          {destaques.map((d) => (
            <div key={d.titulo} className={styles.card}>
              <div className={styles.emoji}>{d.emoji}</div>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </div>
          ))}
        </div>
        <h2 className="margin-top--xl">Os níveis</h2>
        <div className={styles.niveis}>
          {niveis.map(([n, nome, cefr, pasta]) => (
            <Link key={n} className={styles.nivel} to={`/docs/curso/${pasta}`}>
              <span className={styles.cefr}>{cefr}</span>
              <span>Nível {n}: {nome}</span>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
