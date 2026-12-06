// Acrescenta ao navbar o tipo 'custom-leitura' (botões de tema sépia e modo foco).
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import BotoesLeitura from '@site/src/components/BotoesLeitura';

export default {
  ...ComponentTypes,
  'custom-leitura': BotoesLeitura,
};
