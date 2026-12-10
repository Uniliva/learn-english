// Deixa o <Flashcards> disponível em todas as páginas (o rehype-flashcards o insere no build).
import MDXComponents from '@theme-original/MDXComponents';
import Flashcards from '@site/src/components/Flashcards';

export default {
  ...MDXComponents,
  Flashcards,
};
