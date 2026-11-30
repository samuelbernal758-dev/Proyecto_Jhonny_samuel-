import Boton from "@/components/Boton";
import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet, Text, View} from "react-native";
//function inicio (){/}

const inicio = ()=>{
  return(
    <view style={estilos.contenedor}>
      <text style={estilos.titulo}>
         AppSena
      </text>
      <TarjetaPadre></TarjetaPadre>
    </view>
  )
}

export default inicio 
const estilos = StyleSheet.create({
  titulo:{
    color: "#fd0909",
    fontSize: 30
  },
  contenedor:{
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
})