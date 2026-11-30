import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Boton (){
    return (
        <TouchableOpacity style={estilos.Boton}>
            <Text> Aumentar </Text>
        </TouchableOpacity>
    )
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