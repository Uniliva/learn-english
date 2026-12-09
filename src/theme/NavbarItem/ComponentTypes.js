// Acrescenta ao navbar os tipos:
// - 'custom-leitura': botões de tema sépia e modo foco;
// - 'custom-conta': login opcional com Google (salva o progresso na conta).
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import BotoesLeitura from '@site/src/components/BotoesLeitura';
import BotaoConta from '@site/src/components/BotaoConta';

export default {
  ...ComponentTypes,
  'custom-leitura': BotoesLeitura,
  'custom-conta': BotaoConta,
};
