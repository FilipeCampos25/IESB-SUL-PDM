import { StyleSheet, Text, View } from 'react-native';

function getDespesasTotal(despesas) {
  return despesas.reduce((total, despesa) => total + despesa.valor, 0);
}

export default function DespesaSumario({ despesas, periodo }) {
  const total = getDespesasTotal(despesas);

  return (
    <View style={styles.container}>
      <Text style={styles.periodo}>{periodo}</Text>
      <Text style={styles.total}>R$ {total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#dbeafe',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  periodo: {
    color: '#1e3a8a',
    fontSize: 14,
  },
  total: {
    color: '#1d4ed8',
    fontSize: 18,
    fontWeight: '700',
  },
});
