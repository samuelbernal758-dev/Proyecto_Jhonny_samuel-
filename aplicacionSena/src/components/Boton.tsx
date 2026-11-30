import { StyleSheet, Text, TouchableOpacity } from "react-native";

type BotonProps = {
  texto: string;
  alPresionar: () => void;
};

export default function Boton({ texto, alPresionar }: BotonProps) {
  return (
    <TouchableOpacity style={estilos.Boton} onPress={alPresionar}>
      <Text style={estilos.textoBoton}>{texto}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  Boton: {
    backgroundColor: "#7986cb",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  textoBoton: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
