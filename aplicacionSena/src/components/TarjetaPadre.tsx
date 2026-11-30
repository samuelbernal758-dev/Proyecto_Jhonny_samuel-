import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Boton from "./Boton";

export default function TarjetaPadre() {
  // Estado numérico para la cantidad (inicia en 0)
  const [cantidad, setCantidad] = useState<number>(0);
  const valorUnitario = 18000;

  // Funciones para los botones
  const aumentar = () => setCantidad(cantidad + 1);
  const disminuir = () => {
    if (cantidad > 0) {
      setCantidad(cantidad - 1);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Nombre Producto</Text>
      <Text style={estilos.valores}>Valor Unitario: $ {valorUnitario} cop</Text>

      <View style={estilos.filaBotones}>
        <Boton texto="Disminuir" alPresionar={disminuir} />
        <Boton texto="Aumentar" alPresionar={aumentar} />
      </View>

      <Text style={estilos.valores}>Valor total: $ {cantidad * valorUnitario} cop</Text>

      <View style={estilos.tarjeta}>
        <Text style={estilos.tituloResumen}>Resumen del Pedido</Text>
        <Text style={estilos.textoResumen}>Cantidad total: {cantidad}</Text>
        <Text style={estilos.textoResumen}>Total a pagar: $ {cantidad * valorUnitario} cop</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    backgroundColor: "#c0c0dc",
    borderRadius: 10,
    padding: 25,
    width: 320,
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  filaBotones: {
    flexDirection: "row",
    gap: 15,
  },
  valores: {
    color: "#0f0fed",
    fontSize: 20,
  },
  titulo: {
    color: "#1b5e20",
    fontSize: 28,
    fontWeight: "bold",
  },
  tarjeta: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: "100%",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#2e7d32",
    alignItems: "center",
    gap: 5,
  },
  tituloResumen: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#1b5e20",
  },
  textoResumen: {
    fontSize: 15,
    color: "#000000",
  },
});