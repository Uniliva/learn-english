// Acrescenta o botão "Concluir" no fim das páginas que contam como progresso.
import React from 'react';
import Footer from '@theme-original/DocItem/Footer';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import ConcluirLicao from '@site/src/components/ConcluirLicao';
import {useItens} from '@site/src/progresso/itens';

export default function FooterComProgresso(props) {
  const {metadata} = useDoc();
  const item = useItens().porDocId.get(metadata.id);
  return (
    <>
      {item && <ConcluirLicao item={item} />}
      <Footer {...props} />
    </>
  );
}
