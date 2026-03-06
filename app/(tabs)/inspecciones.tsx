import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

const router = useRouter();

const inspecciones = [
  { id: "1", empresa: "Constructora ABC", fecha: "12/03/2026", estado: "Pendiente" },
  { id: "2", empresa: "Industria XYZ", fecha: "10/03/2026", estado: "Completada" },
  { id: "3", empresa: "Logística Medellín", fecha: "08/03/2026", estado: "Pendiente" },
];

export default function Inspecciones() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Inspecciones</Text>

      <FlatList
        data={inspecciones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.empresa}>{item.empresa}</Text>
            <Text>Fecha: {item.fecha}</Text>
            <Text>Estado: {item.estado}</Text>
          </View>
        )}
      />

      <TouchableOpacity 
        style={styles.botonFlotante}
        onPress={() => router.push("/nuevaInspeccion")}>
        <Text style={styles.textoBoton}>+</Text>
      </TouchableOpacity> 

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#f4f6f8"
  },

  title:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:20
  },

  card:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:10,
    marginBottom:15,
    elevation:3
  },

  empresa:{
    fontSize:18,
    fontWeight:"bold"
  },

  botonFlotante:{
    position:"absolute",
    bottom:30,
    right:20,
    backgroundColor:"#007bff",
    width:60,
    height:60,
    borderRadius:30,
    justifyContent:"center",
    alignItems:"center",
    elevation:5
  },

  textoBoton:{
    fontSize:30,
    color:"#fff"
  }

});