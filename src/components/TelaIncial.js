import React from "react";
import { StyleSheet, View, Image, Text, TextInput, TouchableOpacity} from "react-native";

export default () =>{
    return(
        <View style={styles.View}>
            <Image source={require("../assets/logo_mochila.png")}/>
            <Text style={styles.Text}>Let's start</Text>
            <TouchableOpacity style={styles.InputCadastro}><TextInput placeholder="Email:"/></TouchableOpacity>
            <Text style={styles.text}>Your amazing app tarts here. Open you favorite code editor and star editing this project</Text>
            <TouchableOpacity style={styles.Botaologin}><Text style={styles.textButton}>LOGOUT</Text></TouchableOpacity>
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
    InputCadastro:{
        marginTop:15,
        padding:5,
        width:"70%",
        borderRadius:5,
        margin:5,
        backgroundColor:"white",
        borderColor:"#000",
        borderWidth:1.5
    },
    Botaologin:{
        borderColor:"#000",
        borderWidth:1,
        marginTop:30,
        backgroundColor:"white",
        width:"70%",
        padding:15,
        borderRadius:5,
        margin:5,
    },
    textButton:{
        color: "#7030d8ff",
        textAlign:"center",
        fontWeight:600,
        fontSize:15
    },
    text:{
        width:"70%",
        textAlign:"center",
        fontWeight:500
    }
})