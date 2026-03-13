import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { subtitulo, titulo } from './util';

export default function App() {
  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text>{titulo}</Text>
      </View>

      <View style={styles.body}>
        <Text>{titulo}</Text>
        <Text style={styles.subtitulo}>{subtitulo}</Text>
        <Button title="Clique aqui"/>
      </View>

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    height: 80,
    backgroundColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },

  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  subtitulo: {
    fontSize: 18,
    color: '#888',
    marginBottom: 20,
  },

});