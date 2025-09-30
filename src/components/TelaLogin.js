import React from "react";
import { StyleSheet, View, Image, Text, TextInput, TouchableOpacity} from "react-native";

export default () =>{
    return(
        <View style={styles.View}>
            <Image source={require("../assets/logo_mochila.png")}/>
            <Text style={styles.Text}>Welcome back.</Text>
            <TouchableOpacity style={styles.BotaoCadastro}><TextInput placeholder="Email:"/></TouchableOpacity>
            <TouchableOpacity style={styles.BotaoCadastro}><TextInput placeholder="Senha:"/></TouchableOpacity>
            <Text style={styles.esqueceuSenha}>Forgot your password</Text>

            <TouchableOpacity style={styles.Botaologin}><Text style={styles.textButton}>LOGIN</Text></TouchableOpacity>
            <View style={styles.criarConta}>
                <Text>Don't have an account?</Text>
                <Text style={{color:"#7030d8ff", fontWeight:600}}>Sign up</Text>
            </View>
            
        </View>
    )
}

const styles = StyleSheet.create({
    View:{
        flex:1,
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
    }, 
   Text:{
        fontSize:22,
        color: "#7030d8ff",
        fontWeight:600,
        margin:10
   },
    BotaoCadastro:{
        marginTop:15,
        padding:5,
        width:"70%",
        borderRadius:5,
        margin:5,
        backgroundColor:"white",
        borderColor:"#000",
        borderWidth:2
    },
    esqueceuSenha:{
       width:"70%",
       textAlign:"right",
       marginTop:10
    },
    Botaologin:{
        marginTop:50,
        backgroundColor:"#7030d8ff",
        width:"70%",
        padding:15,
        borderRadius:5,
        margin:5,
    },
    textButton:{
        color:"white",
        textAlign:"center",
        fontWeight:600,
        fontSize:15
    },
    criarConta:{
        marginTop:15,
        flexDirection:"row",
        gap:10
    }
})