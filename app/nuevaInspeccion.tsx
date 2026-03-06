import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function NuevaInspeccion() {

  const [empresa, setEmpresa] = useState("");
  const [area, setArea] = useState("");
  const [responsable, setResponsable] = useState("");

  const guardarInspeccion = () => {
    alert("Inspección guardada correctamente");
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Nueva Inspección</Text>

      <TextInput
        placeholder="Empresa"
        style={styles.input}
        value={empresa}
        onChangeText={setEmpresa}
      />

      <TextInput
        placeholder="Área inspeccionada"
        style={styles.input}
        value={area}
        onChangeText={setArea}
      />

      <TextInput
        placeholder="Responsable"
        style={styles.input}
        value={responsable}
        onChangeText={setResponsable}
      />

      <TouchableOpacity style={styles.boton} onPress={guardarInspeccion}>
        <Text style={styles.textoBoton}>Guardar Inspección</Text>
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

  input:{
    backgroundColor:"#fff",
    padding:15,
    borderRadius:10,
    marginBottom:15
  },

  boton:{
    backgroundColor:"#007bff",
    padding:15,
    borderRadius:10,
    alignItems:"center"
  },

  textoBoton:{
    color:"#fff",
    fontWeight:"bold"
  }

});