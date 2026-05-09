import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function VotacaoScreen({ route }) {

  const { enquete } = route.params;

  const [votoSelecionado, setVotoSelecionado] = useState(null);

  function votar() {
    if (!votoSelecionado) return;

    alert(`Você votou em: ${votoSelecionado}`);
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Sistema de Votação
      </Text>

      {/* Pergunta dinâmica */}
      <Text style={styles.question}>
        {enquete.titulo}
      </Text>

      {enquete.descricao ? (
        <Text style={styles.desc}>
          {enquete.descricao}
        </Text>
      ) : null}

      {/* OPÇÕES DINÂMICAS */}
      {enquete.opcoes.map((opcao, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.option,
            votoSelecionado === opcao && styles.selected,
          ]}
          onPress={() => setVotoSelecionado(opcao)}
        >
          <Text>{opcao}</Text>
        </TouchableOpacity>
      ))}

      {/* BOTÃO */}
      <TouchableOpacity
        style={styles.button}
        onPress={votar}
      >
        <Text style={styles.buttonText}>
          VOTAR
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F3F4F6',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1E3A8A',
  },

  question: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  desc: {
    marginBottom: 20,
    color: '#555',
  },

  option: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#FFF',
  },

  selected: {
    backgroundColor: '#BFDBFE',
    borderColor: '#2563EB',
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },

});