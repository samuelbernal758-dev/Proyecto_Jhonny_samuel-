import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import TarjetaPadre from "@/components/TarjetaPadre";

const Inicio = () => {
  return (
    <ThemedView style={estilos.contenedor}>
      <ThemedText type="title" style={estilos.titulo}>
        AppSena
      </ThemedText>
      <TarjetaPadre />
    </ThemedView>
  );
};

export default Inicio;

const estilos = StyleSheet.create({
  titulo: {
    fontSize: 30,
    marginBottom: 15,
  },
  contenedor: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
});
