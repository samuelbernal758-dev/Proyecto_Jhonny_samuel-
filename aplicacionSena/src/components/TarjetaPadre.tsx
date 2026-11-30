import { StyleSheet, Text, View } from "react-native";
import Boton from "./Boton";

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState<number>(0);
  const valorUnitario = 18000;

  const aumentar = () => setCantidad(cantidad + 1);
  const disminuir = () => {
    if (cantidad > 0) {
        setCantidad (cantidad - 1);
    }
  }

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Nombre Producto</Text>
      <Text style={estilos.valores}>Valor Unitario</Text>
      <View style={estilos.filaBotones}>
        <Boton texto="Disminuir" alPresionar={disminuir} />
        <Boton texto="Aumentar" alPresionar={aumentar} />
      </View>

      <Text style={estilos.valores}>Valor total: ${cantidad * valorUnitario} cop</Text>

      <View style={estilos.filaBotones}>
        <Boton texto="Comprar" alPresionar={() => alert("Compra realizada")} />
        <Boton texto="Cancelar" alPresionar={() => setCantidad(0)} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    backgroundColor: "#c0c0dc",
    borderRadius: 10,
    padding: 25,
    width: 300,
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
    fontSize: 30,
    fontWeight: "bold",
  },
});
