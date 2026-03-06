import { StyleSheet, Text, View } from "react-native";

export default function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SafeWork</Text>
      <Text style={styles.subtitle}>Sistema de Gestión SST</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Empresas Registradas</Text>
        <Text style={styles.cardValue}>12 empresas</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Inspecciones Pendientes</Text>
        <Text style={styles.cardValue}>5 inspecciones</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Reportes Generados</Text>
        <Text style={styles.cardValue}>23 reportes</Text>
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
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    marginBottom: 20,
    color: "gray",
  },
  card: {
    backgroundColor: "#E2E8F0",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardLabel: {
    fontSize: 12,
    color: "gray",
    marginBottom: 5,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: "600",
  },
});
