import Ionicons from 'expo/node_modules/@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

export default function IconButton({ icon, color, size = 24, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <View>
        <Ionicons name={icon} size={size} color={color} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 8,
  },
  pressed: {
    opacity: 0.7,
  },
});
