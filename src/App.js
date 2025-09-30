import React from "react";
import { Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TelaPrincipal from "./components/TelaPrincipal";
import TelaLogin from "./components/TelaLogin";
import TelaCriarConta from "./components/TelaCriarConta";
import ResetarSenha from "./components/ResetarSenha";
import TelaIncial from "./components/TelaIncial";
function App(){
  return(
      <SafeAreaView style={{flex:1}}> 
        <TelaIncial/>
      </SafeAreaView>
  )
}
export default App;