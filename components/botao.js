import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Botao() {
  return (
    <TouchableOpacity style={styles.botao}>
      <Text style={styles.texto}>Clique aqui</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    margin: 20
  },

  texto: {
    color: "white",
    fontSize: 16
  }
});