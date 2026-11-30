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
    //flex: 1,
    backgroundColor: "#c0c0dc",
    borderRadius: 6, 
    flexDirection : "column",
    alignItems: "center",
    justifyContent: "center",
  }
});