import React, { useState } from 'react';

import { View, Text, Button, StyleSheet } from 'react-native';

function Titulo(props) {
  return (
    <Text style={styles.textoTitulo}>
      {props.texto}
    </Text>
  );
}

export default function App() {
  const [tituloAtual, setTituloAtual] = useState('Título Inicial');

  function alterarTitulo() {
    setTituloAtual('Novo Título Alterado!');
  }

  return (
    <View style={styles.container}>
      {/* Passando o estado como prop para o componente Titulo */}
      <Titulo texto={tituloAtual} />

      <Button 
        title="Alterar Título" 
        onPress={alterarTitulo} 
      />
    </View>
  );
}

// 3. Estilização exigida nos requisitos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoTitulo: {
    fontWeight: 'bold', // Requisito: negrito
    color: 'blue',      // Requisito: cor azul
    fontSize: 24,
    marginBottom: 20,
  },
});
