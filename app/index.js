import { View, StyleSheet } from "react-native";

import Header from "../components/header";
import Footer from "../components/footer";
import Botao from "../components/botao";

export default function Index() {
  return (
    <View style={styles.container}>
      
      <Header />

      <View style={styles.conteudo}>
        <Botao />
      </View>

      <Footer />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  conteudo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});