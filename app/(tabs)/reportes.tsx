import { StyleSheet, Text, View } from "react-native";

export default function Reportes() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reportes</Text>

      <View style={styles.card}>
        <Text>Reporte Mensual</Text>
        <Text style={styles.cardSubtext}>Generado: Marzo 2026</Text>
      </View>

      <View style={styles.card}>
        <Text>Reporte de Incidentes</Text>
        <Text style={styles.cardSubtext}>Total: 3 incidentes</Text>
      </View>

      <View style={styles.card}>
        <Text>Reporte de Inspecciones</Text>
        <Text style={styles.cardSubtext}>Total: 5 inspecciones</Text>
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
  cardSubtext: {
    fontSize: 12,
    color: "gray",
    marginTop: 5,
  },
});
