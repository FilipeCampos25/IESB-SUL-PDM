import { StyleSheet, View } from 'react-native';

import DespesaSaida from '../components/despesa/DespesaSaida';
import { DUMMY_DESPESAS } from '../data/dummy-despesas';

export default function TodasDespesas() {
  return (
    <View style={styles.container}>
      <DespesaSaida despesas={DUMMY_DESPESAS} periodo="Total" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
