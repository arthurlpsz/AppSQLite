import { useEffect, useState } from "react";
import { conectarBD, cadastrarUsuario} from "../database/database";
import { FlatList, View, Text,TextInput, TouchableOpacity} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
 
 
export default function Produto(){
    const [nome, setNome] = useState('')
    const [senha, setSenha] = useState('')
 
    async function carregar(){
        const valor = await AsyncStorage.getItem('nm_user')
        if (valor) setNome(valor);
    }
 
  useEffect(()=> {
    conectarBD()
    carregar()
  },[])
 
  function cadastrar(){
    if(!nome || !senha){
        alert('Preencha todos os campos')
        return
    }
 
    const sucesso = cadastrarUsuario(nome,senha);
    if(sucesso){
        AsyncStorage.setItem('nm_user', nome)
        alert('Senha cadastrada com sucesso!')
        router.replace('/home')
    }else{
        alert('Erro ao cadastrar usuário!')
    }
  }
 
  return(
    <View>
         <TextInput placeholder="Nome" value={nome} onChangeText={setNome}/>
        <TextInput placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry/>
 
            <TouchableOpacity onPress={cadastrar}>
                <Text>cadastrar</Text>
            </TouchableOpacity>
    </View>
  )
}