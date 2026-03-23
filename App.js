import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {

  const [nome, setNome] = useState(''); 



  const minhaLista = [
    { id: 1, nome: "João", cpf: '123.456.789-00' },
    { id: 2, nome: "Maria", cpf:'987.654.321-00' },
    { id: 3, nome: "Pedro", cpf: '111.222.333-44'},
  ];
  return (
    <View style={styles.container}>
      <Text>Meus contatos</Text>
      <TextInput
      placeholder="Digite seu nome"
      value={nome}
      onChangeText={setNome}
      />




      <FlatList 
      data={minhaLista}
      keyExtractor={item => item.id.toString()}
      renderItem={({item}) => <Text>{item.nome}</Text>}

      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
