import { StyleSheet, Text, View } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Nombre</Text>
        <Text style={styles.cardValue}>Administrador</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Email</Text>
        <Text style={styles.cardValue}>admin@safework.com</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Rol</Text>
        <Text style={styles.cardValue}>Coordinador SST</Text>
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
