import { StyleSheet, View } from 'react-native';

import DespesaSaida from '../components/despesa/DespesaSaida';
import { DUMMY_DESPESAS } from '../data/dummy-despesas';
import { getDateMinusDays } from '../util/date';

export default function DespesaRecentes() {
  const hoje = new Date();
  const dataLimite = getDateMinusDays(hoje, 7);

  const despesasRecentes = DUMMY_DESPESAS.filter((despesa) => {
    return despesa.data >= dataLimite && despesa.data <= hoje;
  });

  return (
    <View style={styles.container}>
      <DespesaSaida
        despesas={despesasRecentes}
        periodo={'\u00DAltimos 7 dias'}
        fallbackText="Nenhuma despesa recente encontrada."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
