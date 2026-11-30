import { useState } from "react";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import Boton from "./Boton";

export default function TarjetaPadre() {
  // Estado numérico para la cantidad 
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
    <ThemedView style={estilos.contenedor}>
      <ThemedText type="title" style={estilos.titulo}>
        Nombre Producto
      </ThemedText>
      <ThemedText style={estilos.valores}>
        Valor Unitario: $ {valorUnitario} cop
      </ThemedText>

      <ThemedView style={estilos.filaBotones}>
        <Boton texto="Disminuir" alPresionar={disminuir} />
        <Boton texto="Aumentar" alPresionar={aumentar} />
      </ThemedView>

      <ThemedText style={estilos.valores}>
        Valor total: $ {cantidad * valorUnitario} cop
      </ThemedText>

      <ThemedView style={estilos.tarjeta}>
        <ThemedText type="defaultSemiBold" style={estilos.tituloResumen}>
          Resumen del Pedido
        </ThemedText>
        <ThemedText style={estilos.textoResumen}>
          Cantidad total: {cantidad}
        </ThemedText>
        <ThemedText style={estilos.textoResumen}>
          Total a pagar: $ {cantidad * valorUnitario} cop
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    borderRadius: 6,
    flexDirection: "column",
    padding: 20,
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  filaBotones: {
    flexDirection: "row",
    gap: 15,
    backgroundColor: "transparent", // Evita que el contenedor interno tape el fondo padre
  },
  valores: {
    fontSize: 20,
  },
  titulo: {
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
  },
  textoResumen: {
    fontSize: 15,
  },
});