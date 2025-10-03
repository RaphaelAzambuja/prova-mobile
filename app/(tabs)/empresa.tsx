import { View, Text, StyleSheet } from "react-native";

export default function EmpresaScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.infoBox}>
        <Text style={styles.label}>Nome:</Text>
        <Text style={styles.valor}>Bananilson farofa investimentos</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>CNPJ:</Text>
        <Text style={styles.valor}>40.289.220/0000-00</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Endereço:</Text>
        <Text style={styles.valor}>
          Rua das benditas Bananas, 1406 - Centro, Curitiba - PR, 01000-000
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Telefone:</Text>
        <Text style={styles.valor}>(48) 99934-1106 </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  infoBox: {
    marginBottom: 16,
  },
  label: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  valor: {
    fontSize: 15,
    color: "#333",
  },
});
