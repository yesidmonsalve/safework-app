import { StyleSheet, Text, View } from "react-native";

export default function Empresas() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Empresas Registradas</Text>

      <View style={styles.card}>
        <Text style={styles.cardValue}>Constructora ABC</Text>
        <Text style={styles.cardSubtext}>Sector: Construcción</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardValue}>Transporte Medellín</Text>
        <Text style={styles.cardSubtext}>Sector: Transporte</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardValue}>Industria Antioquia</Text>
        <Text style={styles.cardSubtext}>Sector: Manufactura</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#E2E8F0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardSubtext: {
    fontSize: 12,
    color: "gray",
    marginTop: 5,
  },
});
