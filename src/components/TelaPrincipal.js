import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default () =>{
    return(
        <View style={styles.View}>
            <Image source={require("../assets/logo_mochila.png")}/>
            <Text style={styles.TextPrincipal}>Login template.</Text>
            <Text style={styles.TextSegundario}>Bem vindo a tela principal do APP.</Text>
            <TouchableOpacity style={styles.BotaoLogin}><Text style={styles.textoBotaoLogin}>LOGIN</Text></TouchableOpacity>
            <TouchableOpacity style={styles.BotaoCadastro}><Text style={styles.textoBotaoCadastro}>SIGN UP</Text></TouchableOpacity>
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

    TextPrincipal:{
        fontSize:25,
        fontWeight:700,
        color:"#7b32b7",
        fontFamily:"sans-serif",
        marginBottom:10
    },

    TextSegundario:{
        fontSize:18,
        fontWeight:600
    },

    BotaoLogin:{
        marginTop:15,
        padding:15,
        width:"70%",
        borderRadius:5,
        margin:5,
        backgroundColor:"#7030d8ff",
    },

    BotaoCadastro:{
        marginTop:15,
        padding:15,
        width:"70%",
        borderRadius:5,
        margin:5,
        backgroundColor:"white",
        borderColor:"#000",
        borderWidth:2
    },

    textoBotaoLogin:{
        fontSize:16,
        textAlign:"center",
        color:"white",
        fontWeight:600 
       },

    textoBotaoCadastro:{
        fontSize:16,
        textAlign:"center",
        color:"#7b32b7",
        fontWeight:600

    }


})