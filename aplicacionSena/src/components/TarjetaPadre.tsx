import { StyleSheet, Text, View } from "react-native";
import Boton from "./Boton"

export default function TarjetaPadre() {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Nombre Producto</Text>
      <Text style={estilos.valores}>Valor Unitario</Text>
      <Boton></Boton>
      <Text style={estilos.valores}>Valor total</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    //flex: 1,
    backgroundColor: "#c0c0dc",
    borderRadius: 6, 
    flexDirection : "column",
    alignItems: "center",
    justifyContent: "center",
  }, 
  valores: {
    color: "#0f0fed",
    fontSize: 20,
  },
  titulo: {
    color: "#44e667",
    fontSize: 30,
  }, 
});