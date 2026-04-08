import { StyleSheet, Text, View } from 'react-native';

import DespesaLista from './DespesaLista';
import DespesaSumario from './DespesaSumario';

export default function DespesaSaida({
  despesas = [],
  periodo,
  fallbackText = 'Nenhuma despesa encontrada.',
  onSelectDespesa,
}) {
  const hasDespesas = despesas.length > 0;

  return (
    <View style={styles.container}>
      <DespesaSumario despesas={despesas} periodo={periodo} />
      {hasDespesas ? (
        <DespesaLista despesas={despesas} onSelectDespesa={onSelectDespesa} />
      ) : (
        <View style={styles.fallbackContainer}>
          <Text style={styles.fallbackText}>{fallbackText}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  fallbackContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
  },
  fallbackText: {
    color: '#6b7280',
    fontSize: 16,
  },
});
