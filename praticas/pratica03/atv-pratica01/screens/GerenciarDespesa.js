import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import { getFormattedDate } from '../util/date';

export default function GerenciarDespesa({ navigation }) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  function abrirPicker() {
    setShowPicker(true);
  }

  function alterarData(event, selectedDate) {
    setShowPicker(false);

    if (!selectedDate) {
      return;
    }

    setData(selectedDate);
  }

  function salvarDespesa() {
    const valorNumerico = Number(valor.replace(',', '.'));

    console.log('Dados da despesa:', {
      descricao: descricao.trim(),
      valorInformado: valor,
      valorNumerico,
      data,
      dataFormatada: getFormattedDate(data),
    });
  }

  function cancelarEdicao() {
    setDescricao('');
    setValor('');
    setData(new Date());
    setShowPicker(false);

    if (navigation && navigation.goBack) {
      navigation.goBack();
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gerenciar Despesa</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Descricao</Text>
        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Digite a descricao"
          style={styles.input}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Valor</Text>
        <TextInput
          value={valor}
          onChangeText={setValor}
          placeholder="0.00"
          keyboardType="decimal-pad"
          style={styles.input}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Data</Text>
        <Pressable
          onPress={abrirPicker}
          style={({ pressed }) => [styles.dateButton, pressed && styles.pressed]}
        >
          <Text style={styles.dateText}>{getFormattedDate(data)}</Text>
        </Pressable>
      </View>

      {showPicker && (
        <DateTimePicker
          value={data}
          mode="date"
          display="default"
          onChange={alterarData}
        />
      )}

      <View style={styles.actions}>
        <Pressable
          onPress={salvarDespesa}
          style={({ pressed }) => [
            styles.actionButton,
            styles.saveButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.saveButtonText}>Salvar</Text>
        </Pressable>

        <Pressable
          onPress={cancelarEdicao}
          style={({ pressed }) => [
            styles.actionButton,
            styles.cancelButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: 10,
    flex: 1,
    paddingVertical: 12,
  },
  cancelButton: {
    backgroundColor: '#e5e7eb',
    marginLeft: 8,
  },
  cancelButtonText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  dateButton: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  dateText: {
    color: '#111827',
    fontSize: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 10,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  label: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  pressed: {
    opacity: 0.75,
  },
  saveButton: {
    backgroundColor: '#1d4ed8',
    marginRight: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  titulo: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
  },
});
