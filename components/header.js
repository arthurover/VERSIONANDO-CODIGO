import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.texto}>Meu Aplicativo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#4CAF50",
    padding: 20,
    alignItems: "center"
  },

  texto: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold"
  }
});