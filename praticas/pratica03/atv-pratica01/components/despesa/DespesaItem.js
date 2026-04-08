import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getFormattedDate } from '../../util/date';

export default function DespesaItem({ descricao, valor, data, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <View>
        <Text style={styles.descricao}>{descricao}</Text>
        <Text style={styles.data}>{getFormattedDate(data)}</Text>
      </View>
      <View style={styles.valorContainer}>
        <Text style={styles.valor}>R$ {valor.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
    padding: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  data: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 2,
  },
  descricao: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
  valor: {
    color: '#312e81',
    fontWeight: '700',
  },
  valorContainer: {
    backgroundColor: '#eef2ff',
    borderRadius: 8,
    minWidth: 90,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
