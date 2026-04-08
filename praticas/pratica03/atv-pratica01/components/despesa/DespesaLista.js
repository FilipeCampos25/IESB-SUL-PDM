import { FlatList } from 'react-native';

import DespesaItem from './DespesaItem';

export default function DespesaLista({ despesas, onSelectDespesa }) {
  return (
    <FlatList
      data={despesas}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <DespesaItem
          descricao={item.descricao}
          valor={item.valor}
          data={item.data}
          onPress={() => onSelectDespesa && onSelectDespesa(item.id)}
        />
      )}
    />
  );
}
